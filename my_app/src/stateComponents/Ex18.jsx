import { useState } from "react";

function Child18(props){
    return(
        <>
        <p> 값: {props.count}</p>
        </>
    )
}

export default function Exstate18(){

    const [number, setNumber] = useState(0);
    return(
        <>
        <Child18 count = {number}/> 

        <button onClick={()=>  setNumber(number+1)}>
         +1
         </button>
         </>
    )

    
}

