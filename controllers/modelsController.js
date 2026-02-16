import { getInitials } from '../utils/getInitials.js';
import { generateEmailTemplate } from '../utils/modelEmailTemplate.js';
import { getTableClient, getBlobContainerClient } from '../dbConfig/dbConfig.js';
import CryptoJS from 'crypto-js';
import transporter from '../helpers/mailer.js'; 

export const sendModels = async (req, res) => {
  try {
    const entities = req.body;
    console.log("Received entities:", entities);

    const { name, nickname, id, email, image, address, city, phone } = entities;

    if (!name || !nickname || !id || !email || !image || !address || !city || !phone) {
      console.error("Missing required fields in the request body");
      return res.status(400).json({ success: false, error: "Missing required fields" });
    }

    const creationDate = new Date().toISOString();
    const secretKey = process.env.CM_TOKEN_SECRET;

    if (!secretKey) {
      console.error("Missing secret key in environment variables");
      return res.status(500).json({ success: false, error: "Missing secret key" });
    }

    const initials = await getInitials(name);
    console.log("Generated initials for the name:", initials);

    const passwordString = id + initials;
    console.log("Generated password string:", passwordString);

    const containerClient = getBlobContainerClient("models");
    const blobName = `${nickname}-${id}.jpg`.replace(/\s+/g, "_");
    const blockBlobClient = containerClient.getBlockBlobClient(blobName);

    const base64Data = image.replace(/^data:image\/\w+;base64,/, "");
    const imageBuffer = Buffer.from(base64Data, "base64");

    console.log("Uploading image to Azure Blob Storage...");
    await blockBlobClient.uploadData(imageBuffer, {
      blobHTTPHeaders: { blobContentType: "image/jpeg" },
    });

    const imageURL = blockBlobClient.url;
    console.log("Image uploaded successfully, URL:", imageURL);

    const encryptedData = CryptoJS.AES.encrypt(
      JSON.stringify({
        nickname,
        id,
        password: passwordString,
        imageURL,
        email
      }),
      secretKey
    ).toString();
    console.log("Encrypted data:", encryptedData);

    const baseUrl = process.env.CM_APP_BASE_URL || "http://localhost:3000";
    const approveLink = `${baseUrl}/modelapproved?data=${encodeURIComponent(encryptedData)}`;
    console.log("Approve link:", approveLink);

    const NewModelsTable = getTableClient("NewModels");
    const newEntity = {
      partitionKey: "Model",
      rowKey: id,
      Address: address,
      City: city,
      CreationDate: creationDate,
      Email: email,
      Name: name,
      NickName: nickname,
      PhoneNumber: phone,
      Rewards: 0,
      State: false,
      imageUrl: imageURL,
    };

    await NewModelsTable.createEntity(newEntity);

    // Generating email content
    const htmlContent = await generateEmailTemplate(entities, imageURL, approveLink);

    console.log("Sending email...");
    const info = await transporter.sendMail({
      from: "no-reply@cm-group.com.co",
      to: ["traffic@cm-group.com.co"],  
      subject: `Solicitud de Registro de: ${nickname}`,
      html: htmlContent,
    });

    console.log("# Email sent successfully, message ID:", info.messageId);
    res.status(200).json({ success: true, message: "Correo enviado correctamente y modelo registrado." });
  } catch (error) {
    console.error("Error al enviar correos o registrar el modelo:", error);
    res.status(500).json({ success: false, error: "Error al enviar el correo o registrar el modelo" });
  }
};
