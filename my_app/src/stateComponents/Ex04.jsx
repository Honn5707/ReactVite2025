import { useState } from "react";
// onChange = '이용'
// element.target.value(e.target.value) => input값을 가져올 수 있음
function  Exstate04(){
    const [count, setCount] = useState(0)
    return(
        <>
        <p>🙌 {count}</p>
        <button onClick={()=>{setCount(count+1)}}>좋아요</button>
        </>
    )
}
export default Exstate04