import React from 'react'
import './Home.css';
import { useNavigate } from 'react-router-dom';
export default function Home() {
     const navigate = useNavigate();
     const handleNavigate= async()=>{
    
      navigate("/CreateAccount");
      }
  
  return (
    <div className="container">
      <nav className="navbar">
      <img src="" alt="" />
      <ul className="nav-links">
        
        <li><a href="/">Home</a></li>
        <li><a href="/">About</a></li>
        <li><button type="button" className="nav-link-button">Support</button></li>
        <li><button type="button" className="nav-link-button">Contact</button></li>
        <li><button className="sign-in-btn" onClick={()=>navigate("/CreateAccount")}>Sign In / Sign Up</button></li>
      </ul>
    </nav>
         <section className="hero">
              <h1 id="welcome">Welcome to the Order Management app</h1>
              <p id="p">We will help to manage the order, onboarding customer, provide a platform to showcase the product</p>
              <button type="submit" id="button" onClick={handleNavigate}>Get Started</button>
          </section>
    </div>
  )
}
