export function DisplayExisitng({items, editItem, removeItem}){
    return(
        <>
        <div id="existing">
        {items.map((item, index) => (
            
            <div key={index} className="existingItem">
                {item}
                <div className='icons'>
                    <i className="fa-solid fa-pen" onClick={()=> editItem(index)}></i>
                    <i className="fa-solid fa-trash" onClick={() => removeItem(index)}></i>
                </div>
            </div>
        ))}
        </div>
        </>
    )
}