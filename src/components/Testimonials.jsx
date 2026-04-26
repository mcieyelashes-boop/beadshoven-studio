import { testimonials } from '../data/products';
import './Testimonials.css';

export default function Testimonials() {
  return (
    <section id="testimonials" className="testimonials">
      <div className="testimonials-inner">
        <div className="section-header">
          <span className="section-tag">Happy Customers</span>
          <h2 className="section-title">
            Loved by <span className="gradient-text">Jewelry Lovers</span>
          </h2>
        </div>

        <div className="testimonials-grid">
          {testimonials.map((t, i) => (
            <div className="testimonial-card" key={i}>
              <div className="stars">{'★'.repeat(t.rating)}</div>
              <p className="testimonial-text">"{t.text}"</p>
              <div className="testimonial-author">
                <div className="author-avatar">{t.name[0]}</div>
                <span>{t.name}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
