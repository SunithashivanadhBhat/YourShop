import React, { useState } from "react";
import "./createAccoun.css";
import withoutBackgroundImage from './images/withoutBackgroundshoopping.png';
import { buildApiUrl } from "../api";

export default function CreateAccount() {
  const [userAccount, setUserAccount] = useState({
    name: "",
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setUserAccount({ ...userAccount, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("executede");
    try {
      const res = await fetch(buildApiUrl("/user/userCreate"), {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(userAccount)
      });
console.log(res);
      const result = await res.json();
      console.log(result);
      alert(result.message || "Account created successfully");
    } catch (error) {
      console.log(error);
      alert("There is an error occurred");
    }
  };

  return (
    <div className="signup-wrapper">
      <div className="signup-card">
        
        {/* Left Section */}
        <div className="signup-form">
          <h2 style={{ fontSize: '33px', color:'black' }}>Create your account</h2>
          <p className="subtitle">Join us and start shopping smarter</p>

          <form onSubmit={handleSubmit}>
            <label>Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              onChange={handleChange}
              required
            />

            <label>Email</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              onChange={handleChange}
              required
            />

            <label>Password</label>
            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              onChange={handleChange}
              required
            />
            <small>Minimum 8 characters</small>
            <label>Select Role: </label>
      <select name="role" onChange={handleChange}>
        <option value="">-- Select Role --</option>
        <option value="buyer">Buyer</option>
        <option value="seller">Seller</option>
        <option value="admin">Admin</option>
      </select>
            <button type="submit" className="btn-primary">
              Create Account
            </button>
          </form>

          <p className="login-text">
            Already have an account?
            <a href="/Login"> Login →</a>
          </p>
        </div>

        {/* Right Section */}
        <div className="signup-image">
          <img
            src={withoutBackgroundImage}
            alt="shopping"
          />
          <p>Everything you love, one place</p>
        </div>

      </div>
    </div>
  );
}
