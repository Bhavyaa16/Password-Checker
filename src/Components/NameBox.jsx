
function NameBox(props){
    
    return (
        <>  
            <h3>Name:</h3>
            <input type="text" value={props.name} placeholder="Enter your name " onChange={e=>props.setName(e.target.value)}></input>
        </>
    )
}
export default NameBox;