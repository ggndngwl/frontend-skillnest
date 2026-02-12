import React, { useState } from "react";
import API from "../services/api";
import Footer from "../components/Footer";
import "./Register.css";

function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post("/auth/register", form);
      alert("Registered successfully");
    } catch (err) {
      alert(err.response?.data?.message || "Registration failed");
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

          <button type="submit" className="register-btn">
            Get Started
          </button>
        </form>
      </div>

      {/* ✅ Footer now renders */}
      <Footer />
    </>
  );
}

export default Register;
