import { generateCredentialsTemplate } from '../utils/generateCredentialsTemplate.js';
import transporter from '../helpers/mailer.js';  

export const sendCredentials = async (req, res) => {
  console.log("body", req.body)
  try {
    const { username, password, email } = req.body; 

    const htmlContent = await generateCredentialsTemplate(username, password);

    const info = await transporter.sendMail({
      from: "no-reply@cm-group.com.co",  
      to: [email], 
      subject: `Tus Credenciales de Acceso a la cmapp`,  
      html: htmlContent,  
    });

    console.log("# Credenciales enviadas: ", info.messageId);

    res.status(200).json({ success: true, message: "Credenciales enviadas correctamente." });
  } catch (error) {
    console.error("Error al enviar credenciales:", error);
    res.status(500).json({ success: false, error: "Error al enviar credenciales." });
  }
};
