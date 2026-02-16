import dotenv from 'dotenv';
import { getTableClient } from '../dbConfig/dbConfig.js';
import { getPasswordRecoveryEmailTemplate } from '../utils//passwordRecoveryEmailTemplate.js';
import transporter from '../helpers/mailer.js';

dotenv.config();

export const forgotPassword = async (req, res) => {
  try {
    const { email, password } = req.body;

    const UsersTable = getTableClient("newModels");

    let userFound = null;

    for await (const entity of UsersTable.listEntities()) {
      if (entity.Email === email) {
        userFound = entity;
        break;
      }
    }

    if (!userFound) {
      return res.status(404).json({ success: false, error: "Correo no encontrado" });
    }

    const html = getPasswordRecoveryEmailTemplate(userFound.Name, password);

    const mailOptions = {
      from: "no-reply@cm-group.com.co",
      to: email,
      subject: 'Recuperación de Contraseña',
      html: html,
    };

    await transporter.sendMail(mailOptions);

    res.status(200).json({
      success: true,
      message: "Correo enviado con la contraseña temporal.",
    });
  } catch (error) {
    console.error("Error al recuperar la contraseña:", error);
    res.status(500).json({ success: false, error: "Error al enviar el correo." });
  }
};
