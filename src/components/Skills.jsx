import "./index.css"
import PIC from "../assets/myphoto.png";
import { FaHtml5, FaCss3Alt, FaJs, FaJava, FaGithub, FaDatabase } from 'react-icons/fa'
import { SiCplusplus, SiC } from 'react-icons/si'

const Skills=()=>{
  return(
    <section id="skills" className="skil">
      <div className="container1">
        <div className="text-center mb-4">
          <img src={PIC} alt="Me" className="s_para mb-2" />
          <h2 className="s_head">What I Do</h2>

        </div>

        <div className="mainlist">
        <div className="skil1">
          <p className="skl">Frontend</p>
          <div className="rowg-2">
            <SmallBox Icon={FaHtml5} name="HTML5" col="#e34f26" />
            <SmallBox Icon={FaCss3Alt} name="CSS3" col="#1572b6" />
            <SmallBox Icon={FaJs} name="JS" col="#f7df1e" />
          </div>
        </div>

        <div className="skil1">
          <p className="skl">Languages</p>
          <div className="rowg-2">
            <SmallBox Icon={FaJava} name="Java" col="#f89820" />
            <SmallBox Icon={SiC} name="C" col="#00599c" />
            <SmallBox Icon={SiCplusplus} name="C++" col="#659ad2" />
          </div>
        </div>

        <div className="skil1">
          <p className="skl">Tools & DB</p>
          <div className="rowg-2">
            <SmallBox Icon={FaDatabase} name="SQL" col="#4479a1" />
            <SmallBox Icon={FaGithub} name="Git" col="#fff" />
          </div>
        </div>
        </div>

      </div>
    </section>
  )
}

const SmallBox=({ Icon, name, col })=>(
  <div className="col">
    <div className="s_icon">
      <Icon size={20} color={col} />
      <span className="sname">{name}</span>
    </div>
  </div>
)

export default Skills