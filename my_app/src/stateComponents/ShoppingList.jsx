import { useState } from "react";
import './ShoppingList.css'

export default function ShoppingList(){
    const [items, setItems] = useState([
        {name: '우유', done:false},
        {name:'계란', done:false}
    ])
    const [nameInput, setNameInput] = useState('')
 


    return(
        <>

        <header> 👜 쇼핑 리스트 </header>
        <div className="container">
        
            <div>
        <input placeholder="물건 이름 입력" value={nameInput} onChange={(e)=>{setNameInput(e.target.value)}} />      
             <button onClick={()=>{
            
            let resitem = []
            resitem = [...items]
            resitem.unshift({name:nameInput, done:false})
            setItems(resitem)
            setNameInput('')

        }} >추가</button>
        </div>
     

        <ul style={{listStyle: 'none'}}>
            {items.map((item,i) => (
                <li key={i}>
                    <p className="title">{item.name}</p>
                    <div>
                    <button onClick={()=>{

                        items[i].done = !(items[i].done)
                        setItems([...items])
                    }}>
                    {items[i].done?'취소':'구매완료'}
                    </button>
                    {/* ----- */}
                    <button onClick={()=>{
                        items.splice(i,1)
                        setItems([...items])
                     }}>
                    삭제
                    </button>
                    </div>
                </li>
            ))}
        </ul>
        </div>
        
    
        </>
    )
}