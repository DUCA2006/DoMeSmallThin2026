const features = [
  {
    title: 'Secure payments',
    body: 'Bank transfers and debit cards are processed through verified server-side checks. Your keys never touch the browser.',
  },
  {
    title: 'Support history',
    body: 'See every contribution on your dashboard, with clear status for each transaction.',
  },
  {
    title: 'Share anywhere',
    body: 'One-tap sharing to WhatsApp, Facebook, X, and Telegram, built for how Nigerians actually share.',
  },
  {
    title: 'Your public page',
    body: 'A clean creator profile with your bio, links, and a support wall that you control.',
  },
];

export default function FeatureGrid() {
  return (
    <section className="section" aria-labelledby="features-title">
      <div className="container">
        <header className="section__header">
          <span className="pill">Features</span>
          <h2 id="features-title">Everything you need to get started</h2>
        </header>
        <div className="feature-grid">
          {features.map((feature) => (
            <article key={feature.title} className="card feature">
              <h3 className="feature__title">{feature.title}</h3>
              <p className="feature__body">{feature.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
