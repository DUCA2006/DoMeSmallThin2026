const steps = [
  {
    title: 'Create your page',
    body: 'Sign up, pick a username, and add your bio and social links in minutes.',
  },
  {
    title: 'Share your link',
    body: 'Post your doMeSmallThing link on WhatsApp, Instagram, X, Telegram, or anywhere your fans are.',
  },
  {
    title: 'Get supported',
    body: 'Supporters pay in Naira by bank transfer or debit card. Every payment is verified before it is recorded.',
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="section" aria-labelledby="how-title">
      <div className="container">
        <header className="section__header">
          <span className="pill">How it works</span>
          <h2 id="how-title">Three steps to your first support</h2>
        </header>
        <ol className="steps">
          {steps.map((step, index) => (
            <li key={step.title} className="card step">
              <span className="step__number" aria-hidden="true">{index + 1}</span>
              <h3 className="step__title">{step.title}</h3>
              <p className="step__body">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
