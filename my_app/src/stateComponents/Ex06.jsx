import { useState } from "react";

function  Exstate06(){
    const [size, setSize] = useState(0)
    return(
        <>
        <button onClick={()=>{setSize(size+5)}}>🙌 크게</button>
        <p style={{fontSize: 10 + size}}>커지는 글씨!</p>
        </>
    )
}
export default Exstate06