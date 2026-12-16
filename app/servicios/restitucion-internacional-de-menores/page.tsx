import type { Metadata } from 'next'
import JsonLd from '@/components/JsonLd'
import TrackedLink from '@/components/TrackedLink'

const site = 'https://draandreaesparza.com'
const url = site + '/servicios/restitucion-internacional-de-menores'
const name = 'Restitución internacional de menores en Argentina'
const title = name + ' | Dra. Esparza'
const description = 'Asesoramiento y defensa ante el traslado o la retención ilícita de niños desde y hacia Argentina. Consultas desde el exterior.'
const images = [site + '/assets/images/og-home.jpg']

export const metadata: Metadata = {
  title, description,
  alternates: { canonical: url },
  openGraph: { type: 'website', locale: 'es_AR', title, description, url, images },
  twitter: { card: 'summary_large_image', title, description, images },
}

export default function RestitucionInternacionalPage() {
  return (
    <div className="service-page">
      <JsonLd data={[
        {
          '@context': 'https://schema.org', '@type': 'Service', name, description, url,
          provider: {
            '@type': 'LegalService',
            name: 'Estudio Jurídico Dra. Andrea Esparza',
            url: site,
            address: {
              '@type': 'PostalAddress',
              streetAddress: 'Uruguay 651, Piso 14, Of. I',
              addressLocality: 'Ciudad Autónoma de Buenos Aires',
              postalCode: 'C1015ABM',
              addressCountry: 'AR',
            },
          },
          areaServed: 'Argentina',
        },
        {
          '@context': 'https://schema.org', '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Inicio', item: site },
            { '@type': 'ListItem', position: 2, name: 'Servicios', item: site + '/#specialties' },
            { '@type': 'ListItem', position: 3, name, item: url },
          ],
        },
      ]} />
      <nav className="service-nav">
        <div className="nav-container">
          <TrackedLink href="/" className="back-link" trackEvent="cta_click" trackSource="restitucion_inicio">← Volver a inicio</TrackedLink>
          <TrackedLink href="/#specialties" className="services-link" trackEvent="cta_click" trackSource="restitucion_servicios">Ver todos los servicios</TrackedLink>
        </div>
      </nav>
      <main className="service-container">
        <header className="service-header">
          <h1>{name}</h1>
          <p className="service-intro">¿Tu hijo fue trasladado a otro país sin tu consentimiento? ¿Viajó al extranjero y no regresó?</p>
        </header>
        <div className="service-content">
          <p>Cuando un conflicto familiar atraviesa las fronteras de un país, conocer los mecanismos jurídicos internacionales y actuar oportunamente resulta fundamental.</p>
          <p>La restitución internacional de menores es un procedimiento destinado a procurar el retorno de niños, niñas y adolescentes que han sido trasladados o retenidos ilícitamente fuera del Estado de su residencia habitual.</p>
          <h2>Asesoramiento y representación jurídica en:</h2>
          <ul>
            <li>Restitución internacional de menores desde y hacia Argentina.</li>
            <li>Sustracción internacional parental.</li>
            <li>Retención ilícita de niños en el extranjero.</li>
            <li>Defensa frente a solicitudes de restitución internacional.</li>
            <li>Convenio de La Haya de 1980.</li>
            <li>Convención Interamericana sobre Restitución Internacional de Menores.</li>
            <li>Prevención de traslados internacionales ilícitos.</li>
            <li>Régimen de comunicación y contacto transfronterizo.</li>
            <li>Autorizaciones de viaje y cambios de residencia internacional.</li>
          </ul>
          <h2>Guías para familias con vínculos en distintos países</h2>
          <ul>
            <li><TrackedLink href="/articulos/volver-al-pais-de-origen-con-hijos-traslado-internacional" trackEvent="cta_click" trackSource="restitucion_guia_traslado">Volver al país de origen con hijos</TrackedLink></li>
            <li><TrackedLink href="/articulos/cambio-residencia-hijos-autorizacion-judicial" trackEvent="cta_click" trackSource="restitucion_guia_residencia">Cambiar la residencia de los hijos y solicitar autorización judicial</TrackedLink></li>
            <li><TrackedLink href="/articulos/hijos-viven-en-otro-pais-mantener-vinculo" trackEvent="cta_click" trackSource="restitucion_guia_vinculo">Mantener el vínculo con hijos que viven en otro país</TrackedLink></li>
          </ul>
          <h2>Dra. María Andrea Esparza</h2>
          <p>Abogada egresada de la Universidad de Buenos Aires en 1996.</p>
          <p>Docente universitaria de Derecho Internacional Privado y Derecho Internacional de Niños, Niñas y Adolescentes.</p>
          <p>Miembro de ASIME – Asociación de Profesionales contra la Sustracción Internacional de Menores, España.</p>
          <p>Autora de publicaciones jurídicas y disertante en materia de protección internacional de la niñez.</p>
        </div>
        <div className="service-cta">
          <p>Asesoramiento jurídico en Argentina y consultas desde el exterior.</p>
          <TrackedLink href="/#contact" className="cta-button" trackEvent="cta_click" trackSource="restitucion_consulta">Solicitar consulta</TrackedLink>
        </div>
      </main>
    </div>
  )
}
