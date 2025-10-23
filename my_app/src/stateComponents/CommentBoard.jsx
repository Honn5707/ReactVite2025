import { useState } from "react";
import './CommentBoard.css'

function CommentItem({comment, setComment, index}){
    return(
        <>

            <p>{comment[index].text}</p>
            <div>
            <a onClick={()=>{
                        comment[index].like += 1
                        setComment([...comment])
                     }}>👍 {comment[index].like}</a>

            <button onClick={()=>{
                        comment.splice(index,1)
                        setComment([...comment])
                     }}>
                    삭제
             </button>
             </div>
        </>
    )    
}

export default function CommentList(){
    const [comment, setComment] = useState([
        {id:0, text: '리액트 재밌어요!', like:0},
        {id:1, text: 'useState 너무 신기해요', like:0}
    ])
    // usestate _> 함수형 변수 f() >> 변수
    const [commentInput, setCommentInput] = useState('')
 


    return(
        <>
        <header> 📝 댓글 게시판 </header>
        <div className="container">
        
            <div>
        <input placeholder="댓글 입력" value={commentInput} onChange={(e)=>{setCommentInput(e.target.value)}} />      
             <button onClick={()=>{   
            let rescomment = []
            rescomment = [...comment]
            rescomment.unshift({text:commentInput, like:0})
            setComment(rescomment)
            setCommentInput('')
        }} >추가</button>
        </div>
     



        <ul style={{listStyle: 'none'}}>
            {comment.map((item,i) => (
                <li key={i}>
                    <CommentItem  comment = {comment} setComment = {setComment} index = {i}/>  
                </li>
            ))}
        </ul>
        </div>
        
    
        </>
    )
}