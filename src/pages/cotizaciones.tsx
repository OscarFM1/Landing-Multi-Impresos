// src/pages/cotizaciones.tsx

import React, { useState, useRef, useEffect } from "react"
import Head from "next/head"
import dynamic from "next/dynamic"
import { useRouter } from "next/router"
import {
  Container,
  Button,
  Form,
  Row,
  Col,
  Alert,
  Fade,
  Spinner
} from "react-bootstrap"
import Header from "../components/Header"
import Footer from "../components/Footer"
import ServiceSelector from "../components/ServiceSelector"
import styles from "../styles/Cotizaciones.module.css"

// cargamos recaptcha sólo en prod
const ReCAPTCHA = dynamic(
  () => import("react-google-recaptcha"),
  { ssr: false }
) as React.ComponentType<any>

const isProd = process.env.NEXT_PUBLIC_RECAPTCHA_MODE === "prod"
const SITE_KEY_DEV = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY_DEV!
const SITE_KEY_PROD = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY_PROD!

export default function Cotizaciones() {
  const router = useRouter()
  const rawType = Array.isArray(router.query.type) ? router.query.type[0] : router.query.type
  const servicioType = typeof rawType === "string" ? rawType : ""

  const isContact = ["gran-formato","publicomercial","editorial"].includes(servicioType)
  const isGranOrPub = ["gran-formato","publicomercial"].includes(servicioType)
  const isEditorial = servicioType === "editorial"

  const recaptchaRef = useRef<any>(null)
  const formRef = useRef<HTMLFormElement>(null)

  const [form, setForm] = useState<any>({})
  const [status, setStatus] = useState<"idle"|"loading"|"success"|"error">("idle")
  const [message, setMessage] = useState<string>("")
  const [recaptchaValue, setRecaptchaValue] = useState<string|null>(
    isProd ? null : "dev-token"
  )

  useEffect(() => {
    setStatus("idle")
    setMessage("")
    if (!isProd) setRecaptchaValue("dev-token")
    formRef.current?.reset()
    setForm({})
  }, [servicioType])

  const handleChange = (e: React.ChangeEvent<any>) => {
    const { name, value, type, checked } = e.target
    setForm((f: any) => ({
      ...f,
      [name]: type === "checkbox" ? checked : value
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus("loading")
    setMessage("")

    if (isProd && !recaptchaValue) {
      setStatus("error"); setMessage("Por favor completa el reCAPTCHA")
      return
    }

    try {
      const q = servicioType ? `?type=${servicioType}` : ""
      const payload = { ...form, type: servicioType, recaptchaToken: recaptchaValue }
      const res = await fetch(`/api/cotizacion${q}`, {
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body: JSON.stringify(payload)
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.message || `Error ${res.status}`)
      setStatus("success"); setMessage(data.message)
      formRef.current?.reset()
      if (isProd) {
        recaptchaRef.current?.reset()
        setRecaptchaValue(null)
      } else {
        setRecaptchaValue("dev-token")
      }
    } catch (err:any) {
      setStatus("error"); setMessage(err.message)
    }
  }

  return (
    <>
      <Head>
        <title>Cotizaciones | Multi-Impresos</title>
      </Head>
      <Header />

      <Container className={styles.formContainer}>
        {!isContact ? (
          <ServiceSelector
            selected={servicioType}
            onSelect={id => router.push(`/cotizaciones?type=${id}`)}
          />
        ) : (
          <div className={styles.formCard}>
            <Form ref={formRef} onSubmit={handleSubmit}>
              <Button
                variant="secondary"
                className="mb-4"
                onClick={() => router.push("/cotizaciones")}
              >
                Volver
              </Button>

              {/* Información de contacto */}
              <h4>Información de Contacto</h4>
              <Row>
                {(["name","email","phone","company"] as const).map(field => (
                  <Col md={6} key={field} className="mb-3">
                    <Form.Label className="fw-bold">
                      {field.charAt(0).toUpperCase()+field.slice(1)}*
                    </Form.Label>
                    <Form.Control
                      name={field}
                      type={field==="email"?"email":"text"}
                      required
                      onChange={handleChange}
                    />
                  </Col>
                ))}
              </Row>

              {/* Gran Formato / Publicomercial */}
              {isGranOrPub && (
                <>
                  <h4 className="mt-4">
                    Detalles de {servicioType==="gran-formato"?"Gran Formato":"Publicomercial"}
                  </h4>
                  <Row>
                    <Col md={4} className="mb-3">
                      <Form.Label>Tamaño*</Form.Label>
                      <Form.Select name="sizeType" required onChange={handleChange}>
                        <option>Abierto</option>
                        <option>Cerrado</option>
                      </Form.Select>
                    </Col>
                    {servicioType==="publicomercial" && (
                      <Col md={4} className="mb-3">
                        <Form.Label>Medidas*</Form.Label>
                        <Form.Control name="measurements" required onChange={handleChange}/>
                      </Col>
                    )}
                    <Col md={4} className="mb-3">
                      <Form.Label>Material*</Form.Label>
                      <Form.Control name="material" required onChange={handleChange}/>
                    </Col>
                    <Col md={6} className="mb-3">
                      <Form.Label>Acabados*</Form.Label>
                      <Form.Control name="acabados" required onChange={handleChange}/>
                    </Col>
                    <Col md={6} className="mb-3">
                      <Form.Label>Observaciones*</Form.Label>
                      <Form.Control
                        as="textarea"
                        name="observations"
                        rows={2}
                        required
                        onChange={handleChange}
                      />
                    </Col>
                  </Row>
                </>
              )}

              {/* Editorial */}
              {isEditorial && (
                <>
                  <h4 className="mt-4">Detalles de Editorial</h4>
                  <Row>
                    <Col md={6} className="mb-3">
                      <Form.Label>Portada - Tamaño*</Form.Label>
                      <Form.Control name="portadaSize" required onChange={handleChange}/>
                    </Col>
                    <Col md={6} className="mb-3">
                      <Form.Label>Portada - Material*</Form.Label>
                      <Form.Control name="portadaMaterial" required onChange={handleChange}/>
                    </Col>
                    <Col md={6} className="mb-3">
                      <Form.Label>Portada - Acabados*</Form.Label>
                      <Form.Control name="portadaAcabados" required onChange={handleChange}/>
                    </Col>
                    <Col md={6} className="mb-3">
                      <Form.Label>Portada - Observaciones*</Form.Label>
                      <Form.Control
                        as="textarea"
                        name="portadaObservations"
                        rows={2}
                        required
                        onChange={handleChange}
                      />
                    </Col>
                    <Col md={4} className="mb-3">
                      <Form.Label>Contenido - # Páginas*</Form.Label>
                      <Form.Control
                        name="contenidoPages"
                        type="number"
                        min={1}
                        required
                        onChange={handleChange}
                      />
                    </Col>
                    <Col md={4} className="mb-3">
                      <Form.Label>Contenido - Tamaño*</Form.Label>
                      <Form.Control name="contenidoSize" required onChange={handleChange}/>
                    </Col>
                    <Col md={4} className="mb-3">
                      <Form.Label>Contenido - Material*</Form.Label>
                      <Form.Control name="contenidoMaterial" required onChange={handleChange}/>
                    </Col>
                    <Col md={6} className="mb-3">
                      <Form.Label>Contenido - Acabados*</Form.Label>
                      <Form.Control name="contenidoAcabados" required onChange={handleChange}/>
                    </Col>
                    <Col md={6} className="mb-3">
                      <Form.Label>Contenido - Observaciones*</Form.Label>
                      <Form.Control
                        as="textarea"
                        name="contenidoObservations"
                        rows={2}
                        required
                        onChange={handleChange}
                      />
                    </Col>
                  </Row>
                </>
              )}

              {/* Entregas */}
              <h4 className="mt-4">Entregas</h4>
              <Row>
                <Col md={6} className="mb-3">
                  <Form.Label>Lugar de entrega*</Form.Label>
                  <Form.Control name="entregaLugar" required onChange={handleChange}/>
                </Col>
                <Col md={6} className="mb-3">
                  <Form.Label>¿Lleva distribución?*</Form.Label>
                  <Form.Select
                    name="llevaDistribucion"
                    required
                    onChange={e => {
                      const yes = e.target.value==="true"
                      setForm((f:any) => ({
                        ...f,
                        llevaDistribucion: yes,
                        paquetesDistribucion: yes? f.paquetesDistribucion||1 : 0
                      }))
                    }}
                  >
                    <option value="false">No</option>
                    <option value="true">Sí</option>
                  </Form.Select>
                </Col>
                <Fade in={form.llevaDistribucion}>
                  <div style={{ width:"100%" }}>
                    {form.llevaDistribucion && (
                      <Col md={6} className="mb-3">
                        <Form.Label># Paquetes*</Form.Label>
                        <Form.Control
                          name="paquetesDistribucion"
                          type="number"
                          min={1}
                          required
                          onChange={handleChange}
                        />
                      </Col>
                    )}
                  </div>
                </Fade>
              </Row>

              {/* reCAPTCHA */}
              <div className={styles.recaptchaWrapper}>
                {isProd ? (
                  <ReCAPTCHA
                    ref={recaptchaRef}
                    sitekey={SITE_KEY_PROD}
                    onChange={setRecaptchaValue}
                  />
                ) : (
                  <ReCAPTCHA
                    ref={recaptchaRef}
                    sitekey={SITE_KEY_DEV}
                    onChange={setRecaptchaValue}
                  />
                )}
              </div>

              {/* Botón y alertas */}
              <div className="text-center mb-3">
                <Button type="submit" disabled={status==="loading"}>
                  {status==="loading"
                    ? <Spinner animation="border" size="sm"/>
                    : "Enviar Cotización"}
                </Button>
              </div>

              {status==="error" && <Alert variant="danger">{message}</Alert>}
              {status==="success" && <Alert variant="success">{message}</Alert>}
            </Form>
          </div>
        )}
      </Container>

      <Footer/>
    </>
  )
}
