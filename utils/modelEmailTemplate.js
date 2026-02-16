export async function generateEmailTemplate(entities, imageURL,approveLink) {
  return `<body style="font-family: Arial, sans-serif; background-color: #f4f4f4; margin: 0; padding: 0;">
      <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="background-color: #f4f4f4; padding: 20px 0;">
        <tr>
          <td align="center">
            <table  role="presentation" cellspacing="0" cellpadding="0" border="0" width="600" style="background-color: #ffffff; padding: 20px; border: 1px solid #dddddd;">
              <!-- Header -->
              <tr>
                <td align="center" style="padding: 10px 0;">
                  <img src="https://static.wixstatic.com/media/6a1a22_98f0c85bdc69444f88db21c3977490a2~mv2.png" alt="Company Logo" style="width: 100px; height: auto;" />
                </td>
              </tr>
              <!-- Title -->
              <tr>
                <td align="center" style="color: #333333; padding: 10px 20px;">
                  <h1 style="margin: 0; font-size: 24px; color: #333;">Tienes un nueva de Solicitud de Registro en la CM App</h1>
                </td>
              </tr>
              <tr>
                <td align="center" style="padding: 10px;">
                  <h3>Por favor revisa los datos y autoriza la creación de la cuenta. </h3>
                </td>
              </tr>
              <tr>
                <td align="center" style="display: flex; flex-direction: column; justify-content: center; align-items: center; color: #333333; padding: 10px 20px;">
                  <p style="margin: 0 0 10px; font-size: 16px; color: #555;">Nombre: <strong>${entities.name}</strong></p>
                  <p style="margin: 0 0 10px; font-size: 16px; color: #555;">Nickname: <strong>${entities.nickname}</strong></p>
                  <p style="margin: 0 0 10px; font-size: 16px; color: #555;">Cédula: <strong>${entities.id}</strong></p>
                  <p style="margin: 0 0 10px; font-size: 16px; color: #555;">Teléfono: <strong>${entities.phone}</strong></p>
                  <p style="margin: 0 0 10px; font-size: 16px; color: #555;">Dirección: <strong>${entities.address}</strong></p>
                  <p style="margin: 0 0 10px; font-size: 16px; color: #555;">Ciudad: <strong>${entities.city}</strong></p>
                  <p style="margin: 0 0 10px; font-size: 16px; color: #555;">Correo electrónico: <strong>${entities.email}</strong></p>
                  <p><strong>Foto:</strong></p>
                  <img src="${imageURL}" alt="Entity Image" style="max-width: 100%; height: auto;"/>
                  <tr>
                    <td align="center" style="padding: 20px;">
                      <a href="${approveLink}" target="_blank" style="padding: 10px 20px; color: #fff; background-color: #e7a695; text-decoration: none; border-radius: 5px; font-weight: bold;">Autorizar Registro</a>
                    </td>
                  </tr>
                </td>
              </tr>  
             
              <tr>
                <td align="center" style="color: #777777; font-size: 12px; padding: 10px;">
                  <p style="margin: 0;">&copy; CM Group Corporation 2024. All rights reserved.</p>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>
    </body>`;
}