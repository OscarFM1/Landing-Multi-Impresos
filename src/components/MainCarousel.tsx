// src/components/MainCarousel.tsx

import { Carousel, Button } from 'react-bootstrap'
import Image from 'next/image'
import Link from 'next/link'
import heroSlides, { HeroSlide } from '../data/heroSlides'
import styles from '../styles/Home.module.css'

type Props = {
  slides?: HeroSlide[]
  interval?: number
}

export default function MainCarousel({
  slides = heroSlides,
  interval = 4000,
}: Props) {
  return (
    <Carousel indicators controls interval={interval} className="h-100" fade>
      {slides.map((slide, idx) => {
        // Para el primer slide, forzamos salto de línea antes de "Multi-Impresos"
        let title = slide.title
        if (idx === 0) {
          const parts = slide.title.split(' ')
          // ["Bienvenido", "a", "Multi-Impresos"] => "Bienvenido a" + "\n" + "Multi-Impresos"
          title = `${parts.slice(0, 2).join(' ')}\n${parts.slice(2).join(' ')}`
        }

        return (
          <Carousel.Item key={idx} className="h-100">
            <div className={styles.heroSlide} style={{ position: 'relative' }}>
              {/* Imagen responsive con next/image */}
              <div style={{ position: 'relative', width: '100%', height: '70vh' }}>
                <Image
                  src={`/images/${slide.file}`}
                  alt={slide.alt || slide.title}
                  fill
                  sizes="100vw"
                  style={{ objectFit: 'cover' }}
                  priority={!!slide.priority}
                />
              </div>

              {/* Overlay y contenido del slide */}
              <div className={styles.heroOverlay} />
              <div
                className={styles.heroContent}
                data-has-cta={!!slide.ctaLabel}
              >
                <h1 style={{ whiteSpace: 'pre-line' }}>{title}</h1>
                <p>{slide.text}</p>
                {slide.ctaLabel && (
                  <Link href={slide.ctaHref} passHref legacyBehavior>
                    <Button as="a" variant="primary" size="lg">
                      {slide.ctaLabel}
                    </Button>
                  </Link>
                )}
              </div>
            </div>
          </Carousel.Item>
        )
      })}
    </Carousel>
  )
}
