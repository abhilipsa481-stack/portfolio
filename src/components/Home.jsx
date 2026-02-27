import "./index.css"
import backgroundImage from "../assets/bakgroundimage.jpeg"; 
import { FaGithub, FaLinkedinIn, FaInstagram } from 'react-icons/fa';

const Home=()=>{
  return(
    <section 
      className="hero-container" 
      style={{ 
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url(${backgroundImage})` 
      }}
    >
      <div className="hero-content">
        <h1>WELCOME MY PORTFOLIO</h1>
        <p className="sub-text">I'am Passionate Webdeveloper<span className="cursor">|</span></p>
        <div className="social-icons">
          <a href="https://github.com" target="_blank" rel="noreferrer" className="icon"><FaGithub /></a>
          <a href="https://www.linkedin.com/in/abhilipsa-baral-887021280?utm_source=share_via&utm_content=profile&utm_medium=member_android" target="_blank" rel="noreferrer" className="icon"><FaLinkedinIn /></a>
          <a href="https://www.instagram.com/g_u_l_u.2005?igsh=YjJpYmlsNWNjaHE=" target="_blank" rel="noreferrer" className="icon"><FaInstagram /></a>
        </div>
        <a href="/my-cv.pdf" download="My_CV.pdf" className="download-link">
            <button className="download-btn">DOWNLOAD CV</button>
        </a>
      </div>
    </section>
  )
}

export default Home
