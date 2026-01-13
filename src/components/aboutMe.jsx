import { useState } from 'react';

export  function AboutMe({aboutMe, setAboutMe}) {
    const [isOpen, setIsOpen] = useState(open);
    return(
        <div id="aboutMeSection">
            <div className="dropDown"  onClick={() => setIsOpen(!isOpen)} style={{ cursor: "pointer" }}>
                <h3 style={{ fontFamily: "NotoSans-Bold, sans-serif" }}>My Profile</h3>
                <i className={`fa-solid ${isOpen ? "fa-caret-up" : "fa-caret-down"}`}></i>
            </div>
        {isOpen && (
            <>
            <div className='section'>
            <textarea name="" value={aboutMe} onChange={(e) => setAboutMe(e.target.value)} rows={5} cols={30} id="" className='textarea input'></textarea>
            </div>
        </>
        )} 
        </div>
    )
}