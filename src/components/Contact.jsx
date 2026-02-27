import React from 'react';
import "./index.css"
import { FaEnvelope, FaInstagram, FaFacebook, FaLinkedin, FaGithub, FaThumbsUp } from 'react-icons/fa'

const Contact=()=>{
  return(
    <section id="contact" className="cnt">
      <div className="container">
        <div className="c-wrapper">
          
        
          <div className="left_contact">
            <h1 className="c_title">Get in Touch</h1>
            <h3 className="c_para">I'd like to hear from you!</h3>
            <p className="c_para2">
              If you have any inquiries or just want to say hi, <br />
              please use the contact form!
            </p>

            <div className="c_info">
              <FaEnvelope className="c_email" />
              <a href="mailto:abhilipsa481@gmail.com" className="line">abhilipsa481@gmail.com</a>
            </div>

            <div className="c_info">
              <FaThumbsUp className="c_email" />
              <div className="c_icons">
                <a href="#"><FaInstagram /></a>
        
                <a href="#"><FaLinkedin /></a>
                <a href="#"><FaGithub /></a>
              </div>
            </div>
          </div>

    
          <div className="right_contact">
            <form className="c-f">
              <div className="c-flex">
                <div className="c-field">
                  <label>First Name</label>
                  <input type="text" />
                </div>
                <div className="c-field">
                  <label>Last Name</label>
                  <input type="text" />
                </div>
              </div>

              <div className="c-field full">
                <label>Email *</label>
                <input type="email" required />
              </div>

              <div className="c-field full">
                <label>Message</label>
                <textarea rows="5"></textarea>
              </div>

              <button type="submit" className="contact_btn">Send</button>
            </form>
          </div>

        </div>
      </div>
    </section>
  )
}

export default Contact