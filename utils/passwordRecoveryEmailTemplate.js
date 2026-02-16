export const getPasswordRecoveryEmailTemplate = (name, password) => {
  return `
    <body style="font-family: Arial, sans-serif; background-color: #f4f4f4; margin: 0; padding: 0;">
      <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="background-color: #f4f4f4; padding: 20px 0;">
        <tr>
          <td align="center">
            <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="600" style="background-color: #ffffff; padding: 20px; border: 1px solid #dddddd;">
              <tr>
                <td align="center" style="padding: 10px 0;">
                  <img src="https://static.wixstatic.com/media/6a1a22_98f0c85bdc69444f88db21c3977490a2~mv2.png" alt="Company Logo" style="width: 100px; height: auto;" />
                </td>
              </tr>
              <tr>
                <td align="center" style="padding: 10px 20px;">
                  <h1 style="margin: 0; font-size: 24px; color: #333;">Recuperación de Contraseña</h1>
                  <p style="color: #555;">Hola ${name || 'usuario'},</p>
                  <p style="color: #555;">Has solicitado recuperar tu contraseña. A continuación te enviamos una contraseña temporal:</p>
                </td>
              </tr>
              <tr>
                <td align="center" style="padding: 20px;">
                  <div style="background-color: #e7a695; padding: 15px 25px; border-radius: 5px; display: inline-block; font-size: 20px; font-weight: bold; color: #fff;">
                    ${password}
                  </div>
                </td>
              </tr>
              <tr>
                <td align="center" style="padding: 10px 20px; color: #555;">
                  <p>Por cuestiones de seguridad, te recomendamos cambiar la contraseña tan pronto como inicies sesión.</p>
                </td>
              </tr>
              <tr>
                <td align="center" style="color: #777777; font-size: 12px; padding: 10px;">
                  <p style="margin: 0;">&copy; CM Group Corporation 2024. Todos los derechos reservados.</p>
                </td>
              </tr>

            </table>
          </td>
        </tr>
      </table>
    </body>
  `;
};
