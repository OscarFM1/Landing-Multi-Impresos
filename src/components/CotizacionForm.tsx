// src/components/CotizacionForm.tsx

import { useState, useRef, useEffect } from 'react'
import dynamic from 'next/dynamic'
import {
  Form,
  Button,
  Alert,
  Spinner,
  Row,
  Col,
} from 'react-bootstrap'
import type { ComponentType } from 'react'

const ReCAPTCHA = dynamic(
  () => import('react-google-recaptcha'),
  { ssr: false }
) as ComponentType<any>

interface Props {
  servicioType: string
}

interface FormState {
  name: string
  email: string
  phone: string
  company: string
}

export default function CotizacionForm({ servicioType }: Props) {
  // Usamos únicamente la var NEXT_PUBLIC_RECAPTCHA_SITE_KEY
  const siteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY!
  const recaptchaRef = useRef<any>(null)

  // DEBUG: confirmar en cliente que la var está disponible
  useEffect(() => {
    console.log('🚀 DEBUG useEffect siteKey:', siteKey)
    console.log('🚀 DEBUG raw env var:', process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY)
  }, [siteKey])

  const [token, setToken] = useState<string | null>(null)
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    phone: '',
    company: '',
  })
  const [status, setStatus] = useState<'idle'|'sending'|'sent'|'error'>('idle')
  const [errorMsg, setErrorMsg] = useState<string | null>(null)

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement|HTMLTextAreaElement|HTMLSelectElement>
  ) => {
    const { name, value } = e.target
    setForm(f => ({ ...f, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrorMsg(null)

    // Validamos que exista un token
    if (!token) {
      setErrorMsg('Por favor completa el reCAPTCHA.')
      setStatus('error')
      return
    }

    setStatus('sending')
    try {
      const res = await fetch('/api/cotizacion', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          type: servicioType,
          recaptchaToken: token
        }),
      })
      const data = await res.json()
      console.log('[DEBUG] res.ok=', res.ok, 'data=', data)

      if (res.ok) {
        setStatus('sent')
        setForm({ name: '', email: '', phone: '', company: '' })
        recaptchaRef.current?.reset()
        setToken(null)
      } else {
        setErrorMsg(data.message || 'Error desconocido del servidor.')
        setStatus('error')
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'Error de red.')
      setStatus('error')
    }
  }

  return (
    <>
      {status === 'sent'  && <Alert variant='success'>¡Cotización enviada!</Alert>}
      {status === 'error' && <Alert variant='danger'>{errorMsg}</Alert>}

      <Form onSubmit={handleSubmit}>
        <Row>
          {(['name','email','phone','company'] as const).map(field => (
            <Col md={6} key={field} className='mb-3'>
              <Form.Label>
                {field.charAt(0).toUpperCase() + field.slice(1)}
              </Form.Label>
              <Form.Control
                name={field}
                type={field === 'email' ? 'email' : 'text'}
                value={(form as any)[field]}
                onChange={handleChange}
                required
              />
            </Col>
          ))}
        </Row>

        {/* Siempre mostramos el widget, así siteKey nunca es undefined */}
        <div className='my-3 text-center'>
          <ReCAPTCHA
            ref={recaptchaRef}
            sitekey={siteKey}
            onChange={(t: string | null) => setToken(t)}
          />
        </div>

        <div className='text-center'>
          <Button type='submit' disabled={status === 'sending'}>
            {status === 'sending'
              ? <Spinner animation='border' size='sm' />
              : 'Enviar Cotización'}
          </Button>
        </div>
      </Form>
    </>
  )
}
