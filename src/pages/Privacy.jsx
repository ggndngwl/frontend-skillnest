import { Link } from "react-router-dom";
import "./Legal.css";

function Privacy() {
  return (
    <div className="legal-page">
      <h1>Privacy Policy</h1>

      <p>
        SkillNest ("we", "our", "us") is committed to protecting your privacy.
        This Privacy Policy explains how we collect, use, and safeguard your
        information when you use our platform.
      </p>

      <h3>1. Information We Collect</h3>
      <p>We may collect the following information:</p>
      <ul>
        <li>Personal information such as name and email address</li>
        <li>Account login and authentication data</li>
        <li>Course progress, preferences, and interactions</li>
        <li>Device, browser, and usage analytics</li>
      </ul>

      <h3>2. How We Use Your Information</h3>
      <p>Your information is used to:</p>
      <ul>
        <li>Provide access to courses and learning materials</li>
        <li>Improve platform functionality and performance</li>
        <li>Personalize your learning experience</li>
        <li>Send important notifications and updates</li>
      </ul>

      <h3>3. Cookies & Tracking Technologies</h3>
      <p>
        SkillNest uses cookies and similar technologies to enhance user
        experience, analyze usage patterns, and improve our services.
      </p>

      <h3>4. Data Sharing & Disclosure</h3>
      <p>
        We do not sell or rent your personal data. Information may be shared
        only when required by law or to protect platform security.
      </p>

      <h3>5. Data Security</h3>
      <p>
        We implement industry-standard security measures to protect your data
        against unauthorized access, alteration, or disclosure.
      </p>

      <h3>6. Your Rights</h3>
      <p>
        You may request access, correction, or deletion of your personal data
        by contacting our support team.
      </p>

      <h3>7. Changes to This Policy</h3>
      <p>
        We may update this Privacy Policy periodically. Continued use of the
        platform indicates acceptance of the updated policy.
      </p>

      <p>
        <strong>Last updated:</strong> February 2026
      </p>

      <Link to="/" className="legal-back">← Back to Home</Link>
    </div>
  );
}

export default Privacy;
