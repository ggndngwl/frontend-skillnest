import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import API from "../services/api";
import "./CourseDetail.css";

function CourseDetail() {
  const { id } = useParams();
  const [course, setCourse] = useState(null);
  const [enrolling, setEnrolling] = useState(false);
  const [isEnrolled, setIsEnrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [enrollmentId, setEnrollmentId] = useState(null);

  // ✅ Reviews state
  const [reviews, setReviews] = useState([]);
  const [newReview, setNewReview] = useState({ rating: 5, comment: "" });

  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        // ✅ Correct API prefix
        const res = await API.get(`/api/courses/${id}`);
        setCourse(res.data);

        // check if user is enrolled
        if (user) {
          const enrollRes = await API.get(`/api/enrollments/${user._id}`);
          const enrolled = enrollRes.data.find((e) => e.course._id === res.data._id);

          if (enrolled) {
            setIsEnrolled(true);
            setProgress(enrolled.progress || 0);
            setEnrollmentId(enrolled._id);
          }
        }

        // fetch reviews
        const reviewRes = await API.get(`/api/reviews/${id}`);
        setReviews(reviewRes.data);
      } catch (error) {
        console.error("Error fetching course:", error);
      }
    };

    fetchCourse();
  }, [id, user]);

  const handleEnroll = async () => {
    if (!user) {
      alert("Please login first");
      return;
    }

    try {
      setEnrolling(true);
      const res = await API.post("/api/enrollments", {
        userId: user._id,
        courseId: course._id,
      });
      alert(res.data.message);
      setIsEnrolled(true);
      setProgress(0);
      setEnrollmentId(res.data.enrollment._id);
    } catch (error) {
      alert(error.response?.data?.message || "Enrollment failed");
    } finally {
      setEnrolling(false);
    }
  };

  const handleProgressUpdate = async (newProgress) => {
    try {
      const res = await API.put(`/api/enrollments/${enrollmentId}/progress`, {
        progress: newProgress,
      });
      setProgress(res.data.enrollment.progress);
    } catch (error) {
      alert("Failed to update progress");
    }
  };

  // ✅ Submit review
  const handleReviewSubmit = async () => {
    if (!user) {
      alert("Please login first");
      return;
    }
    try {
      const res = await API.post("/api/reviews", {
        userId: user._id,
        courseId: course._id,
        rating: newReview.rating,
        comment: newReview.comment,
      });
      alert(res.data.message);
      setReviews([...reviews, res.data.review]);
      setNewReview({ rating: 5, comment: "" });
    } catch (error) {
      alert("Failed to add review");
    }
  };

  // ✅ Download certificate
  const handleCertificateDownload = async () => {
    try {
      const res = await API.post(
        "/api/certificates",
        { userName: user.name, courseTitle: course.title },
        { responseType: "blob" }
      );
      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", `${course.title}-certificate.pdf`);
      document.body.appendChild(link);
      link.click();
    } catch (error) {
      alert("Failed to generate certificate");
    }
  };

  if (!course) return <p>Loading...</p>;

  return (
    <div className="course-detail">
      <div className="course-detail-card">
        <img
          src={course.imageUrl}
          alt={course.title}
          className="detail-image"
        />

        <div className="course-info">
          <h2>{course.title}</h2>
          <p className="course-description">{course.description}</p>
          <h3>Price: ₹{course.price}</h3>

          {/* ✅ Course Details Box */}
          <div className="course-details-box">
            <p><strong>Duration:</strong> {course.duration || "6 weeks"}</p>
            <p><strong>Category:</strong> {course.category || "General"}</p>
            <p><strong>Difficulty:</strong> {course.difficulty || "Beginner"}</p>
            <p><strong>Prerequisites:</strong> {course.prerequisites || "None"}</p>
          </div>

          {/* ✅ Progress Tracking */}
          {isEnrolled && (
            <div className="progress-box">
              <label>Progress:</label>
              <div className="progress-bar">
                <div
                  className="progress-fill"
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
              <p>{progress}% completed</p>
              <button
                className="progress-btn"
                onClick={() => handleProgressUpdate(Math.min(progress + 10, 100))}
              >
                Mark Lesson Complete (+10%)
              </button>

              {/* ✅ Certificate button */}
              {progress === 100 && (
                <button
                  className="certificate-btn"
                  onClick={handleCertificateDownload}
                >
                  🎓 Download Certificate
                </button>
              )}
            </div>
          )}

          <div className="course-actions">
            {isEnrolled ? (
              <button className="enroll-btn" disabled>
                ✓ Enrolled
              </button>
            ) : (
              <button
                className="enroll-btn"
                onClick={handleEnroll}
                disabled={enrolling}
              >
                {enrolling ? "Enrolling..." : "Enroll Now"}
              </button>
            )}
            <Link to="/courses" className="back-btn">
              Back to Courses
            </Link>
          </div>

          {/* ✅ Reviews Section */}
          <div className="reviews-section">
            <h3>Student Reviews</h3>
            {reviews.length === 0 ? (
              <p>No reviews yet. Be the first!</p>
            ) : (
              reviews.map((r) => (
                <div key={r._id} className="review-card">
                  <p><strong>{r.user?.name || "Anonymous"}:</strong> ⭐ {r.rating}</p>
                  <p>{r.comment}</p>
                </div>
              ))
            )}

            {isEnrolled && (
              <div className="add-review">
                <h4>Leave a Review</h4>
                <select
                  value={newReview.rating}
                  onChange={(e) => setNewReview({ ...newReview, rating: e.target.value })}
                >
                  {[1,2,3,4,5].map((n) => (
                    <option key={n} value={n}>{n}</option>
                  ))}
                </select>
                <textarea
                  value={newReview.comment}
                  onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
                  placeholder="Write your feedback..."
                />
                <button onClick={handleReviewSubmit}>Submit Review</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default CourseDetail;
