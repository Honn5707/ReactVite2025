import { useState } from "react";
import './Student.css'

function StudentCard({student, setStudent, i}){
     return(
        <>
         <p className="title">{student[i].name} </p>
         <a style={{opacity: `${student[i].score >= 90 ? 1:0}`} }>우수</a>
         <div>
                    <button onClick={()=>{
                            student[i].score-= 10
                            student[i].score = student[i].score < 0 ? student[i].score = 0 : student[i].score 
                            setStudent([...student])
                        }}>
                        -10점
                        </button>
                    <p className="score" >점수: {student[i].score}</p>
                       <button onClick={()=>{

                            student[i].score+= 10
                            student[i].score = student[i].score > 100 ? student[i].score = 100 : student[i].score 
                            setStudent([...student])
                        }}>
                        +10점
                        </button>
            </div>
        </>
     )       
}
export default function StudentManager(){
    const [student, setStudent] = useState([
        {id:0, name:'김철수', score: 85},
        {id:1, name:'이영희', score: 92},
        {id:2, name:'박민수', score: 78}
    ])


    return(
        <>

        <header> 📕학생 점수 관리 시스템 </header>
        <div className="container">
       
        <ul style={{listStyle: 'none'}}>
            {student.map((item,i) => (
                <li key={i}>
                   <StudentCard student={student} setStudent = {setStudent} i = {i} />
                </li>
            ))}
        </ul>

            </div>
        
    
        </>
    )
}