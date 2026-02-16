export async function generatePQRTemplate(userName, message) {
  return `<body style="font-family: Arial, sans-serif; background-color: #f4f4f4; margin: 0; padding: 0;">
  <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="background-color: #f4f4f4; padding: 20px 0;">
    <tr>
      <td align="center">
        <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="600" style="background-color: #ffffff; padding: 20px; border: 1px solid #dddddd;">
          <!-- Header -->
          <tr>
            <td align="center" style="padding: 10px 0;">
              <img src="https://static.wixstatic.com/media/6a1a22_98f0c85bdc69444f88db21c3977490a2~mv2.png" alt="Company Logo" style="width: 100px; height: auto;" />
            </td>
          </tr>
          <!-- Title -->
          <tr>
            <td align="center" style="color: #333333; padding: 10px 20px;">
              <h1 style="margin: 0; font-size: 24px; color: #333;">Tienes un nuevo PQR</h1>
            </td>
          </tr>
          <!-- Centered ¡Hola! -->
          <tr>
            <td align="center" style="padding: 10px;">
              <h2 style="margin: 0; font-size: 20px;">¡Hola!</h2>
            </td>
          </tr>
          <!-- Content -->
          <tr>
            <td align="center" style="color: #333333; padding: 10px 20px;">
              <p style="margin: 0 0 10px; font-size: 16px; color: #555;">Te informamos que <strong>${userName}</strong> tiene una pregunta pendiente:</p>
              <p style="margin: 0 0 10px; font-size: 16px; color: #555;text-align: justify;">${message}</p>
            </td>
          </tr>
          <!-- Button -->
          <tr>
            <td align="center" style="padding: 20px;">
              <a href="https://cm-web-pdn.azurewebsites.net/Support" target="_blank" style="padding: 10px 20px; color: #fff; background-color: #e7a695; text-decoration: none; border-radius: 5px; font-weight: bold;">Ir a PQR</a>
            </td>
          </tr>
          <!-- Footer -->
          <tr>
            <td align="center" style="color: #777777; font-size: 12px; padding: 10px;">
              <p style="margin: 0;">&copy; CM Group Corporation 2024. All rights reserved.</p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
`;
}