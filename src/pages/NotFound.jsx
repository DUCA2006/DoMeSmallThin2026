import Button from '../components/ui/Button.jsx'

export default function NotFound() {
  return (
    <section className="section">
      <div className="container" style={{ textAlign: 'center' }}>
        <span className="eyebrow">Page not found</span>
        <h1 style={{ fontSize: 'clamp(2rem, 6vw, 3rem)', marginBottom: '1rem' }}>
          This page has moved or never existed.
        </h1>
        <p style={{ color: 'var(--ink-600)', marginBottom: '2rem' }}>
          Let's get you back to somewhere useful.
        </p>
        <Button to="/">Back to home</Button>
      </div>
    </section>
  )
}
