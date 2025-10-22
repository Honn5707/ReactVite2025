import { useState } from "react";
// onChange = '이용'
// element.target.value(e.target.value) => input값을 가져올 수 있음
function  Ex02(){
    const [message, setMessage] = useState('')
    return(
        <>
        <p>{message}</p>
        <input onChange={(values)=>{setMessage(values.target.value)}}>
        </input>
        </>
    )
}
export default Ex02