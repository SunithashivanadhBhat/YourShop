import React, { useState, useEffect } from 'react';
import './nav.css';
import axios from "axios";
import { useNavigate } from 'react-router-dom';
import { buildApiUrl } from "../api";

const Nav = () => {
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    const user = localStorage.getItem("currentUser");
    if (user) {
      setCurrentUser(JSON.parse(user));
      setIsLoggedIn(true);
    }
  }, []);
const handleNavigateToProfile = async () => {
  console.log(currentUser.role);
    try {
      if(currentUser.role === "admin"){
        await axios.get(buildApiUrl('/api/check-auth'), { withCredentials: true });
        navigate("/adminDashboard");
      } else if(currentUser.role === "seller"){
        await axios.get(buildApiUrl('/api/check-auth'), { withCredentials: true });
        navigate("/sellerDashboard");
      } else {
        await axios.get(buildApiUrl('/api/check-auth'), { withCredentials: true });
        navigate("/productList");
      }
     
    } catch (error) {
     console.log(error);
    }
  };
  const handleNavigate = async () => {
    try {
      await axios.get(buildApiUrl('/api/check-auth'), { withCredentials: true });
      navigate("/CustomerOnboarding");
    } catch (error) {
      if (error.response && error.response.status === 401) {
        alert('Please create an account or sign in first!');
      } else {
        console.error('Auth check error:', error);
        alert('Something went wrong. Please try again later.');
      }
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    setIsLoggedIn(false);
    setCurrentUser(null);
    navigate("/");
  };

  return (
    <>
      <nav className="navbar">
        <img src="" />
        <ul className="nav-links" style={{marginTop: "17px"}}>
          <li><a href="/">Home</a></li>
          <li><a href="/productList">Product List</a></li>
          <li><a href="#">Support</a></li>
          {isLoggedIn ? (
            <li className="user-profile">
              <button className="profile-avatar" onClick = {handleNavigateToProfile}>
                {currentUser?.name ? currentUser.name.charAt(0).toUpperCase() : "👤"}
              </button>
              <button className="logout-btn" onClick={handleLogout}>Logout</button>
            </li>
          ) : (
            <li><button className="sign-in-btn" onClick={() => navigate("/CreateAccount")}>Sign In / Sign Up</button></li>
          )}
        </ul>
      </nav>
    </>
  );
};

export default Nav;

