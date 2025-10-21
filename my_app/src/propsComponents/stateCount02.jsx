// 한번에 함수생성하면서 Export 까지
//useState() 훅(hook)를 import한다.
import React,{useState} from 'react'
export default function Counter02(){
    // useState를 이용하여 변수 지정
    // const [이름, set이름] = useState(초기값)
    const [count, setCount] = useState(0) // 초기값  0지정

    let countPlus = () => {
        setCount(count+1)
    }
    return(
        <>
            <div>
                <p>카운트: {count}</p>
                <button onClick={countPlus}> 증가 </button>
            </div>
        </>
    )

}