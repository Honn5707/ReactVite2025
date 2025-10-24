import { useState } from "react";
import MovieItem from './MovieItem';
import MovieList from './MovieList';
import MovieModal from "./MovieModal";


export default function MovieApp(){
    const [titleInput, movieTitleInput] = useState('')
    const [infoInput, movieInfoInput] = useState('')
    const [modalIndex, setModalIndex] = useState(0)
    const [modalTrue, setModalTrue] = useState(false)
    const [list, setList] = useState([]) 

    return(
     <>
        <h1>영화 리뷰 관리 앱 🎞🎞</h1>

        <input value={titleInput} onChange={(e)=>{movieTitleInput(e.target.value)}} placeholder="영화 제목"/>
        <input value={infoInput} onChange={(e)=>{movieInfoInput(e.target.value)}} placeholder="영화 리뷰"/>
        <button onClick={()=>{
            setList(titleInput ? [...list, {name:titleInput, info:infoInput}]: list)
            movieTitleInput('')
            movieInfoInput('')
        }}>추가</button>
        
        <MovieList list = {list} setList = {setList} setModalIndex = {setModalIndex} setModalTrue = {setModalTrue}/>
       <MovieModal setModalTrue={setModalTrue} modalTrue={modalTrue} list ={list} i = {modalIndex}/>
    </>
    )


}