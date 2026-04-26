import { products } from '../data/products';
import './Products.css';

export default function Products() {
  return (
    <section id="products" className="products">
      <div className="products-inner">
        <div className="section-header">
          <span className="section-tag">Our Collection</span>
          <h2 className="section-title">
            Handcrafted with <span className="gradient-text">Love & Beads</span>
          </h2>
          <p className="section-subtitle">
            Each piece is lovingly handmade to order. Browse our collection or request
            a fully custom design in your favorite colors.
          </p>
        </div>

        <div className="products-grid">
          {products.map(p => (
            <div className="product-card" key={p.id}>
              <div className="product-visual" style={{ background: `${p.color}20`, borderColor: `${p.color}40` }}>
                <span className="product-emoji">{p.emoji}</span>
                <div className="product-glow" style={{ background: p.color }} />
              </div>
              <div className="product-info">
                <span className="product-category">{p.category}</span>
                <h3>{p.name}</h3>
                <p>{p.description}</p>
                <div className="product-footer">
                  <span className="product-price">{p.price}</span>
                  <a href="#contact" className="product-btn">Order</a>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="products-cta">
          <p>Want something unique?</p>
          <a href="#contact" className="btn-primary">Request Custom Design</a>
        </div>
      </div>
    </section>
  );
}
