import MovieItem from './MovieItem';
export default function MovieList(props){

    return(
        
        <ul>
        {props.list.map((item,i)=>(        
           <li key={i}><MovieItem list={props.list} setList={props.setList} i = {i} setModalIndex= {props.setModalIndex} setModalTrue={props.setModalTrue}/></li>
        ))
        }
        </ul>
    )
}