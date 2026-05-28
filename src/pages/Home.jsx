import { Link } from "react-router-dom";
import courses from "../context/courses";
import "./Home.css";

function Home() {
  return (
    <>
      {/* HERO SECTION */}
      <div className="home">
        <div className="home-left slide-in-left">
          <h1>
            Welcome to <span>SkillNest</span>
          </h1>

          <p className="subtitle">
            Learn. Grow. Build your future with real-world skills.
          </p>

          <div className="btn-group">
            <Link to="/register" className="btn primary fade-in-btn">
              Get Started
            </Link>
            <Link to="/login" className="btn secondary fade-in-btn delay-1">
              Login
            </Link>
            <Link to="/profile" className="btn outline fade-in-btn delay-2">
              Profile
            </Link>
          </div>
        </div>

        <div className="home-right slide-in-right">
          {/* ✅ Local image from public/courses */}
          <img
            src="/courses/learning.png"
            alt="Learning"
            className="hero-image"
          />
        </div>
      </div>

      {/* FEATURED COURSES */}
      <section className="featured-courses">
        <h2>Popular Courses & Workshops</h2>

        <div className="courses-grid">
          {courses.slice(0, 6).map((course) => (
            <div key={course.id} className="course-card">
              {/* LOCAL IMAGE */}
              <img
                src={course.image}
                alt={course.title}
                className="course-image"
              />

              <div className="course-info">
                <span className="course-type">{course.type}</span>
                <h3>{course.title}</h3>
                <p>{course.description}</p>

                <div className="course-actions">
                  <a
                    href={course.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="visit-btn"
                  >
                    Visit →
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="view-all">
          <Link to="/courses">View All Courses →</Link>
        </div>
      </section>
    </>
  );
}

export default Home;
