// src/pages/contact.tsx

import React, { useState, useRef, useEffect } from "react"
import Head from "next/head"
import dynamic from "next/dynamic"
import {
  Container,
  Row,
  Col,
  Card,
  Form,
  FloatingLabel,
  Button,
  Alert,
  Spinner
} from "react-bootstrap"
import Header from "../components/Header"
import Footer from "../components/Footer"
import styles from "../styles/Contact.module.css"

// Sólo cargamos reCAPTCHA en cliente
const ReCAPTCHA = dynamic(
  () => import("react-google-recaptcha"),
  { ssr: false }
) as React.ComponentType<any>

// Flags de entorno
const isProd = process.env.NEXT_PUBLIC_RECAPTCHA_MODE === "prod"
const SITE_KEY_DEV = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY_DEV!
const SITE_KEY_PROD = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY_PROD!

export default function ContactPage() {
  const recaptchaRef = useRef<any>(null)
  const [form, setForm] = useState({ name: "", email: "", message: "" })
  const [status, setStatus] = useState<"idle"|"sending"|"success"|"error">("idle")
  const [feedback, setFeedback] = useState<string>("")
  const [token, setToken] = useState<string|null>(isProd ? null : "dev-token")

  useEffect(() => {
    if (!isProd) setToken("dev-token")
  }, [])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement|HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setForm(f => ({ ...f, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus("sending"); setFeedback("")

    if (isProd && !token) {
      setStatus("error"); setFeedback("Por favor completa el reCAPTCHA antes de enviar.")
      return
    }

    try {
      const res = await fetch("/api/contacto", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, recaptchaToken: token })
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.message || `Error ${res.status}`)
      setStatus("success"); setFeedback("¡Mensaje enviado correctamente!")
      setForm({ name: "", email: "", message: "" })
      if (isProd) {
        recaptchaRef.current?.reset(); setToken(null)
      } else {
        setToken("dev-token")
      }
    } catch (err:any) {
      setStatus("error"); setFeedback(err.message)
    }
  }

  return (
    <>
      <Head><title>Contáctanos | Multi-Impresos</title></Head>
      <Header/>

      {/* Hero */}
      <section className={styles.heroSection}>
        <div className={styles.heroOverlay}>
          <h1>Contáctanos</h1>
          <p>¿Tienes alguna consulta? ¡Escríbenos y te responderemos pronto!</p>
        </div>
      </section>

      <Container className={styles.contactSection}>
        <div className={styles.contactGrid}>
          {/* Formulario */}
          <div>
            <Card className={styles.formCard}>
              <Card.Body>
                <Form onSubmit={handleSubmit}>
                  <FloatingLabel controlId="floatingName" label="Nombre*" className="mb-3">
                    <Form.Control
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder=" "
                      required
                      className={styles.formControl}
                    />
                  </FloatingLabel>
                  <FloatingLabel controlId="floatingEmail" label="Email*" className="mb-3">
                    <Form.Control
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder=" "
                      required
                      className={styles.formControl}
                    />
                  </FloatingLabel>
                  <FloatingLabel controlId="floatingMessage" label="Mensaje*" className="mb-3">
                    <Form.Control
                      as="textarea"
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      placeholder=" "
                      style={{ height: '120px' }}
                      required
                      className={styles.formControl}
                    />
                  </FloatingLabel>
                  <div className="text-center mb-4">
                    <ReCAPTCHA
                      ref={recaptchaRef}
                      sitekey={isProd ? SITE_KEY_PROD : SITE_KEY_DEV}
                      onChange={setToken}
                    />
                  </div>
                  <div className="d-grid">
                    <Button
                      type="submit"
                      className={styles.submitBtn}
                      disabled={status === "sending"}
                    >
                      {status === "sending"
                        ? <Spinner animation="border" size="sm"/>
                        : "Enviar Mensaje"}
                    </Button>
                  </div>
                  {status === "error" && (
                    <Alert variant="danger" className="mt-3 text-center">
                      {feedback}
                    </Alert>
                  )}
                  {status === "success" && (
                    <Alert variant="success" className="mt-3 text-center">
                      {feedback}
                    </Alert>
                  )}
                </Form>
              </Card.Body>
            </Card>
          </div>

          {/* Otras vías */}
<div>
  <Card className={styles.infoCard}>
    <Card.Body>
      <h4>Otras vías</h4>
      <ul className={styles.infoList}>
        <li>
          <div className={styles.infoIcon}>
            <i className="bi bi-envelope-fill"></i>
          </div>
          <div className={styles.infoText}>
            <a href="mailto:cotizaciones@multiimpresos.com">
              cotizaciones@multiimpresos.com
            </a>
          </div>
        </li>
        <li>
          <div className={styles.infoIcon}>
            <i className="bi bi-telephone-fill"></i>
          </div>
          <div className={styles.infoText}>
            +57 313 4522158
          </div>
        </li>
        <li>
          <div className={styles.infoIcon}>
            <i className="bi bi-whatsapp"></i>
          </div>
          <div className={styles.infoText}>
            <a
              href="https://wa.me/573134522158"
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp +57 313 4522158
            </a>
          </div>
        </li>
      </ul>
    </Card.Body>
  </Card>
</div>

        </div>
      </Container>

      <Footer/>
    </>
  )
}
