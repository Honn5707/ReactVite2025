import { useState } from "react";

export default function Exstate11(){
    const [color, setColor] = useState('red')
    return(
        <>
        <div style={{backgroundColor: color, width: '300px', height: '300px'}}>
        <input placeholder="색을 입력해주세요. ex) pink" onChange={(e) => setColor(e.target.value)} style={{width: '300px', height: '40px'}} />
        </div>
        </>
    )
}