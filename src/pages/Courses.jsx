import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom"; 
import axios from "axios";
import "./Courses.css";

const Courses = () => {
  const [courses, setCourses] = useState([]);
  const [enrolledCourses, setEnrolledCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [enrollingId, setEnrollingId] = useState(null);

  const user = JSON.parse(localStorage.getItem("user"));

  // Fetch all courses
  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/courses");
        setCourses(res.data);
      } catch (error) {
        console.error("Error fetching courses:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, []);

  // Fetch enrolled courses
  useEffect(() => {
    const fetchEnrollments = async () => {
      if (!user) return;

      try {
        const res = await axios.get(
          `http://localhost:5000/api/enrollments/${user.id}`
        );

        const enrolledIds = res.data.map((e) => e.course._id);
        setEnrolledCourses(enrolledIds);
      } catch (error) {
        console.error("Error fetching enrollments:", error);
      }
    };

    fetchEnrollments();
  }, [user]);

  // Enroll function
  const handleEnroll = async (courseId) => {
    if (!user) {
      alert("Please login first");
      return;
    }

    try {
      setEnrollingId(courseId);

      const res = await axios.post("http://localhost:5000/api/enrollments", {
        userId: user.id,
        courseId,
      });

      alert(res.data.message);
      setEnrolledCourses([...enrolledCourses, courseId]);
    } catch (error) {
      alert(error.response?.data?.message || "Enrollment failed");
    } finally {
      setEnrollingId(null);
    }
  };

  if (loading) {
    return <h2 className="loading">Loading courses...</h2>;
  }

  return (
    <div className="courses-page">
      <div className="courses-header">
        <h1>Explore Our Courses</h1>
        <p>Upgrade your skills with industry-relevant courses.</p>
      </div>

      <div className="courses-grid">
        {courses.map((course, index) => {
          const isEnrolled = enrolledCourses.includes(course._id);

          return (
            <div
              key={course._id}
              className="course-card fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <img
                src={course.imageUrl}
                alt={course.title}
                className="course-image"
              />

              <div className="course-content">
                <h3>{course.title}</h3>
                <p>{course.description}</p>

                {/* ✅ New layout: price left, actions right */}
                <div className="course-meta">
                  <span className="price">
                    {course.price === 0 ? "Free" : `₹${course.price}`}
                  </span>

                  <div className="course-actions">
  {isEnrolled && (
    <button className="enrolled-btn" disabled>
      ✓ Enrolled
    </button>
  )}

  <Link to={`/courses/${course._id}`} className="details-btn">
    Details
  </Link>
</div>

                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Courses;
