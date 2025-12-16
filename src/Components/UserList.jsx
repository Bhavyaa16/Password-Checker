function UserList(props){
    return (
        <>  
            <hr />
            <h3>Submitted Users</h3>
            {props.users.length===0&&<p>No Users yet</p>}
            <ul>
                {props.users.map((user,index)=>(
                    <li key={index}>
                        <strong>{user.name}</strong>----{user.password}
                    </li>
                ))}

            </ul>
        
        
        </>
    )
}
export default UserList;