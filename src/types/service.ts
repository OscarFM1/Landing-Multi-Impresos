// src/types/service.ts
export type Service = {
  /** identificador único, usado como ancla en el enlace */
  id: string
  /** título del servicio */
  title: string
  /** descripción breve */
  description: string
  /** ruta al icono (p. ej. "/images/icons/print.svg") */
  icon: string
}
