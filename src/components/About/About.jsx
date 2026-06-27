import React from "react";
import "./About.css";
import theme_pattern from "../../assets/theme_pattern.svg";
import profile_img from "../../assets/about_profile.png";

const About = () => {
  return (
    <div id="about me" className="about">
      <div className="about-title">
        <h1>About Me</h1>
        <img src={theme_pattern} alt="" />
      </div>
      <div className="about-section">
        <div className="about-left">
          <img src={profile_img} alt="" />
        </div>
        <div className="about-right">
          <div className="about-para">
            <p>
              I’m a passionate Frontend Developer skilled in React.js, JavaScript, HTML, and CSS, Node Js, Mongo DB with experience building responsive and user-friendly web applications. I enjoy creating clean, interactive interfaces that combine design and functionality. Proficient with modern tools like Tailwind CSS, Bootstrap, and Material UI, I focus on writing efficient, maintainable code and optimizing performance across devices. 
            </p>
            <p>
              I’m eager to join a dynamic team where I can contribute to innovative projects, learn from experienced developers, and grow professionally. Outside of coding, I love exploring new technologies and improving my design and development skills.
            </p>
          </div>
          <div className="about-skills">
            <div className="about-skill">
              <p>HTML & CSS</p>
              <hr style={{ width: "80%" }} />
            </div>
            <div className="about-skill">
              <p>React JS </p>
              <hr style={{ width: "70%" }} />
            </div>
            <div className="about-skill">
              <p>Javascript</p>
              <hr style={{ width: "80%" }} />
            </div>
            <div className="about-skill">
              <p>Node Js</p>
              <hr style={{ width: "60%" }} />
            </div>
            <div className="about-skill">
              <p>Mongo DB</p>
              <hr style={{ width: "60%" }} />
            </div>
          </div>
        </div>
      </div>
      <div className="about-achivements">
        <div className="about-achivement">
          <h1>10+</h1>
          <p>PROJECTS COMPLETED</p>
        </div>
        <hr />
        <div className="about-achivement">
          <h1>6+</h1>
          <p>MONTHS OF INTERNSHIP EXPRIENCE</p>
        </div>
        <hr />
        <div className="about-achivement">
            <h1>2+</h1>
            <p>HAPPY CLIENTS</p>
        </div>
      </div>
    </div>
  );
};

export default About;
