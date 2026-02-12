import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Profile.css";

function Profile() {
  const [user, setUser] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [enrollments, setEnrollments] = useState([]);

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    const storedImage = localStorage.getItem("profileImage");

    if (storedUser) {
      setUser(storedUser);

      axios
        .get(`https://skillnest-lwhm.onrender.com/api/enrollments/${storedUser.id}`)
        .then((res) => {
          setEnrollments(res.data);
        })
        .catch((err) => {
          console.error("Enrollment fetch error:", err);
        });
    }

    if (storedImage) {
      setImagePreview(storedImage);
    }
  }, []);

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
        localStorage.setItem("profileImage", reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  if (!user) {
    return <div className="profile-error">No user found.</div>;
  }

  return (
    <div className="profile-container">
      <div className="profile-card">
        <div className="profile-top">
          <div className="avatar-section">
            {imagePreview ? (
              <img src={imagePreview} alt="Profile" />
            ) : (
              <div className="avatar-letter">
                {user.name.charAt(0).toUpperCase()}
              </div>
            )}

            <label className="change-photo">
              Change Photo
              <input type="file" hidden onChange={handleImageChange} />
            </label>
          </div>

          <div className="user-info">
            <h2>{user.name}</h2>
            <p>{user.email}</p>
            <span className="role-badge">{user.role}</span>
          </div>
        </div>

        <div className="stats">
          <div>
            <h3>{enrollments.length}</h3>
            <p>Enrolled Courses</p>
          </div>
          <div>
            <h3>Active</h3>
            <p>Status</p>
          </div>
        </div>
      </div>

      <div className="enrollment-section">
        <h3>📚 My Courses</h3>

        {enrollments.length === 0 ? (
          <p>No courses enrolled yet.</p>
        ) : (
          <div className="course-grid">
            {enrollments.map((item) => (
              <div key={item._id} className="course-card">
                <img
                  src={item.course.image}
                  alt={item.course.title}
                />
                <h4>{item.course.title}</h4>
                <p>{item.course.description}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Profile;
