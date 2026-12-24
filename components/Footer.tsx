import TrackedLink from '@/components/TrackedLink'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <span>© {new Date().getFullYear()} Dra. Andrea Esparza</span>
        <TrackedLink href="/#contact" trackEvent="cta_click" trackSource="footer">
          Contacto
        </TrackedLink>
        <TrackedLink
          href="https://elazarpimentel.com"
          trackEvent="cta_click"
          trackSource="footer_signature"
          target="_blank"
          rel="noopener noreferrer"
          className="site-signature"
        >
          Diseño y desarrollo: ElazarPimentel.com
        </TrackedLink>
      </div>
    </footer>
  )
}
