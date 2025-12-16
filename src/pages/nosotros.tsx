// src/pages/nosotros.tsx

import { useEffect } from 'react'
import Head from 'next/head'
import Link from 'next/link'
import Image from 'next/image'                // ⬅️ Import Image
import Header from '../components/Header'
import Footer from '../components/Footer'
import styles from '../styles/Nosotros.module.css'
import AOS from 'aos'
import 'aos/dist/aos.css'
import { FaBullseye, FaEye, FaCheckCircle } from 'react-icons/fa'

export default function NosotrosPage() {
  useEffect(() => {
    AOS.init({ once: true, duration: 600 })
  }, [])

  return (
    <>
      <Head>
        <title>Nosotros | Multi-impresos</title>
        <meta
          name="description"
          content="Conoce quiénes somos, nuestra historia, misión, visión y valores."
        />
      </Head>

      <Header />

      <main>
        {/* HERO con nueva imagen de fondo */}
        <section className={styles.heroSection} data-aos="fade-up">
          <div className={styles.heroOverlay}>
            <h1>Nosotros</h1>
            <p>
              Desde aquel 7 de abril de 1994, cuando abrimos nuestras puertas en
              Aurora Norte de Bogotá, cada impresión ha sido la oportunidad de
              dar vida a historias y sueños. Con la pasión de los primeros días
              y la mirada puesta en la innovación, fuimos pioneros en impresión
              offset de gran formato y procesos ecoeficientes. Hoy, con un
              equipo creativo y control de color meticuloso, acompañamos a
              editoriales, empaques y proyectos publicitarios con soluciones
              integrales y tiempos ágiles.
            </p>
          </div>
        </section>

        {/* QUIÉNES SOMOS */}
        <section className={styles.aboutSection} data-aos="fade-up">
          <h2 className={styles.sectionTitle}>¿Quiénes somos?</h2>
          <p className={styles.aboutText}>
            Somos <strong>Multi-Impresos SAS</strong>, donde la creatividad
            encuentra su mejor expresión. Como líderes en comunicación gráfica,
            fusionamos
            <strong> innovación y calidad</strong> para hacer realidad tus
            ideas.
          </p>
        </section>

        {/* MISIÓN, VISIÓN, OBJETIVOS con fondo centrado */}
        <section className={styles.mvSection} data-aos="fade-up">
          <div className={styles.cardsContainer}>
            {/* Misión */}
            <div className={styles.card}>
              <div className={styles.cardHead}>
                <span className={styles.iconBadge}>
                  <FaBullseye />
                </span>
                <h3 className={styles.cardTitle}>Misión</h3>
              </div>
              <p>
                Somos una empresa del sector de la comunicación gráfica a la
                vanguardia, con infraestructura y personal idóneo, basada en
                procesos de mejoramiento continuo, para lograr un producto de
                alta calidad que genere rentabilidad y sostenibilidad en el
                tiempo.
              </p>
            </div>

            {/* Visión */}
            <div className={styles.card}>
              <div className={styles.cardHead}>
                <span className={styles.iconBadge}>
                  <FaEye />
                </span>
                <h3 className={styles.cardTitle}>Visión</h3>
              </div>
              <p>
                Para el año 2025, ser una empresa líder y reconocida en la
                comunicación gráfica, altamente competente, que supere las
                expectativas y genere confianza y respaldo a nuestras partes
                interesadas, basada en la mejora continua y el cumplimiento de
                la responsabilidad social empresarial.
              </p>
            </div>

            {/* Objetivos integrales */}
            <div className={styles.card}>
              <div className={styles.cardHead}>
                <span className={styles.iconBadge}>
                  <FaCheckCircle />
                </span>
                <h3 className={styles.cardTitle}>Objetivos Integrales</h3>
              </div>
              <ul className={styles.checkList}>
                <li>Cumplir las espectativas de nuestros clientes</li>
                <li>
                  Garantizar Talento humano competente y confiables para lograr
                  la satisfacción de nuestros clientes.
                </li>
                <li>
                  Mantener altos estándares de calidad, seguridad y salud en el
                  trabajo y medio ambiente, y mejorar continuamente el sistema
                  de gestión integral.
                </li>
                <li>
                  Controlar los procesos estratégicos, misionales y de apoyo
                  garantizando la eficiencia y eficacia a fin de optimizar los
                  recursos y cumplir con las necesidades de nuestros clientes y
                  de las partes interesadas.
                </li>
                <li>
                  Cumplir con la legislación nacional en materia de seguridad y
                  salud en el trabajo, medio ambiente, y otras normas aplicables
                  relacionadas con sus peligros, aspectos ambientales y gestión
                  en general.
                </li>
                <li>
                  Identificar continuamente los peligros, evaluar y valorar los
                  riesgos, así como la determinación de los respectivos
                  controles.
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* SOSTENIBILIDAD */}
        <section className={styles.sostenibilidadSection} data-aos="fade-up">
          <h2 className={styles.sectionTitle}>Sostenibilidad</h2>
          <div className={styles.certContainer}>
            <a
              href="/sedex-certificado.pdf"
              className="d-inline-block"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Image
                src="/images/sedex-logo.png"
                alt="Certificado Sedex"
                width={120}
                height={120}
                priority
              />
            </a>
          </div>
        </section>


        {/* CTA FINAL */}
        <section className={styles.ctaSection} data-aos="fade-up">
          <h2>¿Quieres conocer más o trabajar con nosotros?</h2>
          <Link href="/contact" className="ctaButton">
            Contáctanos
          </Link>
        </section>
      </main>

      <Footer />
    </>
  )
}
