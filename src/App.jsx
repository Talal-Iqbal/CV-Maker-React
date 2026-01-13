import { useState } from 'react'
import {PersonalInfo} from './components/personal.jsx'
import {EducationInfo} from './components/education.jsx'
import { Display } from './components/display.jsx'
import { AboutMe } from './components/aboutMe.jsx'
import { Skills } from './components/skills.jsx'
import { WorkInfo } from './components/workInfo.jsx'
import { Customize } from './components/custom.jsx'
import defaultPhoto from '../src/assets/photo.jpg'



function App() {
  const [format, setFormat] = useState('simple')
  const [customize, setCustomize] = useState(false)
  // Personal
  const [name, setName] = useState("Muhammad Talal Iqbal")
  const [email, setEmail] = useState("youremail@gmail.com")
  const [role, setRole] = useState("Machine Learning Expert | Front End Web Developer")
  const [contact, setContact] = useState("+92 1234567890")
  const [address, setAddress] = useState("House Number 32 Block A")

  //Skills

  const [skills, setSkills] = useState(["React JS", "Python", "Communication Skills"])

  // Education

  const [photo, setPhoto] = useState(defaultPhoto)
  const [educationInfo, setEducationInfo] = useState([{school:"Beacon House School System", degree:"Matriculation", start:"2024-09-01", end:"", achievments: `Member ACM.
    Head IMecHe`}, {school:"Ghulam Ishaq Khan University", degree:"Bachelors in Artificial Intelligence", start:"2024-09-01", end:"", achievments: `Served in Student Council.
Board Topper`}])

  // Profile
  const [aboutMe, setAboutMe] = useState("Aspiring front-end developer with strong skills in HTML, CSS, and JavaScript, focused on building responsive and user-friendly web-interfaces. Enthusiastic about collaborating with teams, learning modern technologies, and contributing to real-world projects.")

  // Work
  const [work, setWork] = useState([{institution:"Programmers Force", position:"Web Developer", start:"2024-09-01", end:"", type:"Full Time Job", achievments:`Created Responsive and Dynamic webpages
MERN Stack development`}])

  function showATS() {
    const ats = document.getElementById('atsOutput')
    const simple = document.getElementById('output')
    ats.style.display = 'flex'
    simple.style.display = 'none'
    console.log(ats);
  }
  function showSimple() {
    const simple = document.getElementById('output')
    const ats = document.getElementById('atsOutput')
    ats.style.display = 'none'
    simple.style.display = 'flex'
    console.log(simple);
  }
  return (
    <>
    <div id="header">
      {/* <h1>CV Maker</h1>
       */}
    </div>
    <div id="contentBody">
      <div id="forms">
        <div id="format">
          <h3 onClick={() =>{ showSimple()
          setCustomize(false)}
          } className='formatButtons'>Simple</h3>
          <h3 onClick={() =>{ showATS()
            setCustomize(true)}
          // } className='formatButtons'>Custom</h3>
          // <h3 onClick={() =>{ showATS()
          // setCustomize(false)}
          } className='formatButtons'>ATS Format</h3>
        </div>
        {customize &&(
          <Customize/>
        )}
          <PersonalInfo name={name} role={role} email={email} contact={contact} address={address} setName={setName} setRole={setRole} setEmail={setEmail} setContact={setContact} setAddress={setAddress} />
          <AboutMe  aboutMe={aboutMe} setAboutMe={setAboutMe}/>
          <Skills skills={skills} setSkills={setSkills}/>
          <EducationInfo educationInfo={educationInfo} setEducationInfo={setEducationInfo} />
          < WorkInfo work={work} setWork={setWork} />
        </div>
        <Display name={name} role={role} email={email} contact={contact} address={address} educationInfo={educationInfo} aboutMe={aboutMe} skills={skills} work={work}/>
    </div>
 
    </>
  )
}

export default App
