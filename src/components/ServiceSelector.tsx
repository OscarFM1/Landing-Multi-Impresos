// src/components/ServiceSelector.tsx
import React from 'react'
import { Card, Row, Col } from 'react-bootstrap'
import styles from '../styles/Cotizaciones.module.css'

interface ServiceOption {
  id: string
  label: string
  img: string
}

const serviceOptions: ServiceOption[] = [
  { id: 'gran-formato',       label: 'Gran Formato',       img: '/images/header_gran_formato.jpg' },
  { id: 'publicomercial',     label: 'Publicomercial',     img: '/images/header_publicomercial.png' },
  { id: 'editorial',          label: 'Editorial',          img: '/images/header_editorial.png' },
]

type Props = {
  selected: string
  onSelect: (id: string) => void
}

const ServiceSelector: React.FC<Props> = ({ selected, onSelect }) => (
  <>
    <h3 className="text-center mb-4">¿Para qué tipo de servicio quieres cotizar?</h3>
    <Row>
      {serviceOptions.map(opt => (
        <Col key={opt.id} xs={12} md={4} className="mb-3">
          <Card
            className={`${styles.serviceCard} ${selected === opt.id ? styles.selected : ''}`}
            onClick={() => onSelect(opt.id)}
          >
            <Card.Img
              variant="top"
              src={opt.img}
              alt={opt.label}
              style={{ objectFit: 'contain', padding: '1rem', height: '150px' }}
            />
            <Card.Body className="text-center">
              <Card.Title>{opt.label}</Card.Title>
            </Card.Body>
          </Card>
        </Col>
      ))}
    </Row>
  </>
)

export default ServiceSelector
