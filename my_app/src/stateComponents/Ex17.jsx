import { useState } from "react";

export default function Exstate17(){
    const [design, setDesign] = useState({big:false, size:15,color:'black'});
    
    return(
        <>
        <p style={{fontSize: design.size, color: design.color, transition: '0.5s'}}>변하는 글자!</p>
        <button onClick={()=>{
            setDesign(design.big?{big:false, size:15,color:'black'}:{big:true, size:30,color:'red'})
         }}>변화!</button>
        </>
    )
}