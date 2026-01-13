function displayAchievments(achievments) {
  const lines = achievments.split("\n");

  return (
    <>
      {lines.map((line, i) => (
        
        <div className="title" style={{padding:'0px 20px'}}>
             {/* <i
            className="fa-solid fa-circle-check"
            style={{ color: "rgba(0, 0, 0, 0.4)", marginRight: "10px" }}
          ></i> */}
          <i
            className="fa-solid fa-minus"
            // style={{ color: "#888"}}
          ></i>
            <p key={i} className="fontLight">{line}</p>
        </div>
      ))}
    </>
  );
}
export function AtsBody({title, info}){
    return(
        <>
        <h2 className="fontLight">{title}</h2>
        <span className="atsSpan"></span>
        {info.map((item, index) => (
            <div className="atsInfo">
                <div className="atsInfoHeader">
                    <div>
                        <h3 className="fontBold">{item.degree || item.position}</h3>
                        <h4 className="fontLight">{item.school ||item.institution}</h4>
                    </div>
                    <div className="atsStartEnd">
                        <h5 className="fontLight">{item.start} - {item.end || "Present"}</h5>
                        <h5 className="fontLight">{item.type}</h5>
                    </div>
                </div>
                <div>
                    {item.achievments &&(
                            displayAchievments(item.achievments)
                            // <p>{item.achievments}</p>
                        )}
                </div>
            </div>
                // <div>
                // <p style={{fontWeight:'100', fontSize:'14px'}}>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Deleniti neque illo esse assumenda excepturi quas natus magni ex eius laboriosam!</p>
                // </div>
        ))}
        </>
    )
}