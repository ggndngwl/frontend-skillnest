import "./About.css";

function About() {
  return (
    <div className="about-page">
      <div className="about-hero">
        <h1>About SkillNest</h1>
        <p>
          SkillNest is a modern learning platform designed to help individuals
          build skills, track progress, and accelerate their careers.
        </p>
      </div>

      <div className="about-section">
        <div className="about-card">
          <h3>🚀 Our Mission</h3>
          <p>
            To empower learners with practical knowledge and provide tools
            that transform skills into real-world opportunities.
          </p>
        </div>

        <div className="about-card">
          <h3>🎯 Our Vision</h3>
          <p>
            To become a global platform where anyone can learn, grow,
            and build a meaningful career in technology.
          </p>
        </div>

        <div className="about-card">
          <h3>💡 Why SkillNest?</h3>
          <p>
            Structured learning paths, real-world projects, and
            performance tracking — all in one place.
          </p>
        </div>
      </div>
    </div>
  );
}

export default About;
