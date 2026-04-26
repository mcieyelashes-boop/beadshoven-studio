import './Hero.css';

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-bg">
        <div className="blob blob1" />
        <div className="blob blob2" />
        <div className="blob blob3" />
      </div>

      <div className="hero-content">
        <span className="hero-tag">✦ Handmade Bead Jewelry</span>

        <h1 className="hero-title">
          Wear Something<br />
          <span className="gradient-text">Beautifully Yours</span>
        </h1>

        <p className="hero-desc">
          Custom handmade bead jewelry crafted with passion. Each piece tells a story —
          your colors, your style, your personality.
        </p>

        <div className="hero-actions">
          <a href="#products" className="btn-primary">Shop Collection</a>
          <a href="#contact" className="btn-outline">Custom Order</a>
        </div>

        <div className="hero-stats">
          <div className="stat">
            <span className="stat-number">500+</span>
            <span className="stat-label">Happy Customers</span>
          </div>
          <div className="stat-divider" />
          <div className="stat">
            <span className="stat-number">1000+</span>
            <span className="stat-label">Pieces Made</span>
          </div>
          <div className="stat-divider" />
          <div className="stat">
            <span className="stat-number">100%</span>
            <span className="stat-label">Handmade</span>
          </div>
        </div>
      </div>

      <div className="hero-visual">
        <div className="bead-display">
          <div className="bead-ring ring1">
            {['💎','✨','🌸','🌙','🌊','🎀'].map((e, i) => (
              <div key={i} className="bead-item" style={{ '--i': i }}>{e}</div>
            ))}
          </div>
          <div className="bead-center">
            <span className="center-emoji">●</span>
            <p>BEADShoven</p>
          </div>
          <div className="bead-ring ring2">
            {['🌿','💜','🌟','🦋','🌺','💛'].map((e, i) => (
              <div key={i} className="bead-item2" style={{ '--i': i }}>{e}</div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
