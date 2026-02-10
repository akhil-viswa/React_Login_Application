import React from "react";
import "./HomeScreen.css";

function HomeScreen() {
  return (
    <div className="home-screen">
      {/* Background Map Image */}
      <img
        src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1350&q=80"
        alt="Map Background"
        className="bg-img"
      />

      {/* Animated Pins */}
      <div className="animated-icons">
        <img src="https://cdn-icons-png.flaticon.com/512/684/684908.png" className="icon icon1" alt="Pin" />
        <img src="https://cdn-icons-png.flaticon.com/512/684/684908.png" className="icon icon2" alt="Pin" />
        <img src="https://cdn-icons-png.flaticon.com/512/684/684908.png" className="icon icon3" alt="Pin" />
      </div>

      {/* Text Overlay */}
      <div className="overlay-text">
        <h1>Explore Your World</h1>
        <p>Find places, get directions, and navigate easily.</p>
      </div>
    </div>
  );
}

export default HomeScreen;
