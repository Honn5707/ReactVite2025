import { useState } from "react";
import Alert from "../propsComponents/props06";

export default function Exstate10(){
    const [number, setNumber] = useState(0)
    function a(){
        alert('a')
             return(number)}
    return(
        <div>
        <button onClick={()=>{setNumber(number>0? number-1:a())}}>-</button>
         <p>{number}</p>
        <button onClick={()=>{setNumber(number<10? number+1:number)}}>+</button>
        </div>
    )
}