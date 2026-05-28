import React, { useState } from "react";
import API from "../services/api";
import "./VerifyOtp.css";

const VerifyOtp = () => {
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Get pending user details from localStorage
      const pendingUser = JSON.parse(localStorage.getItem("pendingUser"));
      if (!pendingUser) {
        alert("No pending user found. Please register again.");
        return;
      }

      const { name, email, password } = pendingUser;

      // Call backend verify-otp route
      const { data } = await API.post("/api/auth/verify-otp", {
        name,
        email,
        password,
        otp,
      });

      // ✅ Save token and user info
      localStorage.setItem("token", data.token);
      localStorage.setItem(
        "user",
        JSON.stringify({
          _id: data._id,
          name: data.name,
          email: data.email,
          role: data.role,
        })
      );

      alert(data.message);

      // ✅ Redirect to profile
      window.location.replace("/profile");
    } catch (err) {
      console.error("❌ OTP verification error:", err);
      alert(err.response?.data?.message || "Verification failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="verify-otp-container">
      <h2>Verify Your Email</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          placeholder="Enter OTP"
          required
        />
        <button type="submit" disabled={loading}>
          {loading ? "Verifying..." : "Verify"}
        </button>
      </form>
    </div>
  );
};

export default VerifyOtp;
