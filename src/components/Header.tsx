// src/components/Header.tsx

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { Navbar, Nav, Container } from 'react-bootstrap'
import { FaBars } from 'react-icons/fa'
import styles from '../styles/Header.module.css'

export default function Header() {
  const router = useRouter()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 100)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { href: '/', label: 'Home' },
    { href: '/editorial', label: 'Editorial' },
    { href: '/gran-formato', label: 'Gran Formato' },
    { href: '/publicomercial', label: 'Publicomercial' },
    { href: '/empaques', label: 'Empaques' },
    { href: '/nosotros', label: 'Nosotros' },
    { href: '/cotizaciones', label: 'Cotizaciones' },
    { href: '/contact', label: 'Contáctanos' },
  ]

  return (
    <Navbar
      expand="lg"
      fixed="top"
      collapseOnSelect
      className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}
    >
      <Container fluid className={styles.headerInner}>
        {/* LOGO - oculto en móviles */}
        <Navbar.Brand as={Link} href="/" className={styles.brand}>
          <div className={`${styles.logoWrapper} hide-on-mobile`}>
            <img
              src="/images/logo.png"
              alt="Multi-Impresos"
              className={styles.logo}
            />
          </div>
        </Navbar.Brand>

        {/* TOGGLE */}
        <Navbar.Toggle aria-controls="navbar-nav" className={styles.toggle}>
          <FaBars size={24} />
        </Navbar.Toggle>

        {/* COLLAPSE */}
        <Navbar.Collapse id="navbar-nav" className={styles.collapse}>
          <Nav className="ms-auto align-items-center flex-column flex-lg-row">
            {links.map(({ href, label }) => {
              const isActive = router.pathname === href
              return (
                <Nav.Link
                  key={href}
                  as={Link}
                  href={href}
                  className={`${styles.navLink} ${
                    isActive ? styles.active : ''
                  }`}
                  aria-current={isActive ? 'page' : undefined}
                >
                  {label}
                </Nav.Link>
              )
            })}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}
