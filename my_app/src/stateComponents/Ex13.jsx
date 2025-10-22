import { useState } from "react";

export default function Exstate13(){
    const [text, setText] = useState('')
    return(
        <>
        <input value= {text} onChange={(e) => {setText(e.target.value)} }/>
        <button onClick={()=>{setText('')}}>리셋</button>
        <p>{text}</p>
        </>
    )
}