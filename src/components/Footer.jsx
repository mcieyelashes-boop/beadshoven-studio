import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <span className="footer-logo">
            <span style={{ color: '#f472b6' }}>●</span> BEADShoven<span style={{ color: '#a855f7' }}>.Studio</span>
          </span>
          <p>Handmade bead jewelry crafted with love. Custom orders always welcome.</p>
        </div>

        <div className="footer-links">
          <h4>Quick Links</h4>
          <ul>
            {['Home','Products','About','Testimonials','Contact'].map(l => (
              <li key={l}><a href={`#${l.toLowerCase()}`}>{l}</a></li>
            ))}
          </ul>
        </div>

        <div className="footer-social">
          <h4>Follow Us</h4>
          <div className="social-links">
            <a href="https://instagram.com/beadshoven.studio" target="_blank" rel="noopener noreferrer">
              📸 Instagram
            </a>
            <a href="https://wa.me/628xxxxxxxxxx" target="_blank" rel="noopener noreferrer">
              💬 WhatsApp
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} BEADShoven.Studio — All rights reserved.</p>
      </div>
    </footer>
  );
}
