import { Link } from 'react-router-dom';

export default function HeroSection() {
  return (
    <section className="hero section" aria-labelledby="hero-title">
      <div className="hero__glow" aria-hidden="true" />
      <div className="container hero__inner">
        <span className="pill fade-up">Built for Nigerian creators</span>
        <h1 id="hero-title" className="hero__title fade-up">
          Show love to the creators you follow, <span className="accent">the Naija way.</span>
        </h1>
        <p className="hero__subtitle fade-up">
          doMeSmallThing lets your community support your work with a simple, secure payment
          in Naira. Share your page, receive support, and keep track of every contribution.
        </p>
        <div className="hero__actions fade-up">
          <Link to="/signup" className="btn btn--primary btn--lg">
            Create your creator page
          </Link>
          <a href="#how-it-works" className="btn btn--ghost btn--lg">
            See how it works
          </a>
        </div>
      </div>
    </section>
  );
}
