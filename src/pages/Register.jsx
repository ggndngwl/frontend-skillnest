import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import Footer from "../components/Footer";
import "./Register.css";

function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // ✅ Correct endpoint: includes /api prefix
      const res = await API.post("/api/auth/register", form);

      // If backend returns token directly (rare case)
      if (res.data.token) {
        localStorage.setItem("token", res.data.token);
        const userData = {
          id: res.data._id,
          name: res.data.name,
          email: res.data.email,
          role: res.data.role,
        };
        localStorage.setItem("user", JSON.stringify(userData));

        // Redirect to profile
        navigate("/profile");
      } else {
        // ✅ OTP flow: save pending user info and redirect
        localStorage.setItem("pendingUser", JSON.stringify(form));
        alert(res.data.message || "OTP sent to your Gmail. Please verify.");
        navigate("/verify-otp");
      }
    } catch (err) {
      console.error("Registration error:", err);
      alert(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="register-page">
        <form className="register-card" onSubmit={handleSubmit}>
          <h2>Create your account</h2>
          <p>Join SkillNest and start learning today</p>

          <div className="form-group">
            <label>Name</label>
            <input
              name="name"
              placeholder="Your full name"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Email</label>
            <input
              name="email"
              type="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              name="password"
              type="password"
              placeholder="••••••••"
              value={form.password}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="register-btn" disabled={loading}>
            {loading ? "Registering..." : "Get Started"}
          </button>
        </form>
      </div>

      <Footer />
    </>
  );
}

export default Register;
