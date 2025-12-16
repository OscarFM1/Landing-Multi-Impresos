// src/pages/_app.tsx

import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap-icons/font/bootstrap-icons.css'
import 'aos/dist/aos.css'
import '../styles/globals.css'

import type { AppProps } from 'next/app'
import Head from 'next/head'
import Link from 'next/link'
import { useEffect } from 'react'
import AOS from 'aos'
import { Poppins } from 'next/font/google'
import { Button } from 'react-bootstrap'
import { FaWhatsapp } from 'react-icons/fa'

import Header from '../components/Header'
import WhatsAppLink from '../components/WhatsAppLink'
import ButterflyFollower from '../components/ButterflyFollower'  // ← importamos

// Fuente Poppins
const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '600'],
  variable: '--font-poppins',
})

export default function App({ Component, pageProps }: AppProps) {
  useEffect(() => {
    // Inicializamos AOS
    AOS.init({ duration: 800, once: true })

    // Cargamos el JS de Bootstrap en cliente
    if (typeof window !== 'undefined') {
      // eslint-disable-next-line @typescript-eslint/no-var-requires
      require('bootstrap/dist/js/bootstrap.bundle.min.js')
    }
  }, [])

  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER
  const whatsappMessage =
    'Buen día, estoy interesado en conocer más sobre sus servicios de impresión integrales.'

  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
        <title>Multi-Impresos • {pageProps.title ?? 'Inicio'}</title>
      </Head>

      {/* Mariposa que sigue el cursor */}
      <ButterflyFollower />

      {/* Header fijo en todas las páginas */}
      <Header />

      {/* Contenido de la página */}
      <main className={poppins.variable}>
        <Component {...pageProps} />
      </main>

      {/* Botón flotante Cotiza Ahora (esquina inferior izquierda) */}
      <div
        className="position-fixed bottom-0 start-0 m-4 d-none d-sm-block"
        style={{ zIndex: 1200 }}
      >
        <Link href="/cotizaciones" passHref>
          <Button
            variant="primary"
            className="rounded-circle p-3 shadow-lg"
            title="Cotiza Ahora"
          >
            Cotiza
          </Button>
        </Link>
      </div>

      {/* Botón flotante WhatsApp (esquina inferior derecha) */}
      {whatsappNumber && (
        <div
          className="position-fixed bottom-0 end-0 m-4"
          style={{ zIndex: 1200 }}
        >
          <WhatsAppLink numero={whatsappNumber} mensaje={whatsappMessage}>
            <FaWhatsapp size={32} />
          </WhatsAppLink>
        </div>
      )}
    </>
  )
}
