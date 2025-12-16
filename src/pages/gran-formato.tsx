// src/pages/gran-formato.tsx

import { useEffect } from 'react'
import Head from 'next/head'
import Link from 'next/link'
import Image from 'next/image'
import AOS from 'aos'
import 'aos/dist/aos.css'
import Header from '../components/Header'
import Footer from '../components/Footer'
import type { Service } from '../types/service'
import services from '../data/services.json'
import styles from '../styles/GranFormato.module.css'

export default function GranFormatoPage() {
  // Inicializa AOS
  useEffect(() => {
    AOS.init({ once: true, duration: 600 })
  }, [])

  const servicio = (services as Service[]).find(s => s.id === 'gran-formato')
  if (!servicio) {
    return (
      <>
        <Head>
          <title>Gran Formato | Multi-impresos</title>
        </Head>
        <Header />
        <main className="container mx-auto px-4 py-12 text-center">
          <p className="text-red-500">Lo sentimos, el servicio no está disponible.</p>
        </main>
        <Footer />
      </>
    )
  }

  const features = [
    { title: 'Impresión Duradera', icon: '/images/Gran_formato2.PNG', desc: 'Impresión de alta resistencia, ideal para exteriores e interiores.' },
    { title: 'Murales y Vinilos', icon: '/images/Gran_formato4.PNG', desc: 'Vinilos decorativos y murales personalizados para potenciar tus espacios.' },
    { title: 'Pórticos Publicitarios', icon: '/images/Gran_formato3.PNG', desc: 'Transforma tus vehículos en soportes publicitarios móviles con acabado profesional.' },
    { title: 'Señalética Corporativa', icon: '/images/Gran_formato5.PNG', desc: 'Displays y señalización de gran impacto visual y durabilidad.' },
  ]

  return (
    <>
      <Head>
        <title>Gran Formato | Multi-impresos</title>
        <meta name="description" content={servicio.description} />
      </Head>

      <Header />

      <main className="overflow-x-hidden">
        {/* HERO */}
        <section className={styles.heroBg} data-aos="fade-up">
          <div className={styles.heroOverlay}>
            <h1>Gran Formato</h1>
            <p>Tu proyecto de gran formato con calidad profesional y alto impacto.</p>
          </div>
        </section>

        {/* DESCRIPCIÓN */}
        <section className={styles.descriptionSection} data-aos="fade-up">
          <div className={styles.descriptionText}>{servicio.description}</div>
        </section>

        {/* FEATURES */}
        <section className={styles.featuresSection} data-aos="fade-up">
          <h2 className={styles.featuresTitle}>¿Qué ofrecemos en Gran Formato?</h2>
          <div className={styles.featuresGrid}>
            {features.map((f, idx) => (
              <div
                key={idx}
                className={styles.featureCard}
                data-aos="zoom-in"
                data-aos-delay={`${idx * 100}`}
              >
                <div className={styles.featureImageContainer}>
                  <Image src={f.icon} width={320} height={220} alt={f.title} className={styles.featureImage} />
                </div>
                <h3 className={styles.featureTitle}>{f.title}</h3>
                <p className={styles.featureDesc}>{f.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA FINAL */}
        <section
          className={styles.ctaSection}
          data-aos="fade-up"
          data-aos-offset="200"
          data-aos-duration="800"
          data-aos-easing="ease-in-out"
        >
          <div className="max-w-xl mx-auto">
            <h2 className={styles.ctaTitle}>Listo para impresiones de gran impacto?</h2>
            <Link href="/cotizaciones?type=gran-formato" legacyBehavior>
              <a className={styles.ctaButton}>Solicitar Cotización</a>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
