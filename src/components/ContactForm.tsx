// src/components/ContactForm.tsx

import React, { useState } from 'react'
import { Form, Button, Alert, Spinner } from 'react-bootstrap'
import ReCAPTCHA from 'react-google-recaptcha'

interface FormState {
  nombre: string
  email: string
  telefono: string
  mensaje: string
}

export default function ContactForm() {
  const [form, setForm] = useState<FormState>({
    nombre: '',
    email: '',
    telefono: '',
    mensaje: '',
  })
  const [recaptchaToken, setRecaptchaToken] = useState<string | null>(null)
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const siteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY!

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
  }

  const handleRecaptcha = (token: string | null) => {
    setRecaptchaToken(token)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!recaptchaToken) {
      alert('Por favor completa el captcha antes de enviar.')
      return
    }
    setStatus('sending')

    try {
      const res = await fetch('/api/contacto', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          recaptcha: recaptchaToken,
        }),
      })
      const data = await res.json()
      if (res.ok && data.success) {
        setStatus('sent')
        setForm({ nombre: '', email: '', telefono: '', mensaje: '' })
        setRecaptchaToken(null)
      } else {
        console.error(data)
        setStatus('error')
      }
    } catch (err) {
      console.error(err)
      setStatus('error')
    }
  }

  return (
    <>
      {status === 'sent' && <Alert variant="success">¡Mensaje enviado correctamente!</Alert>}
      {status === 'error' && <Alert variant="danger">Error al enviar, intenta de nuevo.</Alert>}

      <Form onSubmit={handleSubmit}>
        <Form.Group controlId="nombre" className="mb-3">
          <Form.Label>Nombre</Form.Label>
          <Form.Control
            type="text"
            name="nombre"
            value={form.nombre}
            onChange={handleChange}
            required
          />
        </Form.Group>

        <Form.Group controlId="email" className="mb-3">
          <Form.Label>Correo</Form.Label>
          <Form.Control
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            required
          />
        </Form.Group>

        <Form.Group controlId="telefono" className="mb-3">
          <Form.Label>Teléfono</Form.Label>
          <Form.Control
            type="tel"
            name="telefono"
            value={form.telefono}
            onChange={handleChange}
          />
        </Form.Group>

        <Form.Group controlId="mensaje" className="mb-3">
          <Form.Label>Mensaje</Form.Label>
          <Form.Control
            as="textarea"
            rows={4}
            name="mensaje"
            value={form.mensaje}
            onChange={handleChange}
            required
          />
        </Form.Group>

        <div className="d-flex justify-content-center mb-3">
          <ReCAPTCHA sitekey={siteKey} onChange={handleRecaptcha} />
        </div>

        <div className="text-center">
          <Button variant="primary" type="submit" disabled={status === 'sending'}>
            {status === 'sending' ? (
              <>
                <Spinner animation="border" size="sm" /> Enviando…
              </>
            ) : (
              'Enviar mensaje'
            )}
          </Button>
        </div>
      </Form>
    </>
  )
}
