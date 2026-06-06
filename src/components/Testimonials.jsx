import { testimonialsData } from './testimonialsData';
import './Testimonials.css';

export default function Testimonials() {
  return (
    <section className="testimonials-section">
      <h2 className="section-title testimonials-heading">Testimonials</h2>

      <div className="testimonials-grid">
        {testimonialsData.map((item) => (
          <article key={item.id} className="testimonial-card">
            <div className="stars">{item.rating}</div>

            <div className="user-profile">
              <img src={item.avatar} alt={item.name} className="avatar" />
              <h3 className="card-title">{item.name}</h3>
            </div>

            <p className="paragraph-text testimonial-quote">
              "{item.review}"
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}