// src/pages/editorial.tsx

import { useState, useEffect } from 'react'
import Head from 'next/head'
import Image from 'next/image'
import {
  Container,
  Row,
  Col,
  Card,
  Tabs,
  Tab
} from 'react-bootstrap'
import AOS from 'aos'
import 'aos/dist/aos.css'
import Header from '../components/Header'
import Footer from '../components/Footer'
import servicesData from '../data/services.json'
import styles from '../styles/Editorial.module.css'

// Datos de máquina y trabajos
const offsetSpecs = [
  'Placa de impresión de 5 colores',
  'Máximo 80×120 cm',
  'Resolución 2400 dpi',
  'Sistema de secado UV rápido'
]
const offsetWorkTypes = [
  'Tiradas medianas y grandes',
  'Catálogos y revistas',
  'Folletos corporativos'
]
const offsetRuns = [
  'Mínimo 500 ejemplares',
  'Máximo 10,000 ejemplares en una sola tirada'
]

const digitalSpecs = [
  'Impresión hoja a hoja',
  'Máximo 33×48 cm',
  'Resolución 1200 dpi',
  'Acabados bajo demanda'
]
const digitalWorkTypes = [
  'Tiradas cortas (una copia)',
  'Prototipos y pruebas de color',
  'Impresión personalizada'
]
const digitalRuns = [
  'Desde 1 copia en adelante',
  'Ideal hasta 500 ejemplares por tirada'
]

// Descuentos por paquetes
const promotions = [
  { percent: 3, range: '5–10 títulos' },
  { percent: 5, range: '11–20 títulos' },
  { percent: 8, range: 'Más de 20 títulos' }
]

// Features destacadas (extensiones corregidas de .jpg)
const features = [
  {
    title: 'Revistas y Catálogos',
    icon: '/images/revistas_catalogos.jpeg',
    desc: 'Diseño moderno y acabados profesionales para impulsar tu publicación.'
  },
  {
    title: 'Libros y Manuales',
    icon: '/images/Libros_manuales.jpg',
    desc: 'Calidad editorial con encuadernación, papel y tipografías de primera.'
  },
  {
    title: 'Folletos y Flyers',
    icon: '/images/flyer.jpg',
    desc: 'Soluciones rápidas y económicas para tus campañas promocionales.'
  },
  {
    title: 'Textos Escolares',
    icon: '/images/textos_escolares.jpeg',
    desc: 'Material pedagógico adaptado a tus necesidades educativas.'
  }
]

export default function EditorialPage() {
  useEffect(() => { AOS.init({ once: true, duration: 600 }) }, [])
  const editorial = servicesData.find(s => s.id === 'editorial')
  const [tabKey, setTabKey] = useState<'offset'|'digital'>('offset')

  if (!editorial) {
    return (
      <>
        <Head>
          <title>Editorial | Multi-Impresos</title>
        </Head>
        <Header />
        <Container className="py-5 text-center">
          <p className="text-danger">Servicio no disponible.</p>
        </Container>
        <Footer />
      </>
    )
  }

  return (
    <>
      <Head>
        <title>Editorial | Multi-Impresos</title>
        <meta name="description" content={editorial.description} />
      </Head>

      <Header />

      {/* Hero */}
      <section className={styles.hero} data-aos="fade-up">
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>Editorial</h1>
          <p className={styles.heroSubtitle}>{editorial.title}</p>
        </div>
      </section>

      {/* Descripción */}
      <section className="py-5" data-aos="fade-up">
        <Container>
          <p className={`lead text-center ${styles.description}`}>{editorial.description}</p>
        </Container>
      </section>

      {/* Especificaciones / Trabajos / Tirajes */}
      <section className="py-5 bg-light" data-aos="fade-up">
        <Container className={styles.tabsWrapper}>
          <Tabs
            id="machine-tabs"
            activeKey={tabKey}
            onSelect={k => setTabKey(k as 'offset'|'digital')}
            className="mb-4 justify-content-center"
            fill
          >
            <Tab eventKey="offset" title="Offset">
              <Card className={`shadow-sm ${styles.tabCard} p-4`}>
                <Row className="mb-3">
                  {offsetSpecs.map(spec => (
                    <Col md={6} key={spec} className="d-flex align-items-start mb-2">
                      <i className="bi bi-check-circle-fill text-primary me-2 fs-4" />
                      <span>{spec}</span>
                    </Col>
                  ))}
                </Row>
                <Row className="mb-3">
                  {offsetWorkTypes.map(job => (
                    <Col md={6} key={job} className="d-flex align-items-start mb-2">
                      <i className="bi bi-briefcase-fill text-primary me-2 fs-4" />
                      <span>{job}</span>
                    </Col>
                  ))}
                </Row>
                <Row className="mb-3">
                  {offsetRuns.map(run => (
                    <Col md={6} key={run} className="d-flex align-items-start mb-2">
                      <i className="bi bi-printer-fill text-primary me-2 fs-4" />
                      <span>{run}</span>
                    </Col>
                  ))}
                </Row>
              </Card>
            </Tab>
            <Tab eventKey="digital" title="Digital">
              <Card className={`shadow-sm ${styles.tabCard} p-4`}>
                <Row className="mb-3">
                  {digitalSpecs.map(spec => (
                    <Col md={6} key={spec} className="d-flex align-items-start mb-2">
                      <i className="bi bi-check-circle-fill text-primary me-2 fs-4" />
                      <span>{spec}</span>
                    </Col>
                  ))}
                </Row>
                <Row className="mb-3">
                  {digitalWorkTypes.map(job => (
                    <Col md={6} key={job} className="d-flex align-items-start mb-2">
                      <i className="bi bi-briefcase-fill text-primary me-2 fs-4" />
                      <span>{job}</span>
                    </Col>
                  ))}
                </Row>
                <Row className="mb-3">
                  {digitalRuns.map(run => (
                    <Col md={6} key={run} className="d-flex align-items-start mb-2">
                      <i className="bi bi-printer-fill text-primary me-2 fs-4" />
                      <span>{run}</span>
                    </Col>
                  ))}
                </Row>
              </Card>
            </Tab>
          </Tabs>
        </Container>
      </section>

      {/* Features */}
      <section className="py-5" data-aos="fade-up">
        <Container>
          <h2 className={`text-center mb-4 ${styles.featuresHeading}`}>¿Qué ofrecemos en Editorial?</h2>
          <Row xs={1} sm={2} lg={4} className="g-4">
            {features.map(f => (
              <Col key={f.title} data-aos="zoom-in">
                <Card className={`h-100 shadow-sm text-center ${styles.featureCard}`}>                  
                  <div className={styles.imageWrapper}>
                    <Image src={f.icon} alt={f.title} layout="fill" objectFit="cover" />
                  </div>
                  <Card.Body>
                    <h3 className="featureTitle">{f.title}</h3>
                    <p className="featureDesc">{f.desc}</p>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Promociones */}
      <section className={`${styles.promoSection} py-5`} data-aos="fade-up">
        <Container>
          <h3 className={`text-center mb-4 ${styles.promoHeading}`}>Precios Especiales por Paquetes de Libros</h3>
          <div className={styles.promoGrid}>
            {promotions.map(promo => (
              <div key={promo.range} className={styles.promoCard} data-aos="fade-up">
                <div className={styles.promoCardHeader}>
                  <span className={styles.promoPercent}>{promo.percent}%</span>
                  <span className={styles.promoOff}>OFF</span>
                </div>
                <div className={styles.promoRange}>{promo.range}</div>
              </div>
            ))}
          </div>
          <div className={styles.promoFooter}>
            <p className={styles.promoFooterText}>Tiempos de entrega: Desde el 3er día tras aprobación de PDF o prueba física.</p>
            <p className={styles.promoFooterText}>Todos los procesos <u>INHOUSE</u>, nada se terceriza.</p>
          </div>
        </Container>
      </section>

      {/* CTA Editorial */}
      <section className={styles.ctaSection} data-aos="fade-up">
        <Container>
          <h2 className={styles.ctaTitle}>¿Listo para impulsar tu proyecto editorial?</h2>
          <div className="text-center">
            <a href="/cotizaciones?type=editorial" className={styles.ctaButton}>
              Solicitar Cotización
            </a>
          </div>
        </Container>
      </section>

      <Footer />
    </>
  )
}
