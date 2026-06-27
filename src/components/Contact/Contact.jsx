import React, { useState } from "react";
import "./Contact.css";
import theme_pattern from "../../assets/theme_pattern.svg";
import mail_icon from "../../assets/mail_icon.svg";
import location_icon from "../../assets/location_icon.svg";
import call_icon from "../../assets/call_icon.svg";

const Contact = () => {

  const [name, setName]=useState('');
  const [email, setEmail]=useState('');
  const [text, setText]=useState('');

  const handleChange=(e)=>{
    setName(e.target.value)
    console.log(e);
  }
  
  //COPY onSubmit function from Web3froms from react section.
    const onSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);

    formData.append("access_key", "f41c7128-e5de-4850-a8a8-f0d828758e3d");

    const object = Object.fromEntries(formData);
    const json = JSON.stringify(object);

    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json"
      },
      body: json
    }).then((res) => res.json());

    if (res.success) {
      console.log("Success", res);
      
      setName('');
      setEmail('');
      setText('');
      
    }
  };

  return (
    <div id="contact" className="contact">
      <div className="contact-title">
        <h1>Get In Touch</h1>
        <img src={theme_pattern} alt="" />
      </div>
      <div className="contact-section">
        <div className="contact-left">
          <h1>Let's talk</h1>
          <p>
            I'm currently avalible to take a job or work on new projects, so feel free to send me a message about anything that you want me to work on. You can contact anytime.
          </p>
          <div className="contact-details">
            <div className="contact-detail">
              <img src={mail_icon} alt="" /> <p>sumanshee201@gmail.com</p>
            </div>
            <div className="contact-detail">
              <img src={call_icon} alt="" /> <p>+91 7797673209</p>
            </div>
            <div className="contact-detail">
              <img src={location_icon} alt="" /> <p>Kolkata, West Bengal</p>
            </div>
          </div>
        </div>
        <form onSubmit={onSubmit} className="contact-right">
          <label htmlFor="">Your Name</label>
          <input type="text" placeholder="Enter Your Name" name="name" value={name} onChange={(e)=>setName(e.target.value)}/>
          <label htmlFor="">Your Email</label>
          <input type="email" placeholder="Enter Your Email" name="email" value={email} onChange={(e)=>setEmail(e.target.value)}/>
          <label htmlFor="">Write Your Message</label>
          <textarea name="message"  placeholder="Enter Your Message" rows="8" value={text} onChange={(e)=>setText(e.target.value)}></textarea>
          <button type="submit" className="contact-submit">Submit Now</button>
        </form>
      </div>
    </div>
  );
};

export default Contact;
