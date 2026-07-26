import React, { useState } from "react";
import "./createAccoun.css";
import withoutBackgroundImage from './images/login.png';
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { buildApiUrl } from "../api";


export default function CreateAccount() {
  const navigate = useNavigate();
  const [userAccount, setUserAccount] = useState({
    email: "",
    password: ""
  });

  const handleChange = (e) => {
  const { name, value } = e.target;
  setUserAccount({ ...userAccount, [name]: value });
};

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(buildApiUrl("/user/userLogin"), userAccount, {
        withCredentials: true
      });

      const result = res.data;
      console.log(result);
      alert(result.message || "Logged in successfully");
       if (res.status === 200) {
        const user = result.user || {};
        localStorage.setItem("currentUser", JSON.stringify(user));
        // Check user role from response and redirect accordingly
        const role = user.role; // Assuming backend returns { user: { role: 'admin' } }
        console.log(result);
        if (role === 'admin') {
          navigate("/adminDashBoard");
        } else if (role === 'seller') {
          navigate("/sellerDashBoard");
        } else {
          navigate("/productList"); // Default for buyer
        }
  }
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
          <h2 style={{ fontSize: '33px', color:'black' }}>Login to your account</h2>
          <p className="subtitle">Welcome back! Please Enter Your details</p>

          <form onSubmit={handleSubmit}>
            <label>Enter You Email</label>
            <input
              type="text"
              name="email"
              placeholder="Enter your Email"
              onChange={handleChange}
              required
            />

            <label>Enter Your Password</label>
            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              onChange={handleChange}
              required
            />
              <div className="login-options">
              <span>Remember me</span>
              <button type="button" className="link-button">Forgot password?</button>
            </div>

           

           
            

            <button type="submit" className="btn-primary">
              Login
            </button>
          </form>

           <p className="signup-link" onClick={() => navigate("/CreateAccount")}>
              Don’t have an account? <span>Sign up →</span>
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