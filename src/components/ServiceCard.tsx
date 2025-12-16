// src/components/ServiceCard.tsx

import React from 'react'
import Image from 'next/image'
import { Card, Button } from 'react-bootstrap'
import styles from '../styles/ServiceCard.module.css'
import { Service } from '../types/service'

interface Props {
  service: Service
}

const ServiceCard: React.FC<Props> = ({ service }) => (
  <Card className={`h-100 d-flex flex-column ${styles.card}`}>
    {/* Header: ícono y título */}
    <div className={styles.header}>
      <div className={styles.iconWrapper}>
        <Image
          src={service.icon}
          alt={service.title}
          width={48}
          height={48}
        />
      </div>
      <h5 className="mb-0">{service.title}</h5>
    </div>

    {/* Cuerpo: descripción con altura controlada */}
    <Card.Body className="flex-grow-1 d-flex align-items-start">
      <Card.Text className={styles.description}>
        {service.description}
      </Card.Text>
    </Card.Body>

    {/* Footer: botón de acción */}
    <div className={styles.footer}>
      <Button
        variant="primary"
        href={`/cotizaciones?type=${service.id}`}
        className="w-100"
      >
        Cotizar
      </Button>
    </div>
  </Card>
)

export default ServiceCard
