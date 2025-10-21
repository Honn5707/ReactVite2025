function Alert({type, message}){
      const color = type == 'error' ? 'red' : type == 'success' ? 'green' : 'blue'

    return(
      
        <div>
        <button style={{backgroundColor: color}} > {message}</button>
        </div>
    )
}

export default Alert