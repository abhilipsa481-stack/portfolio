import "./index.css"
import PHOTO from "../assets/myphoto.png"; 

const About=()=>{
    return(
        <section id="about" className="aboutbox">
            <div className="leftdiv">
                <img src={PHOTO} alt="My Profile" className="my-photo" />
            </div>
            <div className="rightdiv">
                <h3 className="title">ABOUT ME</h3>
                <h1 className="text1">Hey! I am  <br />
                <span className="text">Web Developer</span>
                </h1>
                <p className="para">
                    I am a Full-Stack Web Developer with extensive experience in creating 
              modern and responsive websites. My expertise is in building high-quality 
              applications using React and Bootstrap.
                </p>
                <div className="btns">
              <button className="btn-1">LEARN MORE</button>
              <button className="btn-2">HIRE ME</button>
            </div>
            </div>

        </section>

    )
}
export default About