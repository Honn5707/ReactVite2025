import { useState } from "react";

export default function Blog(){
    const [posts, setPosts] = useState(['남자코트 추천','강남 우동맛집','파이썬독학']);
    const [likes, setLikes] = useState([0,0,0])
    const [inputValue, setInputValue] = useState('')


    return(
        <>
        <header style={{width: '100vh', height: '60px', backgroundColor: 'blue'}}>블로그</header>
        <ul style={{listStyle: 'none'}}>
            {posts.map((item, i) => (

                <li key={i}>
                    <p>{item} <a style={{}} onClick={()=>{
                        console.log(likes[i])
                        likes[i] = likes[i]+1
                        setLikes([...likes])}}>👍</a> {likes[i]}</p>
                    <p>{new Date().getMonth()+1}월{new Date().getDate()}일 발생</p>
                    <button onClick={()=>{
                        posts.splice(i,1)
                        likes.splice(i,1)
                        setPosts([...posts])
                        }}>삭제</button>
                </li>
            ))}
        </ul>

        <input value={inputValue} onChange={(e)=>{setInputValue(e.target.value)}} />
         <button onClick={()=>{
            setPosts([...posts, inputValue])
            setLikes([...likes, 0])
        }} >글 발행</button>
        </>
    )
}