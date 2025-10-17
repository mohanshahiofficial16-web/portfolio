import React from "react";
import "./Quick.css"; // Import the CSS file

const QuickIntroduction = () => {
  return (
    <section className="introduction">
      <div className="container">
        <div className="intro-content">
          <h1>Hi, I'm Mohan Shahi</h1>
          <p className="tagline">A Developer passionate about Web Development</p>
          <p className="description">
            With 1 years of experience in Development, I specialize in Fullstack Development. 
            I love Developing Web Application that solve real-world problems and deliver 
            exceptional user experiences.
          </p>
          <a href="#contact" className="cta-button">
            Let's Work Together
          </a>
        </div>
      </div>
    </section>
  );
};

export default QuickIntroduction;