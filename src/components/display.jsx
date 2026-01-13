import { useState } from 'react'
import defaultPhoto from '../assets/photo.jpg'
import { EducationInfo } from './education'
import { DisplayEducation_Experience } from './education_experience'
import { AtsBody } from './atsBody'


function uploadImage(e) {
    console.log('object');
    const imageModal = document.createElement('div')
    const output = document.getElementById('output')
    imageModal.setAttribute('id', 'imageModal')
    const input = document.createElement('input')
    input.setAttribute('type', 'file')
    input.setAttribute('accept', 'image/*');
    imageModal.append(input)
    document.body.append(imageModal)
    // document.body.style.backgroundColor = 'rgba(0, 0, 0, 0.3) !important'
    // output.style.backgroundColor = 'rgba(0, 0, 0, 0.3)'
    input.addEventListener('change', (e)=>{
        const file = e.target.files[0]
        if (file) {
          const url = URL.createObjectURL(file);
          profilePhoto.src = url;
          imageModal.style.display = 'none'
        }
    })
}

export function Display({name, role, email, contact, address , educationInfo, aboutMe, skills, work}){
    return(
        <>
        <div id="output" >
            <div className="side">
                <div className="card">
                <img src={defaultPhoto} alt=""  id="profilePhoto"  />
                <div className="uploadPhoto" onClick={()=> uploadImage()}></div>
                <h2>{name}</h2>
                <h4>{role}</h4>
                </div>
                <div id="contact" className='sideItem'>
                    <div className='title'>
                        <i class="fa-solid fa-phone"></i>
                        <h2>Contact</h2>
                    </div>
                    <span className='sideSpan'></span>
                    <div className='contactDetails' style={{marginTop:'5px'}}>
                        <i class="fa-solid fa-phone-flip"></i>
                        {contact}
                    </div>
                    <div className='contactDetails'>
                        <i class="fa-solid fa-at"></i>
                        {email}
                    </div>
                    <div className='contactDetails'>
                        <i class="fa-solid fa-location-dot"></i>
                        {address}
                    </div>
                </div>
                <div id='aboutMe' className='sideItem'>
                    <div className="title">
                        <i class="fa-solid fa-user"></i>
                        <h2>About Me</h2>
                    </div>
                    <span className='sideSpan'></span>
                    <p className='fontLight'>{aboutMe}</p>
                </div>
                <div id="skills" className='sideItem'>
                    <div className="title">
                        <i class="fa-solid fa-briefcase"></i>
                        <h2>Skills</h2>
                    </div>
                        <span className='sideSpan'></span>
                        {skills.map((skill, index) => (
                            <div className="title" style={{marginTop:'10px'}}>
                                <i className="fa-solid fa-minus"></i>
                                <h3 key={index} style={{fontWeight:'100'}} className='fontBold'>{skill}</h3>
                            </div>
                        ))}
                </div>
            </div>
            <div id="cvBody">
                <DisplayEducation_Experience  id={"education"} title={"Education"} info={educationInfo} icon={"fa-solid fa-graduation-cap "} />
                <DisplayEducation_Experience id={"work"} title={"Work Experience"} info={work} icon={"fa-solid fa-user-tie"} />
            </div>
        </div>
        <div id='atsOutput'>
            <div id="atsHeader">
                <div id="atsName">
                    <h1 className='fontBold'>{name}</h1>
                    <h2 className="fontLight" style={{fontSize:'20px'}}>{role}</h2>
                </div>
                <div id='atsPersonal'>
                    <h4 className="fontLight">{email}</h4>
                    <hr style={{height:'20px', background:'black'}}/>
                    <h4 className="fontLight">{contact}</h4> 
                    <hr   style={{height:'20px', color:'black'}}/>
                    <h4 className="fontLight">{address}</h4>
                </div>
            </div>
            <div id="atsBody">
                <div id="atsAboutMe">
                    <h2 className='fontLight'>About Me</h2>
                    <span className="atsSpan"></span>
                    <p style={{padding:'10px 5px'}}>{aboutMe}</p>
                </div>
                <div>
                    {/* <h3>Work Experience</h3> 
                    <span className='sideSpan'></span>  */}
                    <AtsBody title={"Work Experience"} info={work}/>
                    <AtsBody title={"Education"} info={educationInfo}/>
                    <div className="atsInfo">
                        <h2 className="fontLight">Skills</h2>
                        <span className="atsSpan"></span>
                    {skills.map((skill, index) => (
                        <div className="title" style={{marginTop:'10px'}}>
                            <i className="fa-solid fa-minus"></i>
                            <h3 key={index} style={{fontWeight:'100'}}>{skill}</h3>
                        </div>
                    ))}
                    </div>
                </div>
            </div>
        </div> 
        </>
    )
}


{/* <div id="output">
            <div id="personalHeader">
                <div id="displayName">
                <h1 id="name" >
                    {name}
                </h1>
                <h3 id="role">
                    {role}
                </h3>
                </div>
                <div id="displayEmail">
                    <div>
                        <i className="fa-solid fa-envelope"></i>
                        {email}
                    </div>
                    <div>
                        <i class="fa-solid fa-phone"></i>
                        {contact}
                    </div>
                </div>
            </div>
            <div id="education">
                <h2>Education</h2>
                <span></span>
                <div>
                    <div>
                        <h3>- {school}</h3>
                        <h6>{start} - {end}</h6>
                    </div>
                    <div>
                        <h4>{degree}</h4>
                    </div>
                </div>
            </div>
        </div> */}
        