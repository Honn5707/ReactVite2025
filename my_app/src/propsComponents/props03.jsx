function Product({name,price}){
    return(
        <>
    <div className="card">
    <h2>{name}</h2>
    <p>가격: {price.toLocaleString()}</p>
    </div>
    </>
    )
}

export default Product