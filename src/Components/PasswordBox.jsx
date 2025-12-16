
function PasswordBox(props){
    function handleChange(e){
        const value=e.target.value;
        props.setPass(value);
        props.checkPassword(value);

    }
    return (
        <>  
            <h3>Password:</h3>
            <input type="password" value={props.pass} placeholder="Enter your password " onChange={handleChange}></input>
            <ul>
                <li style={{color:props.rules.length?"green":"grey"}}
                >At Least 8 Characters</li>
                <li style={{color:props.rules.upper?"green":"grey"}} 
                >At Least 1 Uppercase Character</li>
                <li style={{color:props.rules.lower?"green":"grey"}}
                >At Least 1 Lowercase Character</li>
                <li style={{color:props.rules.specialChar?"green":"grey"}}
                >At Least 1 Special Characters</li>

            </ul>
        
        </>
    )
}
export default PasswordBox;