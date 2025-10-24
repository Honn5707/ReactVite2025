

export default function ProductItem(props){

    return(
        <>

        <p>{props.list[props.i].name}</p>
        <button style={{cursor:"pointer"}} 
            onClick={(e)=>{
                let rescart = [...props.cart]
                
    
               
                rescart.push({id: props.list[props.i].id, count: 0});
                props.setCartCount([...props.cartCount, props.list[props.i].id])
                props.setCart(rescart)
                
                
        
            }}>담기</button>
   
        </>
    )
}