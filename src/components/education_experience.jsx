function displayAchievments(achievments) {
  const lines = achievments.split("\n");

  return (
    <>
      {lines.map((line, i) => (
        
        <div className="title" style={{padding:'0px 20px'}}>
          <i className="fa-solid fa-caret-right" style={{ color: "#888"}}></i>
          <p key={i} className="fontLight">{line}</p>
        </div>
      ))}
    </>
  );
}
export function DisplayEducation_Experience({id, title, info, icon}){
    return(
        <>
        <div id={id}>
            <div className='title'>
                <i className={icon}></i>
                <h2>{title}</h2>
            </div>
                <span className='sideSpan'></span>
              {info.map((item, index) => (
                <>
                <div className="educationItem">
                        <div className="title">
                            <i className="fa-solid fa-minus"></i>
                            <h3 style={{fontWeight:'100', fontSize:'22px'}} className="fontBold">{item.degree || item.position}</h3>
                            {item.type && (
                                <h5 style={{fontWeight:'100'}} className="fontLight">{item.type}</h5>
                            )}
                        </div>
                        <div className="title">
                            <h4 style={{fontWeight:'100', fontSize:"18px"}} className="fontBold">{item.school ||item.institution}</h4>
                            
                            <h5 style={{fontWeight:'500'}} className="fontLight">{item.start} - {item.end || "Present"}</h5>
                        </div>

                        {item.achievments &&(
                            displayAchievments(item.achievments)
                            // <p>{item.achievments}</p>
                        )}
                        {/* {item.achievments && displayAchievments(item.achievments)} */}
                </div>
                </>
            ))}
        </div>
        </>
    )
}