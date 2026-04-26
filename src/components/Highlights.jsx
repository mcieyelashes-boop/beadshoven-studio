import { highlights } from '../data/products';
import './Highlights.css';

export default function Highlights() {
  return (
    <section className="highlights">
      <div className="highlights-inner">
        {highlights.map((h, i) => (
          <div className="highlight-card" key={i}>
            <span className="highlight-icon">{h.icon}</span>
            <h4>{h.title}</h4>
            <p>{h.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
