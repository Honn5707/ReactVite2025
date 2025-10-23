import { useState } from "react";
import './MovieReview.css'

export default function MovieReview(){
    const [reviews, setReviews] = useState([
        {id:0, title:'인셉션', comment:'꿈속의 꿈! 최고였어요',likes: 0,},
        {id:1, title:'인터스텔라', comment:'음악이 너무 웅장해요',likes: 0}
    ])
    const [nameInput, setNameInput] = useState('')
    const [commentInput, setCommentInput] = useState('')


    return(
        <>

        <header> 🎞나의 영화 리뷰🎞 </header>
        <div className="container">
            <div>
        <input placeholder="영화명 입력" value={nameInput} onChange={(e)=>{setNameInput(e.target.value)}} />
        <input placeholder="영화평 입력" value={commentInput} onChange={(e)=>{setCommentInput(e.target.value)}} />
        </div>
             <button onClick={()=>{
                
            setReviews((nameInput != '' && commentInput != '') ? [...reviews, {id:reviews.length, title:nameInput, comment:commentInput, likes: 0}]:[...reviews])
            setNameInput('')
            setCommentInput('')

        }} >등록</button>
    
     

        <ul style={{listStyle: 'none'}}>
            {reviews.map((item,i) => (
                <li key={i}>
                    <p className="title">{item.title} </p>
                    <p className="comment" >{item.comment}</p>
                    <a style={{}} onClick={()=>{
                            console.log(item.likes)
                            reviews[i].likes = reviews[i].likes+1
                            setReviews([...reviews])
                            }}>👍{item.likes}
                            
                        </a>  
                       <button onClick={()=>{
                            reviews.splice(i,1)
                            setReviews([...reviews])
                        }}>
                        삭제
                        </button>
                </li>
            ))}
        </ul>
            </div>
        
    
        </>
    )
}