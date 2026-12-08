import { useState } from 'react'
import Logo from '../ui/Logo.jsx'
import Button from '../ui/Button.jsx'

const links = [
  { label: 'How it works', href: '#how-it-works' },
  { label: 'For creators', href: '#for-creators' },
  { label: 'FAQ', href: '#faq' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <header className="site-header">
      <div className="container nav-inner">
        <Logo />

        <nav
          id="site-nav"
          className={`nav-links ${open ? 'open' : ''}`}
          aria-label="Main"
          onClick={close}
        >
          {links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
          <Button to="/register" size="sm">
            Start receiving support
          </Button>
        </nav>

        <button
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="site-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((value) => !value)}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </div>
    </header>
  )
}
