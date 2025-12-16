// src/components/WhatsAppLink.tsx

import React from 'react'
import Button from 'react-bootstrap/Button'
import { FaWhatsapp } from 'react-icons/fa'

/**
 * Props para el enlace de WhatsApp.
 * @property numero   - Número de WhatsApp (ej: '573134522158', SIN +)
 * @property mensaje  - Mensaje precargado para el chat
 * @property children - Elemento React para mostrar (botón, icono, texto...)
 */
interface WhatsAppLinkProps {
  numero: string
  mensaje: string
  children?: React.ReactNode
}

/**
 * WhatsAppLink
 * Enlace a WhatsApp usando un Button de React-Bootstrap:
 * - Abre en nueva pestaña (noopener noreferrer).
 * - Si se pasa children, lo renderiza dentro del botón; si no, muestra ícono + número.
 */
const WhatsAppLink: React.FC<WhatsAppLinkProps> = ({
  numero,
  mensaje,
  children,
}) => {
  const url = `https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`

  return (
    <Button
      as="a"
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      variant="success"
      className="d-flex align-items-center"
    >
      {children ? (
        children
      ) : (
        <>
          <FaWhatsapp className="me-2" />
          {`+${numero}`}
        </>
      )}
    </Button>
  )
}

export default WhatsAppLink
