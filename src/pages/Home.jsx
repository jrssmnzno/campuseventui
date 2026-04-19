import { Link } from "react-router-dom";
import { EventIcon, SettingsIcon, AlertIcon, SparklesIcon } from "../components/Icons";
import "../styles/Home.css";

function Home() {
  return (
    <div className="home-container">
      <div className="home-content">
        <h1>Campus Event</h1>
        <p>Discover, manage, and participate in amazing campus events</p>

        <div className="home-features">
          <div className="feature-card">
            <div className="feature-icon">
              <EventIcon size={40} />
            </div>
            <h3>Browse Events</h3>
            <p>Explore all upcoming campus events and activities</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">
              <SettingsIcon size={40} />
            </div>
            <h3>Easy Management</h3>
            <p>Manage events with our intuitive admin dashboard</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">
              <AlertIcon size={40} />
            </div>
            <h3>Real-time Updates</h3>
            <p>Get instant notifications for all changes</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">
              <SparklesIcon size={40} />
            </div>
            <h3>Lightning Fast</h3>
            <p>Optimized performance for seamless experience</p>
          </div>
        </div>

        <div className="home-cta">
          <Link to="/events" className="cta-btn cta-btn-primary">
            View All Events →
          </Link>
          <Link to="/dashboard" className="cta-btn cta-btn-secondary">
            Go to Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Home;
