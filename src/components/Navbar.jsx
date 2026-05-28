import { Link, useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";
import "./Navbar.css";

function Navbar({ darkMode, setDarkMode }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  // Check authentication
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
    setIsOpen(false); // close menu on logout
  };

  // Function to check active route
  const isActive = (path) => {
    return location.pathname === path ? "active-link" : "";
  };

  return (
    <nav className="navbar">
      {/* LOGO */}
      <div className="nav-logo">
        <Link to="/">
          Skill<span>Nest</span>
        </Link>
      </div>

      {/* Hamburger icon (mobile only) */}
      <div className="hamburger" onClick={() => setIsOpen(!isOpen)}>
        <span></span>
        <span></span>
        <span></span>
      </div>

      {/* Desktop nav links */}
      <div className="nav-links">
        <Link to="/" className={`nav-link ${isActive("/")}`}>
          Home
        </Link>
        <Link to="/courses" className={`nav-link ${isActive("/courses")}`}>
          Courses
        </Link>
        <Link to="/about" className={`nav-link ${isActive("/about")}`}>
          About
        </Link>
        <Link to="/contact" className={`nav-link ${isActive("/contact")}`}>
          Contact
        </Link>

        {/* DARK MODE TOGGLE */}
        <button
          className="nav-btn toggle"
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode ? "☀️ Light" : "🌙 Dark"}
        </button>

        {!token ? (
          <>
            <Link to="/login" className="nav-btn login">
              Login
            </Link>
            <Link to="/register" className="nav-btn register">
              Get Started
            </Link>
          </>
        ) : (
          <>
            <Link to="/profile" className="nav-btn profile">
              Profile
            </Link>
            <button onClick={handleLogout} className="nav-btn logout">
              Logout
            </button>
          </>
        )}
      </div>

      {/* Mobile slide-in menu */}
      <div className={`mobile-menu ${isOpen ? "open" : ""}`}>
        <ul>
          <li><Link to="/" onClick={() => setIsOpen(false)}>Home</Link></li>
          <li><Link to="/courses" onClick={() => setIsOpen(false)}>Courses</Link></li>
          <li><Link to="/about" onClick={() => setIsOpen(false)}>About</Link></li>
          <li><Link to="/contact" onClick={() => setIsOpen(false)}>Contact</Link></li>
          <li>
            <button
              className="nav-btn toggle"
              onClick={() => {
                setDarkMode(!darkMode);
                setIsOpen(false);
              }}
            >
              {darkMode ? "☀️ Light" : "🌙 Dark"}
            </button>
          </li>
          {!token ? (
            <>
              <li><Link to="/login" onClick={() => setIsOpen(false)}>Login</Link></li>
              <li><Link to="/register" onClick={() => setIsOpen(false)}>Get Started</Link></li>
            </>
          ) : (
            <>
              <li><Link to="/profile" onClick={() => setIsOpen(false)}>Profile</Link></li>
              <li><button onClick={handleLogout} className="nav-btn logout">Logout</button></li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
