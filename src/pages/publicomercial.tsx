// src/pages/publicomercial.tsx
import { useEffect } from 'react'
import Head from 'next/head'
import Link from 'next/link'
import AOS from 'aos'
import 'aos/dist/aos.css'
import Header from '../components/Header'
import Footer from '../components/Footer'
import type { Service } from '../types/service'
import services from '../data/services.json'
import styles from '../styles/Publicomercial.module.css'

export default function PublicomercialPage() {
  useEffect(() => {
    AOS.init({ once: true, duration: 600 })
  }, [])

  const servicio = (services as Service[]).find(s => s.id === 'publicomercial')
  if (!servicio) {
    return (
      <>
        <Head><title>Publicomercial | Multi-Impresos</title></Head>
        <Header />
        <main className="text-center py-5">
          <p className="text-danger">Servicio no disponible.</p>
        </main>
        <Footer />
      </>
    )
  }

  // Bloque de estilos responsivos para el hero
  const responsiveHeroStyles = `
    @media (max-width: 576px) {
      .${styles.heroContent} h1 {
        font-size: 1.8rem;
        line-height: 1.2;
      }
      .${styles.heroContent} p {
        font-size: 1rem;
        line-height: 1.4;
        white-space: normal;
      }
    }
  `

  const features = [
    {
      title: 'Calendarios y Rompetráficos',
      icon: '/images/Rompetraficos 1.png',
      desc: 'Publicidad útil que permanece a la vista los 365 días del año.',
    },
    {
      title: 'Libretas y Cuadernos',
      icon: '/images/Libretas y cuadernos 3.png',
      desc: 'Regalos corporativos que refuerzan tu marca cada día.',
    },
    {
      title: 'Habladores y Chispas',
      icon: '/images/Chispas-11.png',
      desc: 'Material POP que destaca tus promociones en el punto de venta.',
    },
  ]

  return (
    <>
      <Head>
        <title>Publicomercial | Multi-Impresos</title>
        <meta name="description" content={servicio.description} />
      </Head>

      {/* Inyectamos aquí nuestros estilos responsivos */}
      <style jsx>{responsiveHeroStyles}</style>

      <Header />

      {/* Importante: sólo ocultamos overflow horizontal */}
      <main style={{ overflowX: 'hidden' }}>
        {/* HERO */}
        <section className={styles.heroSection} data-aos="fade-up">
          <div className={styles.heroContent}>
            <h1 className={styles.heroTitle}>Publicomercial</h1>
            <p className={styles.heroSubtitle}>{servicio.description}</p>
          </div>
        </section>

        {/* DESCRIPCIÓN */}
        <section className={styles.descriptionSection} data-aos="fade-up">
          <p className={styles.descriptionText}>{servicio.description}</p>
        </section>

        {/* FEATURES */}
        <section className={styles.featuresSection} data-aos="fade-up">
          <h2 className={styles.featuresTitle}>¿Qué ofrecemos en Publicomercial?</h2>
          <div className={styles.featuresGrid}>
            {features.map((f, i) => (
              <div
                key={i}
                className={styles.featureCard}
                data-aos="zoom-in"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <img src={f.icon} alt={f.title} className={styles.featureIcon} />
                <h3 className={styles.featureTitle}>{f.title}</h3>
                <p className={styles.featureDesc}>{f.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA FINAL */}
        <section className={styles.ctaSection} data-aos="fade-up">
          <h2 className={styles.ctaTitle}>Impulsa tu comunicación comercial</h2>
          <Link href="/cotizaciones?type=publicomercial" className={styles.ctaButton}>
            Solicitar Cotización
          </Link>
        </section>
      </main>

      <Footer />
    </>
  )
}
