import { useState } from "react";

export default function Blog(){
    const [posts, setPosts] = useState(['남자코트 추천','강남 우동맛집','파이썬독학']);
    const [likes, setLikes] = useState([0,0,0])
    const [inputValue, setInputValue] = useState('')
    // 모달 창이 안보이는 상태를 false로 지정
    const[modalOpen, setModalOpen] = useState(false);
    // 선택된 글의 인덱스 지정
    const[selectedIndex, setSelectedIndex] = useState(null);

    return(
        <>
        <header>블로그</header>
        <ul style={{listStyle: 'none'}}>
            {posts.map((item, i) => (

                <li key={i}>
                    <p onClick={()=>{setModalOpen(true); setSelectedIndex(i);}}>{item} 
                        <a style={{}} onClick={()=>{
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
        {/* 자식 modal 데이터 보내기 */}
        {/* 글제목, 글 인덱스, 모달닫기함수, color */}
        {modalOpen && <Modal 
        color = {'lightgray'}
        title = {posts}
        setPosts = {setPosts}
        index={selectedIndex}
        onClose ={() => setModalOpen(false)}
        />}
        </>
    )
}

//자식 컴포넌트 Modal
function Modal(props){
    //update함수 필요
    //update조건 -> 얕은복사필요 
    // 1. props.title를 얕은 복사한다.
    // let titleCopy = [...props.title]
    // 2. prompt('새 제목을 입력하세요",~~)
    // titlecopy[props.index] = prompt("새 제목을 입력하세요", titleCopy[..])
    // 3. titleCopy[props.index] => titleCopy[0] => 남자 코트 추천
    // 4. 수정 한 글 제목을 update 해야 함
    //   props.setPosts(titleCopy)

    const update = () => {
        let titleCopy = [...props.title]
        titleCopy[props.index] = prompt('새 글 제목을 입력하세요', titleCopy[props.index] || props.title[props.index])
        props.setPosts(titleCopy)
    }
    return(
        <>
            <div className="modal" style={{backgroundColor: props.color}}>
                <h4>{props.title[props.index]}</h4>
                <p>날짜 : 11월 1일</p>
                <p>상세내용 : 여기에 내용을 넣어 보세요</p>
                <button onClick={update}>글수정</button>
                <button onClick={props.onClose}>닫기</button>
            </div>
        </>
    )
}