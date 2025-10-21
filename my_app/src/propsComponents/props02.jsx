function UserCard(a){
    return(
        <>
    <div className="card">
    <p>이름 : {a.name}</p>
    <p>나이 : {a.age} </p>
    <p>도시 : {a.city}</p>
    </div>
    </>
    )
}

export default UserCard