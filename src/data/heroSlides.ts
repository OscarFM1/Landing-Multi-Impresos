// src/data/heroSlides.ts

export type HeroSlide = {
  file: string
  title: string
  text: string
  ctaHref: string
  ctaLabel?: string      // ahora opcional
  alt?: string
  priority?: boolean
}

const heroSlides: HeroSlide[] = [
  // 1) Slide fijo de bienvenida (sin botón CTA)
  {
    file: 'img_00_carousel.jpg',
    title: 'Bienvenido a Multi-Impresos',
    text: 'Siempre habrá una primera impresión...',
    ctaHref: '/',
    alt: 'Imagen de bienvenida',
    priority: true,
  },

  // 2) Resto de tus slides dinámicos
  {
    file: 'img01_carousel.jpg',
    title: 'Editorial profesional',
    text: 'Libros, revistas y manuales con acabados de alta calidad.',
    ctaHref: '/editorial',
    ctaLabel: 'Explorar Editorial',
    alt: 'Impresión editorial profesional',
    priority: true,
  },
  {
    file: 'img02_carousel.jpg',
    title: 'Publicomercial a tu medida',
    text: 'Volantes, catálogos y material POP para impulsar tu marca.',
    ctaHref: '/publicomercial',
    ctaLabel: 'Ver Publicomercial',
    alt: 'Piezas publicitarias y material POP',
  },
  {
    file: 'img03_carousel.jpg',
    title: 'Gran Formato que impacta',
    text: 'Lonas, pendones y gráfica para espacios interiores y exteriores.',
    ctaHref: '/gran-formato',
    ctaLabel: 'Ver Gran Formato',
    alt: 'Muestra de impresión gran formato',
  },
  {
    file: 'img04_carousel.jpg',
    title: 'Impresión responsable',
    text: 'Optimización de materiales y procesos para mejores resultados.',
    ctaHref: '/contact',
    ctaLabel: 'Hablemos',
    alt: 'Equipo y procesos de impresión',
  },
  {
    file: 'img_bolsas.jpg',
    title: 'Empaques que enamoran',
    text: 'Bolsas y cajas personalizadas que elevan tu producto.',
    ctaHref: '/empaques',
    ctaLabel: 'Ver Empaques',
    alt: 'Bolsas y empaques personalizados',
  },
]

export default heroSlides
