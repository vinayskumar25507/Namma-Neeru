import { Link } from 'react-router-dom';
import { Droplets, ShieldCheck, Truck, AlertTriangle } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="landing">
      <section className="hero">
        <div className="container hero-content">
          <span className="pill-accent">Bangalore Civic Water Initiative</span>
          <h1>Fair-Priced, Verified Water Tankers for Every Bangalore Ward</h1>
          <p>
            NammaNeeru connects residents in water-stressed areas like Whitefield,
            Bellandur, and Mahadevapura directly with BWSSB-verified tanker
            operators at transparent government-regulated rates.
          </p>
          <div className="hero-actions">
            <Link to="/register" className="btn btn-primary">
              Request a Tanker
            </Link>
            <Link to="/login" className="btn btn-outline">
              Sign In to Portal
            </Link>
          </div>
        </div>
      </section>

      <section className="container section">
        <div className="rate-banner">
          <div>
            <h3>BWSSB Regulated Fair-Price Caps</h3>
            <p>No surge pricing. Report any private tanker charging above these caps.</p>
          </div>
          <div className="rate-chips">
            <div className="rate-chip">
              <span>6,000 Litres</span>
              <strong>₹600</strong>
            </div>
            <div className="rate-chip">
              <span>12,000 Litres</span>
              <strong>₹1,000</strong>
            </div>
          </div>
        </div>

        <div className="grid-3">
          <div className="card">
            <Droplets className="card-icon" size={28} />
            <h3>For Residents</h3>
            <p>
              Book a verified tanker by ward, mark critical shortages, track live
              dispatch status, and flag overcharging tankers.
            </p>
          </div>
          <div className="card">
            <Truck className="card-icon" size={28} />
            <h3>For Tanker Operators</h3>
            <p>
              Get BWSSB-verified, browse pending requests in your operating wards,
              accept jobs, and confirm deliveries in one click.
            </p>
          </div>
          <div className="card">
            <ShieldCheck className="card-icon" size={28} />
            <h3>For BWSSB Admins</h3>
            <p>
              Monitor ward-level water stress in real time, approve tanker
              operators, and resolve citizen price-gouging complaints.
            </p>
          </div>
        </div>

        <div className="notice-box">
          <AlertTriangle size={20} />
          <span>
            Facing ₹2,500+ private tanker rates? Log in as a Resident to file a
            complaint with the tanker registration number.
          </span>
        </div>
      </section>
    </div>
  );
}
