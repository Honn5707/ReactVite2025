import { useState } from "react";

export default function Modalchange(){
    const [isOpen, setIsOpen] = useState(false)

    return(
        <>
            <div>
                <button onClick={()=>setIsOpen(true)}>모달 열기</button>
                {isOpen && <div>모달 내용</div>}
                {isOpen && <button onClick={()=> setIsOpen(false)}>닫기</button>}
            </div>
        </>
    )
}