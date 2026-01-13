export function FormTitle({isOpen, title, setIsOpen}) {
    return(
        <div className="dropDown"  onClick={() => setIsOpen(!isOpen)} style={{ cursor: "pointer" }}>
                <h3 style={{ fontFamily: "NotoSans-Bold, sans-serif" }}>{title}</h3>
                <i className={`fa-solid ${isOpen ? "fa-caret-up" : "fa-caret-down"}`}></i>
        </div>
    )
}