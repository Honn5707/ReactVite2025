import { useState } from "react";

export default function Exstate14(){
    const [date, setDate] = useState(new Date().toLocaleTimeString())
    return(
        <>
        
        <p>{date}</p>
        <button onClick={()=>{setDate(new Date().toLocaleTimeString())}}>갱신</button>
        </>
    )
}