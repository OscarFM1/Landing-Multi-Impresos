// src/pages/denuncias.tsx

import { useEffect, useState } from 'react'
import Head from 'next/head'
import Header from '../components/Header'
import Footer from '../components/Footer'
import styles from '../styles/Denuncias.module.css'
import AOS from 'aos'
import 'aos/dist/aos.css'
import { Form, Button, Row, Col, Container } from 'react-bootstrap'

export default function DenunciasPage() {
  useEffect(() => {
    AOS.init({ once: true, duration: 600 })
  }, [])

  const [validated, setValidated] = useState(false)

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    if (form.checkValidity() === false) {
      e.stopPropagation()
    } else {
      // aquí iría tu lógica de envío
    }
    setValidated(true)
  }

  return (
    <>
      <Head>
        <title>Denuncias | Multi-impresos</title>
      </Head>
      <Header />

      <section className={styles.formSection} data-aos="fade-up">
        <Container className={styles.formContainer}>
          <h2 className="mb-4 text-center">Formulario de Denuncias</h2>
          <Form noValidate validated={validated} onSubmit={handleSubmit}>
            <Row className="mb-3">
              <Form.Group as={Col} md={6} controlId="nombre">
                <Form.Label>Nombre*</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Nombre"
                  required
                />
                <Form.Control.Feedback type="invalid">
                  Por favor ingresa tu nombre.
                </Form.Control.Feedback>
              </Form.Group>

              <Form.Group as={Col} md={6} controlId="areaProceso">
                <Form.Label>Área o proceso al que pertenece</Form.Label>
                <Form.Select required>
                  <option value="">Selecciona...</option>
                  <option>Empleado</option>
                  <option>Proveedor</option>
                  <option>Cliente</option>
                  <option>Otro</option>
                </Form.Select>
                <Form.Control.Feedback type="invalid">
                  Selecciona una opción.
                </Form.Control.Feedback>
              </Form.Group>
            </Row>

            <Row className="mb-3">
              <Form.Group as={Col} md={6} controlId="categoria">
                <Form.Label>Categoría del reporte o denuncia</Form.Label>
                <Form.Select required>
                  <option value="">Selecciona...</option>
                  <option>Incumplimiento a políticas o procedimientos</option>
                  <option>Conflictos de interés</option>
                  <option>Alteración de registros, reportes o documentos</option>
                  <option>Fraude / Corrupción</option>
                  <option>Soborno</option>
                  <option>Uso indebido de información confidencial</option>
                  <option>Incumplimiento de leyes o normas legales</option>
                  <option>Apropiación o abuso de recursos</option>
                  <option>Otros</option>
                </Form.Select>
                <Form.Control.Feedback type="invalid">
                  Selecciona la categoría.
                </Form.Control.Feedback>
              </Form.Group>

              <Form.Group as={Col} md={6} controlId="nombreReportado">
                <Form.Label>Nombre de la persona reportada</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Nombre de la persona reportada"
                />
              </Form.Group>
            </Row>

            <Row className="mb-3">
              <Form.Group as={Col} md={6} controlId="areaReportado">
                <Form.Label>Área del reportado o denunciante</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Área a la cual pertenece"
                />
              </Form.Group>

              <Form.Group as={Col} md={6} controlId="areaAlmacen">
                <Form.Label>Ingrese Área o Almacén</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Ingrese Área o Almacén"
                />
              </Form.Group>
            </Row>

            <Form.Group className="mb-3" controlId="detalleHechos">
              <Form.Label>
                Detalle de los hechos o situación observada ¿Qué? ¿Cómo? ¿Cuándo? ¿Dónde?, Otros hechos*
              </Form.Label>
              <Form.Control
                as="textarea"
                rows={5}
                placeholder="Detalle de los hechos..."
                required
              />
              <Form.Control.Feedback type="invalid">
                Este campo es obligatorio.
              </Form.Control.Feedback>
            </Form.Group>

            <Form.Group className="mb-4" controlId="aceptoPoliticas">
              <Form.Check
                type="checkbox"
                label={<>He leído y acepto las políticas de tratamiento de datos (<a href="/politica-datos.pdf" target="_blank" rel="noopener noreferrer">Aviso de Privacidad</a>)</>}
                required
              />
              <Form.Control.Feedback type="invalid">
                Debes aceptar nuestras políticas.
              </Form.Control.Feedback>
            </Form.Group>

            <div className="text-center">
              <Button variant="primary" type="submit">
                Enviar
              </Button>
            </div>
          </Form>
        </Container>
      </section>

      <Footer />
    </>
  )
}
