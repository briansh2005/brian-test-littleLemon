import { specialsData } from './SpecialsData';
import './Highlights.css';

export default function Highlights() {
  return (
    <section className="specials-section">
      <div className="specials-header">
        <h2 className="section-title">This Weeks Specials</h2>
        <button className="online-menu-btn">Online Menu</button>
      </div>
      <div className="specials-grid">
        {specialsData.map((dish) => (
          <article key={dish.id} className="special-card">
            <div className="card-image-wrapper">
              <img src={dish.image} alt={dish.title} />
            </div>
            <div className="card-content">
              <div className="card-header">
                <h3 className="card-title">{dish.title}</h3>
                <span className="highlight-text">{dish.price}</span>
              </div>
              <p className="paragraph-text card-description">
                {dish.description}
              </p>
              <button className="order-delivery-btn">Order a delivery</button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}