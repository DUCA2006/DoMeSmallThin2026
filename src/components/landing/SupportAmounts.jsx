const amounts = [500, 1000, 2000, 5000];

const formatNaira = (value) =>
  `₦${value.toLocaleString('en-NG')}`;

export default function SupportAmounts() {
  return (
    <section className="section section--tinted" aria-labelledby="amounts-title">
      <div className="container">
        <header className="section__header">
          <span className="pill">Support amounts</span>
          <h2 id="amounts-title">Easy amounts for everyone</h2>
          <p className="section__lead">
            Supporters choose a preset or enter a custom amount. Creators keep full control of
            their page.
          </p>
        </header>
        <div className="amounts">
          {amounts.map((amount) => (
            <div key={amount} className="card glass amount-chip">
              {formatNaira(amount)}
            </div>
          ))}
          <div className="card glass amount-chip amount-chip--custom">Custom amount</div>
        </div>
      </div>
    </section>
  );
}
