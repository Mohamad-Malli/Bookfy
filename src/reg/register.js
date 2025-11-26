import React, { useState } from "react";
import "../styles/regi.css";

function Register() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    const name = e.target.name;
    const value = e.target.value;

    if (name === "name") {
      setFormData({
        name: value,
        email: formData.email,
        password: formData.password,
        confirmPassword: formData.confirmPassword,
      });
    } else if (name === "email") {
      setFormData({
        name: formData.name,
        email: value,
        password: formData.password,
        confirmPassword: formData.confirmPassword,
      });
    } else if (name === "password") {
      setFormData({
        name: formData.name,
        email: formData.email,
        password: value,
        confirmPassword: formData.confirmPassword,
      });
    } else if (name === "confirmPassword") {
      setFormData({
        name: formData.name,
        email: formData.email,
        password: formData.password,
        confirmPassword: value,
      });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match!");
      return;
    }

    setError("");
    alert("Registered successfully!");
  };

  return (
    <div className="register-container">
      <div className="register-box">
        <h2>Create Account</h2>

        {error && <p className="error-message">{error}</p>}

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            onChange={handleChange}
            required
          />

          <button type="submit">Register</button>
        </form>
      </div>
    </div>
  );
}

export default Register;
