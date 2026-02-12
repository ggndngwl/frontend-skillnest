import { Link } from "react-router-dom";
import courses from "../context/courses";
import "./Home.css";

function Home() {
  return (
    <>
      {/* HERO SECTION */}
      <div className="home">
        <div className="home-left">
          <h1>
            Welcome to <span>SkillNest</span>
          </h1>

          <p className="subtitle">
            Learn. Grow. Build your future with real-world skills.
          </p>

          <div className="btn-group">
            <Link to="/register" className="btn primary">
              Get Started
            </Link>
            <Link to="/login" className="btn secondary">
              Login
            </Link>
            <Link to="/profile" className="btn outline">
              Profile
            </Link>
          </div>
        </div>

        <div className="home-right">
          <img
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
            alt="Learning"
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
                  <Link
                    to={`/courses/${course.id}`}
                    className="details-btn"
                  >
                    Details
                  </Link>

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
