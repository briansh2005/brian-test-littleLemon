import { Link } from 'react-router-dom';

export default function Hero() {
    return (
        <section style={{ backgroundColor: '#495e57', padding: '40px 20px' }}>
            <h1 className="display-title" style={{ color: '#f4ce14' }}>Little Lemon</h1>
            <h2 className="sub-title" style={{ color: '#edefee'}}>Chicago</h2>
            <p className="lead-text" style={{ color: '#edefee'}}>
                We are a family owned Mediterranean restaurant, focused on traditional recipes served with a modern twist.
            </p>

            {/* the Link used to wrap around the button */}
            <Link to="/bookingPage" style={{ textDecoration: 'none' }}>
                <button style={{ backgroundColor: '#f4ce14', padding: '10px 20px', border: 'none', borderRadius: '16px', fontWeight: 'bold', cursor: 'pointer', color: '#333333' }}>
                    Reserve a Table
                </button>
            </Link>
        </section>
    );
}
