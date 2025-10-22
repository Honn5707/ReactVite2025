import { useState } from "react";

function  Exstate05(){
    const [toggle, setImg] = useState(0)
    return(
        <>
        <button onClick={()=>{setImg(toggle ? 0 : 1)}}>🙌 이미지 토글</button>
        <img src="vite.svg" style={{opacity: toggle}}/>
        </>
    )
}
export default Exstate05