import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Courses.css";

const Courses = () => {
  const [courses, setCourses] = useState([]);
  const [enrolledCourses, setEnrolledCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [enrollingId, setEnrollingId] = useState(null);

  const user = JSON.parse(localStorage.getItem("user"));
  const token = localStorage.getItem("token");

  // Fetch all courses
  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const res = await axios.get("https://skillnest-lwhm.onrender.com/api/courses");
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
          `https://skillnest-lwhm.onrender.com/api/enrollments/${user.id}` // ✅ FIXED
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

      const res = await axios.post(
        "https://skillnest-lwhm.onrender.com/api/enrollments",
        {
          userId: user.id, // ✅ FIXED
          courseId,
        }
      );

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
        {courses.map((course) => {
          const isEnrolled = enrolledCourses.includes(course._id);

          return (
            <div key={course._id} className="course-card">
              <img
                src={course.image}
                alt={course.title}
                className="course-image"
              />

              <div className="course-content">
                <h3>{course.title}</h3>
                <p>{course.description}</p>

                <div className="course-footer">
                  <span className="price">
                    {course.price === 0 ? "Free" : `₹${course.price}`}
                  </span>

                  {isEnrolled ? (
                    <button className="enrolled-btn" disabled>
                      ✓ Enrolled
                    </button>
                  ) : (
                    <button
                      className="enroll-btn"
                      onClick={() => handleEnroll(course._id)}
                      disabled={enrollingId === course._id}
                    >
                      {enrollingId === course._id
                        ? "Enrolling..."
                        : "Enroll Now"}
                    </button>
                  )}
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
