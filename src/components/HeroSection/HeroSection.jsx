import React from "react";
import './HeroSection.css'; // Make sure this file exists and has relevant styles

const HeroSection = () => {
  return (
    <section
      className="hero"
      style={{ backgroundImage: `url(/prince-bg.png)` }} // Ensure this image is in the public/ folder
      role="banner"
    >
      {/* Optional overlay: create in CSS with ::before or extra div */}
      <div className="hero-content">
        <h1 className="hero-title">TRADE SMARTER.<br />EARN BIGGER.</h1>
        <p className="hero-subtext">
          Join <strong>thousands</strong> of traders worldwide. Real-time insights,<br />
          tight spreads, and expert support.
        </p>
        <button className="hero-button">Get Started</button>
      </div>
    </section>
  );
};

export default HeroSection;
