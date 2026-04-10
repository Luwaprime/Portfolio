import React from "react";
import "./Home.css";
import heroImage from "../assets/hero.jpg";

function Home() {
  return (
    <div className="home">
     <img src={heroImage} alt="Hero" />
      <h2><span>Hello, I'm Emmanuel</span></h2>
      <p>A passionate Web developer creating clean and functional design</p>
     <div className="home-buttons">
  <button
    className="btn"
    onClick={() => 
      document.getElementById("project").scrollIntoView({ behavior: "smooth" })
    }
  >
    View Projects
  </button>
  <button
    className="btn"
    onClick={() => 
      document.getElementById("Contact").scrollIntoView({ behavior: "smooth" })
    }
  >
    Contact Us
  </button>
  </div>
  </div>
  );
  }

  export default Home;
  