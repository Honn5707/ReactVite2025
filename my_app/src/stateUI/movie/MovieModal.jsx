export default function MovieModal(props){
    
    return(
        <>
        {props.modalTrue && ( 
        <div style={{width:'1200px', height:'700px', border: '1px solid black', position:"absolute", left:'15%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent:'center',fontSize:'30px', bottom:'10%', textAlign:'center', backgroundColor:'white'}} className="modal">
            <h3>{props.list[props.i].name}</h3>
            <p>{props.list[props.i].info}</p>
            <button onClick={()=>{props.setModalTrue(false)}}>닫기</button>
         </div>
            )
        }
       
        </>
    )
    
}