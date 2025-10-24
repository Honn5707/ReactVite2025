import ProductItem from './ProductItem';
export default function ProductList(props){

    return(
        
        <ul>
        {props.list.map((item,i)=>(        
           <li key={i}><ProductItem setCartCount = {props.setCartCount} cart = {props.cart} setCart={props.setCart} cartCount ={props.cartCount} list={props.list} setList={props.setList} i = {i} setModalIndex= {props.setModalIndex} setModalTrue={props.setModalTrue}/></li>
        ))
        }
        </ul>
    )
}