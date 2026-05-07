import React from "react";
import "../styles/Home.css";

function Home() {
  return (
    <div className="home-container">
      <div className="home-content">
        <h1>Welcome to Sportingo Turf Large</h1>
        <p className="description">
          A premium sports turf in Kolhapur for football, cricket and fitness
          activities.
        </p>
        <p className="price">
          Half Court – ₹700 / Hour <br />
          Full Court – ₹1200 / Hour
        </p>
      </div>
    </div>
  );
}

export default Home;
