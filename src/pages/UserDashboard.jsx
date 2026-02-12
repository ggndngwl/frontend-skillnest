import React, { useEffect, useState } from "react";
import axios from "axios";
import "./UserDashboard.css";

const UserDashboard = () => {
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);

  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    const fetchEnrollments = async () => {
      if (!user) return;

      try {
        const res = await axios.get(
          `http://https://skillnest-lwhm.onrender.com/api/enrollments/${user._id}`
        );
        setEnrollments(res.data);
      } catch (error) {
        console.error("Error fetching enrollments:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchEnrollments();
  }, [user]);

  if (!user) {
    return <h2 className="dashboard-message">Please login first.</h2>;
  }

  if (loading) {
    return <h2 className="dashboard-message">Loading your courses...</h2>;
  }

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>Welcome, {user.name} 👋</h1>
        <p>Your enrolled courses</p>
      </div>

      {enrollments.length === 0 ? (
        <div className="empty-state">
          <h3>No courses enrolled yet</h3>
          <p>Start learning today 🚀</p>
        </div>
      ) : (
        <div className="dashboard-grid">
          {enrollments.map((enrollment) => (
            <div key={enrollment._id} className="dashboard-card">
              <img
                src={enrollment.course.image}
                alt={enrollment.course.title}
                className="dashboard-image"
              />
              <div className="dashboard-content">
                <h3>{enrollment.course.title}</h3>
                <p>{enrollment.course.description}</p>
                <span className="enrolled-date">
                  Enrolled on{" "}
                  {new Date(enrollment.createdAt).toLocaleDateString()}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default UserDashboard;
