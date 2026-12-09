import { Link } from 'react-router-dom';

export default function Logo({ variant = 'full', className = '', linkTo = '/' }) {
  const src = variant === 'mark' ? '/logo-mark.png' : '/logo-full.png';
  const alt = 'doMeSmallThing';

  return (
    <Link to={linkTo} className={`logo logo--${variant} ${className}`.trim()} aria-label="doMeSmallThing home">
      <img src={src} alt={alt} height={variant === 'mark' ? 32 : 36} />
    </Link>
  );
}
