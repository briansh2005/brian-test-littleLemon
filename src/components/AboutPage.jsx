import './AboutPage.css';
import MarioA from '../assets/Mario-Adrian-A.jpg';
import Dining from '../assets/restauranfood.jpg'


export default function About() {
  return (
    <section className="about-section">
      <div className="about-container">

        {/* Left Side: Brand Text */}
        <div className="about-text-content">
          <h1 className="display-title">Little Lemon</h1>
          <h2 className="sub-title">Chicago</h2>
          <p className="paragraph-text about-description">
            Little Lemon is a charming neighborhood bistro that serves a modern twist on traditional Mediterranean fare. 
            Founded by brothers Adrian and Mario, our kitchen combines fresh, locally-sourced seasonal ingredients with traditional family recipes passed down across generations.
          </p>
        </div>
        {/* Right Side: Overlapping Images Frame */}
        <div className="about-image-frame">
          <img
            src={Dining}
            alt="Little Lemon chefs Mario and Adrian cooking"
            className="about-img img-back"
          />
          <img
            src={MarioA}
            alt="Little Lemon restaurant dining area atmosphere"
            className="about-img img-front"
          />
        </div>
       </div>
    </section>
  );
}