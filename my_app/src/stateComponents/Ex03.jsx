import { useState } from "react";
// onChange = '이용'
// element.target.value(e.target.value) => input값을 가져올 수 있음
function  Ex03(){
    const [color, setColor] = useState('red')
    return(
        <>
        <div style={{backgroundColor: color}}>
        <button onClick={()=>{setColor(color == 'red' ? 'blue' : 'red' )}}>색변경</button>
        </div>
        </>
    )
}


export default Ex03