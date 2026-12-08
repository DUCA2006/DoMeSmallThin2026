import { Link } from 'react-router-dom'

export default function Logo() {
  return (
    <Link to="/" className="logo" aria-label="doMeSmallThing home">
      <span className="logo-mark" aria-hidden="true">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 21s-7-4.35-9.5-8.5C.8 9.3 2.5 5 6.5 5c2.1 0 3.5 1.2 4.5 2.6C12 6.2 13.4 5 15.5 5c4 0 5.7 4.3 4 7.5C19 16.65 12 21 12 21z" />
        </svg>
      </span>
      <span>
        doMe<span className="logo-accent">Small</span>Thing
      </span>
    </Link>
  )
}
