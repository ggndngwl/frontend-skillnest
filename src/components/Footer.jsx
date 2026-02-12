import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <h3 className="footer-logo">
          Skill<span>Nest</span>
        </h3>

        <p className="footer-tagline">
          Build skills. Track progress. Grow your career.
        </p>

        <div className="footer-links">
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
          <Link to="/privacy">Privacy Policy</Link>
          <Link to="/terms">Terms & Conditions</Link>
        </div>

        <span className="footer-copy">
          © {new Date().getFullYear()} SkillNest. All rights reserved.
        </span>
      </div>
    </footer>
  );
}

export default Footer;
