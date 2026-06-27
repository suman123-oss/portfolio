import React from "react";
import "./Hero.css";
import profile_img from "../../assets/profile_img.jpeg";
import AnchorLink from "react-anchor-link-smooth-scroll";
import resume_file from '../../assets/Suman_Shee.pdf'

const PDF_FILE_URL = "http://localhost:5173/".concat(resume_file);

// const getUrl = window.location.href;
// const filePath= 'Suman_Shee_CV.pdf';

// const PDF_FILE_URL= getUrl.concat(filePath);
// console.log(PDF_FILE_URL);

const Hero = () => {

  //CV file download function:
  const downloadResume= (url)=>{

    const filename = url.split("/").pop();
    const aTag = document.createElement("a");
    aTag.href = url;
    aTag.setAttribute('download', filename);
    document.body.appendChild(aTag);
    aTag.click();
    aTag.remove();
  }


  return (
    <div id="home" className="hero">
      <img src={profile_img} alt="" />
      <div className="hero-desc">
        <h1><span>I'm Suman Shee, </span>
           a Frontend Developer
        </h1>
        <p>
          I’m a dedicated Frontend Developer experienced in React, JavaScript, HTML, CSS, API, Node Js, Mongo DB passionate about building responsive, visually appealing, and high-performing web applications with clean, efficient, and modern code.
        </p>
        <div className="hero-action">
          <div className="hero-connect"><AnchorLink className="anchor-link" offset={50} href="#contact">Connect With Me</AnchorLink></div>
          <div className="hero-resume" onClick={()=>downloadResume(PDF_FILE_URL)}>Download Resume</div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
