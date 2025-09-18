import React from "react";
import "./Home.css";

const Home = () => {
  return (
    <section className="hero">
      <nav className="navbar">
        <div className="logo">NEW<span>EST</span></div>
        <ul className="nav-links">
          <li><a href="#">Home</a></li>
          <li><a href="#">About</a></li>
          <li><a href="#">Services</a></li>
          <li><a href="#">Portfolio</a></li>
          <li><a href="#">Testimonials</a></li>
          <li><a href="#">Contact</a></li>
        </ul>
      </nav>

      <div className="hero-content">
        <div className="left">
        
          <h1>I'm a <span>Designer</span></h1>
          <p>
            I'm a Designer with extensive experience for over 3 years.
            My expertise is to create and design Websites, Apps, Mockups and many more...
          </p>
          <div className="buttons">
            <button className="btn blue">My Work</button>
            <button className="btn white">Hire Me</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;
