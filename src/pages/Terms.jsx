import { Link } from "react-router-dom";
import "./Legal.css";

function Terms() {
  return (
    <div className="legal-page">
      <h1>Terms & Conditions</h1>

      <p>
        These Terms & Conditions govern your use of the SkillNest platform.
        By accessing or using our services, you agree to be bound by these terms.
      </p>

      <h3>1. Account Registration</h3>
      <p>
        Users must provide accurate and complete information during registration.
        You are responsible for maintaining the confidentiality of your account.
      </p>

      <h3>2. Platform Usage</h3>
      <p>
        SkillNest grants you a limited, non-transferable license to access
        learning content for personal educational purposes only.
      </p>

      <h3>3. Course Content</h3>
      <p>
        All courses, materials, and resources are protected by intellectual
        property laws and may not be copied, shared, or redistributed.
      </p>

      <h3>4. Prohibited Activities</h3>
      <ul>
        <li>Misusing or attempting to exploit the platform</li>
        <li>Sharing login credentials</li>
        <li>Uploading malicious or illegal content</li>
      </ul>

      <h3>5. Payments & Access</h3>
      <p>
        Access to certain courses or features may require payment. SkillNest
        reserves the right to modify pricing at any time.
      </p>

      <h3>6. Termination</h3>
      <p>
        We reserve the right to suspend or terminate accounts that violate
        these terms or engage in harmful behavior.
      </p>

      <h3>7. Limitation of Liability</h3>
      <p>
        SkillNest is not liable for any indirect or consequential damages
        arising from platform usage.
      </p>

      <h3>8. Governing Law</h3>
      <p>
        These terms shall be governed by and interpreted in accordance with
        applicable laws.
      </p>

      <p>
        <strong>Last updated:</strong> February 2026
      </p>

      <Link to="/" className="legal-back">← Back to Home</Link>
    </div>
  );
}

export default Terms;
