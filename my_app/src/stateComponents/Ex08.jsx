import { useState } from "react";

export default function Exstate08(){
    const [type, setType] = useState(true)
    return(
        <>
        <p>{type ? '좋아요 👍':'싫어요 👎'}</p>
        <button onClick={()=>{setType(!type)}}>변경</button>
        </>
    )
}