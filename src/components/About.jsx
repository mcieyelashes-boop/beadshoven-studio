import './About.css';

export default function About() {
  return (
    <section id="about" className="about">
      <div className="about-inner">
        <div className="about-visual">
          <div className="about-art">
            <div className="art-circle c1">🧵</div>
            <div className="art-circle c2">🪡</div>
            <div className="art-circle c3">💎</div>
            <div className="art-center">✦</div>
          </div>
        </div>

        <div className="about-content">
          <span className="section-tag">Our Story</span>
          <h2 className="section-title">
            Passion Woven into <span className="gradient-text">Every Bead</span>
          </h2>
          <p>
            BEADShoven.Studio was born from a love of color, craft, and creativity.
            What started as a hobby turned into a mission: to create wearable art
            that makes people feel uniquely themselves.
          </p>
          <p>
            Every bracelet, necklace, and earring is handcrafted one bead at a time —
            no machines, no shortcuts. We source quality materials and take pride in
            the detail of each design.
          </p>
          <p>
            Whether you want something from our collection or a fully custom piece in
            your favorite colors, we're here to make it happen.
          </p>
          <a href="#contact" className="btn-primary" style={{ marginTop: '1.5rem' }}>
            Start a Custom Order
          </a>
        </div>
      </div>
    </section>
  );
}
