import React, { useState } from "react";
import "./CentralAdminLogin.css";

function CentralAdminLogin() {
  const [formData, setFormData] = useState({
    username: "",
    password: ""
  });

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // Handle input change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();

    // Validation
    if (!formData.username || !formData.password) {
      setError("⚠️ All fields are required");
      setMessage("");
      return;
    }

    setError(""); // clear errors

    // Temporary static check (replace later with backend API call)
    if (formData.username === "central_admin" && formData.password === "admin123") {
      setMessage("✅ Login Successful. Welcome Central Admin!");
    } else {
      setMessage("❌ Invalid username or password");
    }
  };

  return (
    <div className="login-container">
      <h2 className="login-title">Central Admin Login</h2>
      
      <form onSubmit={handleSubmit} className="login-form">
        {/* Username */}
        <label className="login-label">
          Username <span className="required">*</span>
        </label>
        <input
          type="text"
          name="username"
          placeholder="Enter Username"
          value={formData.username}
          onChange={handleChange}
          className="login-input"
        />

        {/* Password */}
        <label className="login-label">
          Password <span className="required">*</span>
        </label>
        <input
          type="password"
          name="password"
          placeholder="Enter Password"
          value={formData.password}
          onChange={handleChange}
          className="login-input"
        />
         {/* Forgot Password */}
      <div className="forgot-password">
        <a href="/forgot-password">Forgot Password?</a>
      </div>

        {/* Submit */}
        <button type="submit" className="login-button">Login</button>
      </form>

      {/* Error / Success Messages */}
      {error && <p className="login-error">{error}</p>}
      {message && <p className="login-message">{message}</p>}

     
    </div>
  );
}

export default CentralAdminLogin;
