import Logo from '../ui/Logo.jsx'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <Logo />
          <p className="footer-note" style={{ marginTop: '0.5rem' }}>
            Small support. Big difference.
          </p>
        </div>

        <nav className="footer-links" aria-label="Footer">
          <a href="#how-it-works">How it works</a>
          <a href="#faq">FAQ</a>
          <a href="mailto:hello@domesmallthing.com">Contact</a>
        </nav>
      </div>
      <div className="container" style={{ marginTop: '1.5rem' }}>
        <p className="footer-note">© {new Date().getFullYear()} doMeSmallThing. Built in Nigeria.</p>
      </div>
    </footer>
  )
}
