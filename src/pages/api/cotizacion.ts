// src/pages/api/cotizacion.ts

import type { NextApiRequest, NextApiResponse } from "next";
import nodemailer from "nodemailer";
import axios from "axios";
import ExcelJS from "exceljs";
import fs from "fs";
import path from "path";

const LABELS: Record<string, string> = {
  name: "Nombre",
  email: "Email",
  phone: "Teléfono",
  company: "Empresa",
  type: "Servicio",
  sizeType: "Tamaño",
  measurements: "Medidas",
  material: "Material",
  acabados: "Acabados",
  observations: "Observaciones",
  portadaSize: "Portada - Tamaño",
  portadaMaterial: "Portada - Material",
  portadaAcabados: "Portada - Acabados",
  portadaObservations: "Portada - Observaciones",
  contenidoPages: "Contenido - # Páginas",
  contenidoSize: "Contenido - Tamaño",
  contenidoMaterial: "Contenido - Material",
  contenidoAcabados: "Contenido - Acabados",
  contenidoObservations: "Contenido - Observaciones",
  entregaLugar: "Lugar de Entrega",
  llevaDistribucion: "Lleva Distribución",
  paquetesDistribucion: "# Paquetes",
};

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Método no permitido" });
  }

  // Determinar si estamos en producción o no
  const isProd = process.env.NEXT_PUBLIC_RECAPTCHA_MODE === "prod";
  const skipRecaptcha = !isProd;

  try {
    // 1️⃣ Validar reCAPTCHA sólo en prod
    const token = req.body.recaptchaToken;
    if (!skipRecaptcha) {
      if (!token) {
        return res.status(400).json({ message: "Falta token reCAPTCHA" });
      }
      const secretKey = isProd
        ? process.env.RECAPTCHA_SECRET_KEY_PROD!
        : process.env.RECAPTCHA_SECRET_KEY_DEV!;
      const { data: recap } = await axios.post(
        "https://www.google.com/recaptcha/api/siteverify",
        null,
        {
          params: {
            secret: secretKey,
            response: token,
          },
        }
      );
      if (!recap.success) {
        return res.status(400).json({
          message: "Falló la verificación de reCAPTCHA",
          details: recap["error-codes"] || [],
        });
      }
    }

    // 2️⃣ Determinar qué campos incluir según servicio
    const serviceType =
      (req.query.type as string) || (req.body.type as string) || "";
    const common = ["name", "email", "phone", "company", "type"];
    let specific: string[] = [];
    if (serviceType === "gran-formato") {
      specific = ["sizeType", "material", "acabados", "observations"];
    } else if (serviceType === "publicomercial") {
      specific = [
        "sizeType",
        "measurements",
        "material",
        "acabados",
        "observations",
      ];
    } else if (serviceType === "editorial") {
      specific = [
        "portadaSize",
        "portadaMaterial",
        "portadaAcabados",
        "portadaObservations",
        "contenidoPages",
        "contenidoSize",
        "contenidoMaterial",
        "contenidoAcabados",
        "contenidoObservations",
      ];
    }
    const delivery = ["entregaLugar", "llevaDistribucion", "paquetesDistribucion"];
    const keys = [...common, ...specific, ...delivery];

    // 3️⃣ Crear el workbook y la hoja
    const workbook = new ExcelJS.Workbook();
    const sheet = workbook.addWorksheet("Cotización", {
      views: [{ state: "frozen", ySplit: 1 }],
    });

    // 4️⃣ Definir columnas
    sheet.columns = keys
      .map((key) => ({
        header: LABELS[key],
        key,
        width: Math.max((LABELS[key] || key).length + 5, 15),
      }))
      .concat({ header: "Fecha", key: "fecha", width: 20 });

    // 5️⃣ Estilizar encabezado
    const headerRow = sheet.getRow(1);
    headerRow.height = 24;
    headerRow.font = { bold: true, color: { argb: "FFFFFFFF" }, size: 12 };
    headerRow.alignment = { horizontal: "center", vertical: "middle" };
    headerRow.eachCell((cell) => {
      cell.fill = {
        type: "pattern",
        pattern: "solid",
        fgColor: { argb: "FF004FA1" },
      };
      cell.border = {
        top: { style: "thin", color: { argb: "FF004FA1" } },
        left: { style: "thin", color: { argb: "FF004FA1" } },
        bottom: { style: "thin", color: { argb: "FF004FA1" } },
        right: { style: "thin", color: { argb: "FF004FA1" } },
      };
    });

    // 6️⃣ Agregar fila de datos
    const rowValues: Record<string, any> = {};
    keys.forEach((key) => {
      let v = req.body[key];
      if (key === "llevaDistribucion") v = v ? "Sí" : "No";
      rowValues[key] = v != null ? v : "";
    });
    rowValues.fecha = new Date().toLocaleString("es-CO");
    sheet.addRow(rowValues);

    // 7️⃣ Estilizar fila de datos
    sheet.getRow(2).eachCell((cell, colNumber) => {
      const isEven = 2 % 2 === 0;
      cell.fill = {
        type: "pattern",
        pattern: "solid",
        fgColor: { argb: isEven ? "FFF0F8FF" : "FFFFFFFF" },
      };
      cell.alignment = { horizontal: "center", vertical: "middle" };
      cell.border = {
        top: { style: "thin", color: { argb: "FF004FA1" } },
        left: { style: "thin", color: { argb: "FF004FA1" } },
        bottom: { style: "thin", color: { argb: "FF004FA1" } },
        right: { style: "thin", color: { argb: "FF004FA1" } },
      };
    });

    // 8️⃣ Guardar temporalmente el archivo
    const tmpPath = path.join(process.cwd(), "cotizacion.xlsx");
    await workbook.xlsx.writeFile(tmpPath);

    // 9️⃣ Enviar por correo (Mailtrap vs cPanel)
    const mailMode = process.env.MAIL_MODE === "cpanel" ? "CPANEL" : "MAILTRAP";
    const transporter = nodemailer.createTransport({
      host: process.env[`SMTP_HOST_${mailMode}`]!,
      port: Number(process.env[`SMTP_PORT_${mailMode}`]!),
      secure: process.env[`SMTP_SECURE_${mailMode}`] === "true",
      auth: {
        user: process.env[`SMTP_USER_${mailMode}`]!,
        pass: process.env[`SMTP_PASS_${mailMode}`]!,
      },
    });

    await transporter.sendMail({
      from: `"Multi-Impresos" <${process.env[`SMTP_USER_${mailMode}`]}>`,
      to: process.env.CONTACT_EMAIL,
      subject: `Nueva cotización: ${serviceType}`,
      html: `<p>Se ha recibido una nueva cotización (${serviceType}). Revisa el archivo adjunto.</p>`,
      attachments: [{ filename: "cotizacion.xlsx", path: tmpPath }],
    });

    // 🔟 Limpiar y responder
    fs.unlinkSync(tmpPath);
    return res.status(200).json({ message: "Cotización enviada correctamente" });
  } catch (err: any) {
    console.error("Error en cotización:", err);
    return res.status(500).json({ message: "Error al enviar la cotización" });
  }
}
