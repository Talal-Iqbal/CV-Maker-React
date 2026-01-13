import { useState } from 'react'
import defaultPhoto from '../assets/photo.jpg'
import { EducationInfo } from './education'
import { DisplayEducation_Experience } from './education_experience'

export function Simple({name, role, email, contact, address , educationInfo, aboutMe, skills, work}) {
    return(
        <>
        <div id="output" >
                    <div className="side">
                        <div className="card">
                        <img src={defaultPhoto} alt=""  id={"profilePhoto"} />
                        <div className="uploadPhoto">
                        </div>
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
                            <p>{aboutMe}</p>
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
                                        <h3 key={index} style={{fontWeight:'100'}}>{skill}</h3>
                                    </div>
                                ))}
                        </div>
                    </div>
                    <div id="cvBody">
                        <DisplayEducation_Experience  id={"education"} title={"Education"} info={educationInfo} icon={"fa-solid fa-graduation-cap "} />
                        <DisplayEducation_Experience id={"work"} title={"Work Experience"} info={work} icon={"fa-solid fa-user-tie"} />
                    </div>
                </div>
        </>
    )
}