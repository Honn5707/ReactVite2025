import { useState } from "react";

export default function Exstate07(){
    const [color, setColor] = useState('red')
    return(
        <>
        <div style={{backgroundColor: color, width: '200px', height: '200px'}}></div>
        <button onClick={()=>{setColor(color=="red"?'green':color=='green'? 'blue': 'red')}}>다음 색상</button>
        </>
    )
}