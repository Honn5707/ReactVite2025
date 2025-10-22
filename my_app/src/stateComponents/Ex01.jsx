import { useState } from "react";

function  Ex01(){
    const [message, setMessage] = useState('안녕하세요')
    return(
        <>
        <button onClick={() => { setMessage(message == 'Hello' ? '안녕하세요' : 'Hello')}}>
            {message} 
        </button>
        </>
    )
}
export default Ex01