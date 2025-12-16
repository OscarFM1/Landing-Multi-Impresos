// src/components/Footer.tsx

import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import {
  MapPin,
  Phone,
  Mail,
  Clock
} from 'lucide-react'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-dark text-light border-top border-info pt-5">
      <div className="container">
        <div className="row gy-4">
          {/* Contáctenos */}
          <div className="col-12 col-md-4">
            <h5>Contáctenos</h5>
            <ul className="list-unstyled">
              <li className="d-flex align-items-start mb-2">
                <MapPin className="me-2" /> Calle 76 No. 24 – 37
              </li>
              <li className="d-flex align-items-start mb-2">
                <Phone className="me-2" /> +57 313 4522158
              </li>
              <li className="d-flex align-items-start mb-2">
                <Mail className="me-2" /> cotizaciones@multiimpresos.com
              </li>
              <li className="d-flex align-items-start">
                <Clock className="me-2" />
                <div>
                  Lunes – Viernes: 7:00 AM – 4:30 PM<br/>
                  Sábado: 8:00 AM – 11:30 AM
                </div>
              </li>
            </ul>
          </div>

          {/* Encuéntranos */}
          <div className="col-12 col-md-4">
            <h5>Encuéntranos</h5>
            <div className="ratio ratio-16x9 rounded shadow-sm overflow-hidden">
              <iframe
                src="https://www.google.com/maps?q=Calle+76+No.+24+-+37,+Bogotá&z=16&output=embed"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Acreditación ISO */}
          <div className="col-12 col-md-4 text-center">
            <h5>Acreditación ISO</h5>
            <div className="p-3 bg-secondary rounded d-inline-block">
              <Image
                src="/images/ISO_9001.png"
                alt="Acreditación ISO 9001"
                width={120}
                height={120}
                priority
              />
            </div>
          </div>
        </div>

        {/* Enlaces legales */}
        <hr className="border-secondary my-4" />
        <div className="d-flex flex-wrap justify-content-center gap-2 small">
          {/* PDF se abre con <a> normal */}
          <a
            href="/politica-datos.pdf"
            className="text-secondary text-decoration-none"
            target="_blank"
            rel="noopener noreferrer"
          >
            Política de Datos
          </a>
          <span className="text-secondary">│</span>
          {/* Enlace a página de denuncias */}
          <Link href="/denuncias" className="text-secondary text-decoration-none">
            Denuncias
          </Link>
          <span className="text-secondary">│</span>
          {/* Ruta interna Next.js */}
          <Link href="/terminos" className="text-secondary text-decoration-none">
            Términos y Condiciones
          </Link>
          <span className="text-secondary">│</span>
          <span className="text-secondary">
            © {year} Multi-impresos. Todos los derechos reservados.
          </span>
        </div>

      </div>
    </footer>
  )
}
