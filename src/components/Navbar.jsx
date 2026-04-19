import { Link, useLocation, useNavigate } from "react-router-dom";
import { CalendarIcon, HomeIcon, EventIcon, SettingsIcon, LockIcon } from "./Icons";
import { useAuth } from "../context/useAuth";
import "../styles/Layout.css";

function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { isLoggedIn, user, logout } = useAuth();

  const isActive = (path) => location.pathname === path ? "active" : "";

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          <CalendarIcon size={28} />
          Campus Events
        </Link>

        <ul className="navbar-links">
          <li>
            <Link to="/" className={`navbar-link ${isActive("/")}`}>
              <HomeIcon size={20} />
              Home
            </Link>
          </li>
          <li>
            <Link to="/events" className={`navbar-link ${isActive("/events")}`}>
              <EventIcon size={20} />
              Events
            </Link>
          </li>
          {isLoggedIn && (
            <li>
              <Link to="/dashboard" className={`navbar-link ${isActive("/dashboard")}`}>
                <SettingsIcon size={20} />
                Dashboard
              </Link>
            </li>
          )}
          {!isLoggedIn ? (
            <li>
              <Link to="/login" className={`navbar-link ${isActive("/login")}`}>
                <LockIcon size={20} />
                Login
              </Link>
            </li>
          ) : (
            <li className="navbar-user">
              <span className="user-info">{user?.username}</span>
              <button onClick={handleLogout} className="logout-btn">
                Logout
              </button>
            </li>
          )}
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
