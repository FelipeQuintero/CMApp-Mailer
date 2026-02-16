import { generatePQRTemplate } from '../utils/pqrsEmailTemplate.js';
import transporter from '../helpers/mailer.js';  

export const sendPQR = async (req, res) => {
  try {
    console.log("📥 [REQ] Body recibido:", req.body);

    const { userName, message } = req.body;

    console.log("🔍 [Parsed] userName:", userName);
    console.log("🔍 [Parsed] message:", message);

    if (!userName || !message) {
      console.warn("⚠️ [Validación] Faltan campos requeridos: userName o message.");
      return res.status(400).json({ success: false, error: "Faltan datos en la PQRS" });
    }

    console.log("🛠️ [Plantilla] Generando HTML para el correo...");
    const htmlContent = await generatePQRTemplate(userName, message);
    console.log("✅ [Plantilla] HTML generado correctamente.");

    console.log("📤 [Email] Enviando correo...");
    const info = await transporter.sendMail({
      from: "no-reply@cm-group.com.co",
      to: ["traffic@cm-group.com.co", "felipe.quintero@holdingsbpo.com", "produccion@cm-group.com.co"],  
      subject: `Nueva PQRS de: ${userName}`, 
      html: htmlContent, 
    });

    console.log("✅ [Email] Correo enviado con éxito. ID:", info.messageId);

    res.status(200).json({ success: true, message: "PQRS enviada correctamente" });

  } catch (error) {
    console.error("❌ [Error] al enviar PQRS:", error);
    res.status(500).json({ success: false, error: "Error al enviar PQRS" });
  }
};
