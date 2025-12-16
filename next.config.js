// next.config.js

/**
 * Configuración principal de Next.js para MULTI-IMPRESOS.
 *
 * - Integra análisis de bundle opcional con @next/bundle-analyzer.
 * - Configura una Content Security Policy (CSP) robusta y otros headers de seguridad
 *   para proteger contra XSS, clickjacking y asegurar cumplimiento de mejores prácticas.
 * - Permite dominios necesarios para Google reCAPTCHA y Google Maps.
 * - Configuración diferenciada para desarrollo y producción.
 *
 * ¡NO EDITAR la lógica CSP si no tienes claro el impacto en los iframes, mapas o scripts de terceros!
 */

// Habilita bundle analyzer sólo si la variable ANALYZE está activa
const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true'
});

// Detecta entorno de desarrollo
const isDev = process.env.NODE_ENV === 'development';

// Dominios necesarios para Google reCAPTCHA y Maps
const GOOGLE_DOMAINS = [
  "https://www.google.com",
  "https://www.gstatic.com",
  "https://recaptcha.net",
  "https://maps.google.com"
].join(' ');

// Valor de Content Security Policy, distinto para dev y prod
const cspValue = isDev
  ? "default-src 'self'; " +
    "script-src 'self' 'unsafe-inline' 'unsafe-eval' " + GOOGLE_DOMAINS + "; " +
    "style-src 'self' 'unsafe-inline' " + GOOGLE_DOMAINS + "; " +
    "img-src 'self' data: https: " + GOOGLE_DOMAINS + "; " +
    "frame-src " + GOOGLE_DOMAINS + "; " +
    "connect-src 'self' " + GOOGLE_DOMAINS + ";"
  : "default-src 'self'; " +
    "script-src 'self' 'unsafe-inline' " + GOOGLE_DOMAINS + "; " +
    "style-src 'self' 'unsafe-inline' " + GOOGLE_DOMAINS + "; " +
    "img-src 'self' data: https: " + GOOGLE_DOMAINS + "; " +
    "frame-src " + GOOGLE_DOMAINS + "; " +
    "connect-src 'self' " + GOOGLE_DOMAINS + ";";

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Permite importar SVG como componente React
  webpack(config) {
    config.module.rules.push({
      test: /\.svg$/i,
      issuer: /\.[jt]sx?$/,
      use: ['@svgr/webpack'],
    });
    return config;
  },

  // Headers de seguridad globales
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: "Content-Security-Policy", value: cspValue },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" }
        ],
      },
    ];
  },

  // Aquí puedes agregar otras configuraciones: i18n, images.domains, rewrites, redirects, etc.
};

module.exports = withBundleAnalyzer(nextConfig);
