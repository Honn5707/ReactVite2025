// 부모 Parent04 
function Parent04(){
    // 화살표 함수 생성 sayHello() => alert 출력 (난 부모)
    const sayHello = ()=>{alert('난 부모');}
    return(
    
        <>
            <Button01 onClickEvenet={sayHello}/>        
        </>
        )
}
function Button01(prop){
    return(
        <>
            <button onClick={prop.onClickEvenet}>눌러보기</button>
        </>
    )
}

export default Parent04



//자식 Button01