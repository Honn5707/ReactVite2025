import { useState } from "react";
import ProductList from './ProductList';
import CartModal from "./CartModal";


export default function ShopApp(){
    const [modalIndex, setModalIndex] = useState(0)
    const [modalTrue, setModalTrue] = useState(false)
    const [list, setList] = useState([
        {id:0, name: '노트북', price: 1200000 },
        {id:1, name: '마우스', price: 25000 },
        {id:2, name: '키보드', price: 50000 }
    ]) 
    const [cart, setCart] = useState([])
    const [cartCount, setCartCount] = useState([])

    return(
     <>
        <h1>쇼핑몰 🛒</h1>

        <button onClick={()=>{console.log(cart); setModalTrue(true)}}>장바구니 보기</button>
        
        <ProductList list = {list} setList = {setList} setModalIndex = {setModalIndex} cart = {cart} setCart={setCart} cartCount ={cartCount} setCartCount = {setCartCount} />
       <CartModal setModalTrue={setModalTrue} modalTrue={modalTrue} list ={list} i = {modalIndex}  cart ={cart}/>
    </>
    )


}