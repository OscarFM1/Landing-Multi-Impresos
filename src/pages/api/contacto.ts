// src/pages/api/contacto.ts

import type { NextApiRequest, NextApiResponse } from 'next'
import nodemailer from 'nodemailer'
import ExcelJS from 'exceljs'
import { Buffer } from 'buffer'

type ResponseData = {
  success: boolean
  message: string
  previewUrl?: string
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<ResponseData>
) {
  if (req.method !== 'POST') {
    return res
      .status(405)
      .json({ success: false, message: 'Método no permitido' })
  }

  const { nombre, email, telefono, mensaje, recaptcha } = req.body
  if (!nombre || !email || !mensaje || !recaptcha) {
    return res
      .status(400)
      .json({ success: false, message: 'Faltan datos requeridos o captcha.' })
  }

  // 1) Validar reCAPTCHA con Google
  try {
    const secretKey = process.env.RECAPTCHA_SECRET_KEY!
    const capRes = await fetch(
      'https://www.google.com/recaptcha/api/siteverify',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: `secret=${secretKey}&response=${recaptcha}`,
      }
    ).then(r => r.json())

    if (!capRes.success) {
      return res
        .status(400)
        .json({ success: false, message: 'Captcha inválido.' })
    }
  } catch (err) {
    console.error('Error validando captcha:', err)
    return res
      .status(500)
      .json({ success: false, message: 'Error validando captcha.' })
  }

  // 2) Crear el Excel en memoria
  const workbook = new ExcelJS.Workbook()
  const sheet = workbook.addWorksheet('Contactos')
  sheet.columns = [
    { header: 'Timestamp', key: 'timestamp', width: 25 },
    { header: 'Nombre',    key: 'nombre',    width: 30 },
    { header: 'Email',     key: 'email',     width: 30 },
    { header: 'Teléfono',  key: 'telefono',  width: 20 },
    { header: 'Mensaje',   key: 'mensaje',   width: 50 },
  ]
  sheet.addRow({
    timestamp: new Date().toISOString(),
    nombre,
    email,
    telefono: telefono || '—',
    mensaje,
  })

  // 3) Generar buffer de Node.js a partir del ArrayBuffer
  let buffer: Buffer
  try {
    const arrayBuffer = await workbook.xlsx.writeBuffer()
    buffer = Buffer.from(arrayBuffer)
  } catch (err) {
    console.error('Error generando Excel:', err)
    return res
      .status(500)
      .json({ success: false, message: 'Error generando Excel.' })
  }

  // 4) Configurar transporter SMTP con .env.local
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: parseInt(process.env.SMTP_PORT || '587', 10),
    secure: process.env.SMTP_SECURE === 'true',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  })

  // 5) Enviar correo con adjunto
  try {
    const info = await transporter.sendMail({
      from: `"Web Multi-Impresos" <${process.env.SMTP_USER}>`,
      to: process.env.CONTACT_DEST_EMAIL,
      subject: `Nuevo contacto de ${nombre}`,
      text: `
Tienes un nuevo mensaje de contacto:

Nombre: ${nombre}
Email:  ${email}
Teléfono: ${telefono || '—'}

Mensaje:
${mensaje}
      `,
      attachments: [
        {
          filename: `contacto-${Date.now()}.xlsx`,
          content: buffer,
        },
      ],
    })

    const previewUrl = nodemailer.getTestMessageUrl(info) || undefined

    return res
      .status(200)
      .json({ success: true, message: 'Correo enviado.', previewUrl })
  } catch (err: any) {
    console.error('Error enviando correo:', err)
    return res
      .status(500)
      .json({ success: false, message: 'Error enviando correo.' })
  }
}
