// src/pages/empaques.tsx
// Ajustes clave:
// - Evitar doble scrollbar: <main style={{ overflowX: 'hidden' }}>
// - Corregir overlay duplicado: <p className={styles.heroText}> (antes usaba heroOverlay)
// - Mantener AOS y estructura original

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
import styles from '../styles/Empaques.module.css'

export default function EmpaquesPage() {
  useEffect(() => {
    AOS.init({ once: true, duration: 600 })
  }, [])

  const servicio = (services as Service[]).find(s => s.id === 'empaques')
  if (!servicio) {
    return (
      <>
        <Head><title>Empaques | Multi-impresos</title></Head>
        <Header />
        <main className="text-center py-12">
          <p className="text-red-500">Lo sentimos, el servicio no está disponible.</p>
        </main>
        <Footer />
      </>
    )
  }

  const features = [
    {
      title: 'Cajas Personalizadas',
      icon: '/images/image00026.jpeg',
      desc: 'Diseño y producción de cajas rígidas y plegables a medida, adaptadas a tu marca.',
    },
    {
      title: 'Empaques Ecológicos',
      icon: '/images/image00029.jpeg',
      desc: 'Materiales sostenibles y procesos responsables para reducir tu huella ambiental.',
    },
    {
      title: 'Sobres & Bolsas',
      icon: '/images/img_bolsas.jpg',
      desc: 'Soluciones flexibles en papel y plástico para proteger y presentar tu producto.',
    },
  ]

  return (
    <>
      <Head>
        <title>Empaques | Multi-impresos</title>
        <meta name="description" content={servicio.description} />
      </Head>

      <Header />

      {/* Importante: sólo ocultamos overflow horizontal, NO creamos scroll interno */}
      <main style={{ overflowX: 'hidden' }}>
        {/* HERO */}
        <section className={styles.heroBg} data-aos="fade-up">
          <div className={styles.heroOverlay}>
            <h1>Empaques</h1>
            {/* Antes usaba styles.heroOverlay y heredaba posicionamiento → podía estirar el layout */}
            <p className={styles.heroText}>{servicio.description}</p>
          </div>
        </section>

        {/* DESCRIPCIÓN */}
        <section className={styles.descriptionSection} data-aos="fade-up">
          <p className={styles.descriptionText}>{servicio.description}</p>
        </section>

        {/* FEATURES */}
        <section className={styles.featuresSection} data-aos="fade-up">
          <h2 className={styles.featuresTitle}>¿Qué ofrecemos en Empaques?</h2>
          <div className={styles.featuresGrid}>
            {features.map((f, i) => (
              <div
                key={i}
                className={styles.featureCard}
                data-aos="zoom-in"
                style={{ animationDelay: `${i * 150}ms` }}
              >
                {/* Contenedor con position:relative para que Image layout="fill" no “desborde” */}
                <div className={styles.featureImageContainer}>
                  <Image
                    src={f.icon}
                    alt={f.title}
                    layout="fill"
                    objectFit="cover"
                  />
                </div>
                <h3 className={styles.featureTitle}>{f.title}</h3>
                <p className={styles.featureDesc}>{f.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA FINAL */}
        <section className={styles.ctaSection} data-aos="fade-up">
          <h2 className={styles.ctaTitle}>Empaques personalizados para tu marca</h2>
          <Link href="/cotizaciones?type=empaques" className={styles.ctaButton}>
            Solicitar Cotización
          </Link>
        </section>
      </main>

      <Footer />
    </>
  )
}
