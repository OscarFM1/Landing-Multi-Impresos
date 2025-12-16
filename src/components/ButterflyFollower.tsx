// src/components/ButterflyFollower.tsx

import React, { useEffect, useRef } from 'react'
import Image from 'next/image'
import styles from '../Styles/ButterflyFollower.module.css'

export default function ButterflyFollower() {
  const ref = useRef<HTMLDivElement>(null)
  const lastX = useRef(0)
  const lastY = useRef(0)

  useEffect(() => {
    // Solo en cliente
    if (typeof window === 'undefined') return

    // Inicializamos en el centro de la ventana
    lastX.current = window.innerWidth / 2
    lastY.current = window.innerHeight / 2

    let rafId: number

    const onMouseMove = (e: MouseEvent) => {
      lastX.current = e.clientX
      lastY.current = e.clientY
    }

    const follow = () => {
      if (ref.current) {
        const offsetX = ref.current.clientWidth / 2
        const offsetY = ref.current.clientHeight / 2
        ref.current.style.transform = `translate3d(${
          lastX.current - offsetX
        }px, ${lastY.current - offsetY}px, 0)`
      }
      rafId = requestAnimationFrame(follow)
    }

    window.addEventListener('mousemove', onMouseMove)
    follow()

    return () => {
      window.removeEventListener('mousemove', onMouseMove)
      cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <div ref={ref} className={styles.butterfly}>
      <Image
        src="/images/butterfly.png"
        alt="Mariposa animada"
        width={64}
        height={64}
        priority
      />
    </div>
  )
}
