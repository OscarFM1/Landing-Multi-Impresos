// src/pages/index.tsx
import React from 'react'
import Head from 'next/head'
import {
  Container,
  Row,
  Col,
  Button,
  Carousel,
  Card,
} from 'react-bootstrap'
import {
  FaUsers,
  FaProjectDiagram,
  FaRegClock,
  FaChevronLeft,
  FaChevronRight,
} from 'react-icons/fa'
import CountUp from 'react-countup'
import Header from '../components/Header'
import Footer from '../components/Footer'
import ServiceCard from '../components/ServiceCard'
import services from '../data/services.json'
import styles from '../styles/Home.module.css'

// ⬇️ Nuevo: usamos el componente unificado
import MainCarousel from '../components/MainCarousel'

type Logo = { file: string; alt: string }

/** Divide un array en subarrays de tamaño fijo */
function chunkArray<T>(arr: T[], size: number): T[][] {
  const chunks: T[][] = []
  for (let i = 0; i < arr.length; i += size) {
    chunks.push(arr.slice(i, i + size))
  }
  return chunks
}

export default function Home() {
  const clientLogos: Logo[] = [
    { file: 'Cliente_01.jpg', alt: 'Logo Cliente 1' },
    { file: 'Cliente_02.jpg', alt: 'Logo Cliente 2' },
    { file: 'Cliente_03.jpg', alt: 'Logo Cliente 3' },
    { file: 'Cliente_04.jpg', alt: 'Logo Cliente 4' },
    { file: 'Cliente_05.jpg', alt: 'Logo Cliente 5' },
    { file: 'Cliente_06.png', alt: 'Logo Cliente 6' },
    { file: 'Cliente_07.jpg', alt: 'Logo Cliente 7' },
    { file: 'Cliente_08.PNG', alt: 'Logo Cliente 8' },
    { file: 'Cliente_09.jpg', alt: 'Logo Cliente 9' },
    { file: 'Cliente_10.jpg', alt: 'Logo Cliente 10' },
    { file: 'Cliente_11.jpg', alt: 'Logo Cliente 11' },
    { file: 'Cliente_12.jpg', alt: 'Logo Cliente 12' },
    { file: 'Cliente_13.jpg', alt: 'Logo Cliente 13' },
    { file: 'Cliente_14.png', alt: 'Logo Cliente 14' },
    { file: 'Cliente_15.jpg', alt: 'Logo Cliente 15' },
    { file: 'Cliente_16.avif', alt: 'Logo Cliente 16' },
    { file: 'Cliente_17.jpg', alt: 'Logo Cliente 17' },
    { file: 'Cliente_18.webp', alt: 'Logo Cliente 18' },
    { file: 'Cliente_19.png', alt: 'Logo Cliente 19' },
    { file: 'Cliente_20.png', alt: 'Logo Cliente 20' },
    { file: 'Cliente_21.png', alt: 'Logo Cliente 21' },
    { file: 'Cliente_22.png', alt: 'Logo Cliente 22' },
  ]
  const logoChunks = chunkArray(clientLogos, 6)

  return (
    <>
      <Head>
        <title>Multi-Impresos | Inicio</title>
        <meta
          name="description"
          content="Impresión de alta calidad en Gran Formato, Publicomercial y Editorial"
        />
      </Head>

      <Header />

      {/* ✅ Hero Carousel unificado */}
      <section className={styles.heroCarouselSection}>
        <MainCarousel />
      </section>

      {/* Servicios */}
      <section id="services" className="py-5">
        <Container>
          <h2 className="text-center mb-4">Nuestros Servicios</h2>
          <Row xs={1} sm={2} md={2} lg={2} className="gx-5 gy-5">
            {services.map((svc, idx) => (
              <Col
                key={svc.id}
                data-aos={idx % 2 === 0 ? 'flip-up' : 'flip-down'}
                data-aos-duration="800"
                data-aos-delay={`${idx * 100}`}
                data-aos-once="true"
              >
                <ServiceCard service={svc} />
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Estadísticas con fondo */}
      <section
        id="stats"
        className={styles.statsSection}
        style={{
          backgroundImage: "url('/images/bg-stats.jpg')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          position: 'relative',
          color: '#fff',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'rgba(0, 0, 0, 0.55)',
            zIndex: 0,
          }}
        />
        <Container style={{ position: 'relative', zIndex: 1 }}>
          <h2 className="text-center mb-5">Nuestras Cifras</h2>
          <Row className="gy-4">
            <Col md={4}>
              <Card className={styles.statCard}>
                <Card.Body className="text-center">
                  <div className={styles.iconWrapper}>
                    <FaUsers size={36} />
                  </div>
                  <h3>
                    <CountUp
                      end={500}
                      duration={2}
                      prefix="+"
                      separator=","
                      enableScrollSpy
                      scrollSpyOnce
                    />
                  </h3>
                  <p>Clientes satisfechos</p>
                </Card.Body>
              </Card>
            </Col>
            <Col md={4}>
              <Card className={styles.statCard}>
                <Card.Body className="text-center">
                  <div className={styles.iconWrapper}>
                    <FaProjectDiagram size={36} />
                  </div>
                  <h3>
                    <CountUp
                      end={1200}
                      duration={2}
                      prefix="+"
                      separator=","
                      enableScrollSpy
                      scrollSpyOnce
                    />
                  </h3>
                  <p>Proyectos entregados</p>
                </Card.Body>
              </Card>
            </Col>
            <Col md={4}>
              <Card className={styles.statCard}>
                <Card.Body className="text-center">
                  <div className={styles.iconWrapper}>
                    <FaRegClock size={36} />
                  </div>
                  <h3>
                    <CountUp
                      end={30}
                      duration={2}
                      prefix="+"
                      enableScrollSpy
                      scrollSpyOnce
                    />
                  </h3>
                  <p>Años de experiencia</p>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Logos de Clientes */}
      <section className={styles.clientSection}>
        <Container className={styles.clientContainer}>
          <h2 className="text-center mb-4">Algunos de nuestros clientes</h2>
          <Carousel
            prevIcon={<FaChevronLeft className={styles.carouselIcon} />}
            nextIcon={<FaChevronRight className={styles.carouselIcon} />}
            indicators
            controls
            interval={3000}
          >
            {logoChunks.map((chunk, idx) => (
              <Carousel.Item key={idx}>
                <Row className="justify-content-center gx-4 gy-3">
                  {chunk.map(({ file, alt }) => (
                    <Col
                      key={file}
                      xs={4}
                      sm={3}
                      md={2}
                      className="d-flex justify-content-center"
                    >
                      <img
                        src={`/images/${file}`}
                        alt={alt}
                        className={styles.logoImg}
                      />
                    </Col>
                  ))}
                </Row>
              </Carousel.Item>
            ))}
          </Carousel>
        </Container>
      </section>

      <Footer />
    </>
  )
}
