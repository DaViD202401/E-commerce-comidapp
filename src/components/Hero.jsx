import './Hero.css';

export default function Hero({ onShopNow }) {
  return (
    <section className="hero" id="home">
      <div className="hero-bg-shapes">
        <div className="shape s1" />
        <div className="shape s2" />
        <div className="shape s3" />
      </div>

      <div className="hero-content">
        <div className="hero-tag">🎉 ¡Bienvenido a la fiesta del sabor!</div>
        <h1 className="hero-title">
          Los snacks más
          <span className="hero-highlight"> locos </span>
          de Colombia
        </h1>
        <p className="hero-sub">
          Papas, gomitas, chocolates y más — entregados con alegría directo a tu puerta. 🚀
        </p>
        <div className="hero-actions">
          <button className="hero-cta" onClick={onShopNow}>
            🛍️ ¡Ver snacks!
          </button>
          <div className="hero-stats">
            <div className="stat">
              <strong>8+</strong>
              <span>snacks</span>
            </div>
            <div className="stat-divider" />
            <div className="stat">
              <strong>100%</strong>
              <span>deliciosos</span>
            </div>
            <div className="stat-divider" />
            <div className="stat">
              <strong>∞</strong>
              <span>felicidad</span>
            </div>
          </div>
        </div>
      </div>

      <div className="hero-visual">
        <div className="emoji-cloud">
          {['🍕','🍫','🍬','🥔','🍿','🍪','🥜','🫐'].map((em, i) => (
            <span key={i} className={`float-emoji fe-${i}`}>{em}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
