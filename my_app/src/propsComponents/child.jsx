// 서로 다른 파일에 존재하더라도 props로 가져오기 가능
function Child(props){
    return(
        <>
          <h2>안녕하세요~{props.name}님</h2>
        </>
    )
}
export default Child