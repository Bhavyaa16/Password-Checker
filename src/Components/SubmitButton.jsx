function SubmitButton(props){
    
    return (
        <>
            <button type="submit" disabled={!props.isValid} onClick={props.handleSubmit}>Submit</button>
        </>
    )
}
export default SubmitButton;