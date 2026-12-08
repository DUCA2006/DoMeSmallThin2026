import { Link } from 'react-router-dom';

export default function FinalCTA() {
  return (
    <section className="section" aria-labelledby="cta-title">
      <div className="container">
        <div className="card cta glass">
          <h2 id="cta-title">Your community is ready to show up for you.</h2>
          <p>Create your free creator page and share your link today.</p>
          <Link to="/signup" className="btn btn--primary btn--lg">
            Get started
          </Link>
        </div>
      </div>
    </section>
  );
}
