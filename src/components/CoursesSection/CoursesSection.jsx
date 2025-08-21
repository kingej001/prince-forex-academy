import React from "react";
import './CoursesSection.css';

const CoursesSection = () => {
  const courses = [
    {
      level: "Beginner Level",
      description: "Learn basic to deep, even to beginning basics.",
      icon: "📊",
    },
    {
      level: "Intermediate Level",
      description: "Learn methods for in‑depth forex trading strategies.",
      icon: "🔍",
    },
    {
      level: "Advanced Level",
      description: "Learn complex techniques and market mastery.",
      icon: "⭐",
    },
  ];

  return (
    <section className="courses-section">
      <h2 className="courses-title">Our Courses</h2>
      <div className="course-cards">
        {courses.map((course, index) => (
          <div className="course-card" key={index}>
            <div className="course-icon">{course.icon}</div>
            <h3 className="course-level">{course.level}</h3>
            <p className="course-description">{course.description}</p>
            <a href="#learn" className="course-button">Learn More</a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CoursesSection;
