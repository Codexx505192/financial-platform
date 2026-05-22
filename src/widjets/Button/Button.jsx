export default function Button({children, onClick, isActive}){
    console.log("Buttom component render");
    let classes = "btn2"

    if(isActive) classes += " _active" 
    
    return(
        <button className={isActive ? "btn2_active" : "btn2"} onClick={onClick}>
         {children}
        </button>
    )
}