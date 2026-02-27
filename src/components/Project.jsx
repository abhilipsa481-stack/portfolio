import React, { useRef } from 'react';
import "./index.css"
import MYN from "../assets/myntra.jpeg" 
import SPX from "../assets/thirdvideo.mp4" 
import ECO from "../assets/ecommerce.jpg" 

const Projects=()=>{
  return(
    <section id="projects" className="proj">
      <div className="container">
        <div className="text_center">
          <h2 className="p_title">My Projects</h2>
          <div className="p-l mx-auto"></div>
        </div>

        
        <div className="p_row">
          <Box type="i" src={MYN} h="Myntra" d="UI Clone" />
          <Box type="v" src={SPX} h="SpaceX" d="Video Project" />
          <Box type="i" src={ECO} h="E-Comm" d="Full Stack" />
        </div>

      </div>
    </section>
  )
}

const Box=({ type, src, h, d })=>{
  const vRef = useRef(null)
  const play = () => {
    if (type === "v" && vRef.current) {
      vRef.current.paused ? vRef.current.play() : vRef.current.pause();
    }
  }

  return (
    <div className="p-c" onClick={play}>
      {type === "v" ? (
        <video ref={vRef} src={src} loop muted className="p-m" />
      ) : (
        <img src={src} alt="p" className="p-m" />
      )}
      <div className="p-o">
        <h4>{h}</h4>
        <p>{d}</p>
      </div>
    </div>
  )
}

export default Projects