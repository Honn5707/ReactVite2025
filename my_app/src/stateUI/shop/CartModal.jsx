export default function CartModal(props){


    return(
        <>
        {
        props.modalTrue && ( 
        <div style={{width:'700px', height:'700px', border: '1px solid black', position:"absolute", left:'15%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent:'center',fontSize:'30px', bottom:'10%', textAlign:'center', backgroundColor:'white'}} className="modal">
            <ul>
                {/* {
                 
                props.cart.map((item, i)=>(
                     
                ))} */}
            </ul>
            <button onClick={()=>{props.setModalTrue(false)}}>닫기</button>

         </div>
            )
        }
       
        </>
    )
    
}