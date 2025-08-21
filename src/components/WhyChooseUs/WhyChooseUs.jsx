import React from "react";
import "./WhyChooseUs.css";

const WhyChooseUs = () => {
  return (
    <section className="choose-section">
      {/* Left: Features */}
      <div className="choose-features">
        <h2>Why Choose Us</h2>
        <div className="features-grid">
          <div className="feature-item">
            🎓 <span>Expert Instructors</span>
          </div>
          <div className="feature-item">
            💻 <span>Flexibly Learning</span>
          </div>
          <div className="feature-item">
            💬 <span>Supportive Community</span>
          </div>
          <div className="feature-item">
            ✔️ <span>Proven Strategies</span>
          </div>
        </div>
      </div>

      {/* Right: Testimonial */}
      <div className="choose-testimonial">
        <h2>What Our Students Say</h2>
        <div className="testimonial-card">
          <img src="/review.jpeg" alt="Student" className="testimonial-img" />
          <p className="testimonial-text">
            The courses at Prince Forex Academy have transformed my trading skills.
            The instructors are knowledgeable and supportive.
          </p>
          <p className="testimonial-name"><strong>John Amara</strong></p>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
