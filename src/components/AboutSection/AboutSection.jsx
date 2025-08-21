import React from 'react';
import './AboutSection.css';

const AboutSection = () => {
  return (
    <section className="about-container">
      {/* Text Content */}
      <div className="about-content">
        <h2>ABOUT</h2>
        <p>
          A seasoned forex trader and educator, with a mission to empower
          traders for success in the Forex market.
        </p>
        <ul className="about-list">
          <li>✔️ <strong>Daily Analysis</strong></li>
          <li>✔️ <strong>Trading Strategies</strong></li>
          <li>✔️ <strong>Personal Coaching</strong></li>
        </ul>
      </div>

      {/* Image */}
      <div className="about-image">
        <img src="/educator.jpeg" alt="Forex Educator" />
      </div>
    </section>
  );
};

export default AboutSection;
