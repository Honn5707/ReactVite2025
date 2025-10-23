import { useState } from "react";
import './TodoApp.css'

function TodoItem({list, setList, i}){
     return(
        <>
                    
                    <button onClick={(e)=>{
                        list[i].complete = !(list[i].complete)
                       e.target.className =  list[i].complete ? 'complete' :'nonecomplete';
                        setList([...list])
                    }}>
                    {list[i].text} 
                    </button>
 
        </>
     )       
}
export default function TodoApp(){
    const [list, setList] = useState([
        {id:0, text:'React공부하기', complete: false},
        {id:1, text:'운동하기', complete: false},
        {id:2, text:'장보기', complete: false}
    ])


    return(
        <>

        <header> 📄 TODO LIST </header>
        <div className="container">
       
        <ul style={{listStyle: 'none'}}>
            {list.map((item,i) => (
                <li key={i}>
                   <TodoItem list={list} setList = {setList} i = {i} />
                </li>
            ))}
        </ul>

            </div>
        
    
        </>
    )
}