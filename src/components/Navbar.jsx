import { Link, useNavigate, useLocation } from "react-router-dom";
import "./Navbar.css";

function Navbar({ darkMode, setDarkMode }) {
  const navigate = useNavigate();
  const location = useLocation();

  // Check authentication
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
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

      {/* NAV LINKS */}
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
    </nav>
  );
}

export default Navbar;
