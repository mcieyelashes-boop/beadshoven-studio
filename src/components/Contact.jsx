import './Contact.css';

export default function Contact() {
  const waMessage = encodeURIComponent("Halo BEADShoven.Studio! Saya ingin memesan / tanya-tanya tentang perhiasan custom 💕");

  return (
    <section id="contact" className="contact">
      <div className="contact-inner">
        <div className="section-header">
          <span className="section-tag">Get In Touch</span>
          <h2 className="section-title">
            Ready to Order Your <span className="gradient-text">Dream Piece?</span>
          </h2>
          <p className="section-subtitle">
            Chat with us on WhatsApp or DM us on Instagram. Custom orders welcome!
          </p>
        </div>

        <div className="contact-cards">
          <a
            href={`https://wa.me/628xxxxxxxxxx?text=${waMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-card wa"
          >
            <div className="contact-icon">💬</div>
            <h3>WhatsApp</h3>
            <p>Chat with us directly for orders, questions, and custom designs.</p>
            <span className="contact-btn wa-btn">Chat on WhatsApp</span>
          </a>

          <a
            href="https://instagram.com/beadshoven.studio"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-card ig"
          >
            <div className="contact-icon">📸</div>
            <h3>Instagram</h3>
            <p>Follow us for new designs, behind-the-scenes, and customer photos.</p>
            <span className="contact-btn ig-btn">@beadshoven.studio</span>
          </a>

          <div className="contact-card info">
            <div className="contact-icon">📦</div>
            <h3>Order Info</h3>
            <ul>
              <li>✓ Ships within 3–5 business days</li>
              <li>✓ Custom orders: 5–7 days</li>
              <li>✓ Free shipping above Rp 200.000</li>
              <li>✓ COD available (Jabodetabek)</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
