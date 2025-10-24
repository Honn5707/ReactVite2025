

export default function MovieItem(props){

    return(
        <>

        <p>{props.list[props.i].name}</p>
        <a style={{cursor:"pointer"}} onClick={()=>{
            props.setModalIndex(props.i)
            props.setModalTrue(true)
            
            }}>상세보기</a>
   
        </>
    )
}