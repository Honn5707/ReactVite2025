
//부모 컴포넌트
function Parent02(){
    return <Welcome name = '길동'/>
            
    
}

function Welcome(props){
    return <h1>안녕하세요. {props.name}님</h1>
}
export default Parent02