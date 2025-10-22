import { useState } from "react";

export default function Exstate09(){
    const [number, setNumber] = useState(0)
    return(
        <>
        <p>{number}</p>
        <button onClick={()=>{setNumber(number+1)}}>+</button>
        <p>{number%2?'홀수입니다':'짝수입니다'}</p>
        </>
    )
}