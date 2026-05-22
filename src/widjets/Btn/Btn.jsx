export default function Btn({children, sActive}){
     let classes = "btn2"

    if(sActive) classes += " _active" 

    return(
        <button  className={sActive ? "btn11_actv" : "btn11"}>
            {children}
        </button>
    )
}