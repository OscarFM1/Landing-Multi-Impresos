// src/lib/email.ts

import nodemailer from 'nodemailer';

/**
 * Opciones para el envío de correo electrónico.
 * @property to      - Email(s) destino (string, uno o varios separados por coma)
 * @property subject - Asunto del correo
 * @property html    - Contenido HTML del mensaje
 */
type MailOptions = { to: string; subject: string; html: string };

/**
 * sendEmail
 * Función asíncrona para enviar emails tanto en desarrollo como en producción.
 * - En desarrollo (NODE_ENV=development), usa Ethereal para pruebas y muestra el link de preview en consola.
 * - En producción, usa los datos SMTP reales desde variables de entorno.
 *
 * Uso:
 *   await sendEmail({ to, subject, html })
 *
 * Seguridad:
 * - Nunca expone credenciales en frontend.
 * - Las variables de entorno deben estar definidas en .env.local o tu proveedor.
 *
 * Escalabilidad:
 * - Puedes extender las opciones de mail agregando más campos a MailOptions según la necesidad (bcc, cc, text, attachments, etc).
 */
export async function sendEmail(opts: MailOptions) {
  let transporter;
  let fromAddress: string;

  if (process.env.NODE_ENV === 'development') {
    // 1) Crea cuenta de prueba (Ethereal, SOLO para desarrollo)
    const testAccount = await nodemailer.createTestAccount();
    transporter = nodemailer.createTransport({
      host: testAccount.smtp.host,
      port: testAccount.smtp.port,
      secure: testAccount.smtp.secure,
      auth: {
        user: testAccount.user,
        pass: testAccount.pass,
      },
    });

    // 2) Usa la cuenta Ethereal como remitente en desarrollo
    fromAddress = testAccount.user;
  } else {
    // En producción, usa SMTP real configurado por variables de entorno
    transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST!,
      port: Number(process.env.SMTP_PORT),
      secure: process.env.SMTP_SECURE === 'true',
      auth: {
        user: process.env.SMTP_USER!,
        pass: process.env.SMTP_PASS!,
      },
    });

    fromAddress = `"Web Cotizaciones" <${process.env.SMTP_USER!}>`;
  }

  // Envío de correo
  const info = await transporter.sendMail({
    from: fromAddress,
    to: opts.to,
    subject: opts.subject,
    html: opts.html,
  });

  // En desarrollo: imprime URL de vista previa de Ethereal
  if (process.env.NODE_ENV === 'development') {
    console.log('Preview URL:', nodemailer.getTestMessageUrl(info));
  }

  return info;
}
