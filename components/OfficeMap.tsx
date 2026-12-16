'use client'

import { useState } from 'react'
import { track } from '@/lib/track'

export default function OfficeMap({ src }: { src: string }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <button
        type="button"
        className="contact-map-toggle"
        aria-expanded={isOpen}
        aria-controls="office-map"
        onClick={() => {
          if (!isOpen) track('cta_click', { source: 'contact_map_expand' })
          setIsOpen(!isOpen)
        }}
      >
        {isOpen ? 'Ocultar mapa' : 'Mostrar mapa en esta página'}
      </button>
      <div id="office-map" className="contact-map-embed" hidden={!isOpen}>
        {isOpen && (
          <iframe
            src={src}
            className="map-iframe"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
            title="Mapa del Estudio Jurídico Dra. Andrea Esparza"
          />
        )}
      </div>
    </>
  )
}
