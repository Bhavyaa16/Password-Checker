import { useState } from 'react'
import NameBox from './Components/NameBox'
import PasswordBox from './Components/PasswordBox'
import SubmitButton from './Components/SubmitButton'
import UserList from './Components/UserList'
function App() {
  const [name,setName]=useState("");
  const [pass,setPass]=useState("");
  const [rules,setRules]=useState({
    length:false,upper:false,lower:false,specialChar:false
  });
  const [users,setUsers]=useState([]);
  function checkPassword(pwd){
    setRules({
      length:pwd.length>=8,
      upper:/[A-Z]/.test(pwd),
      lower:/[a-z]/.test(pwd),
      specialChar:/[^0-9a-zA-Z]/.test(pwd),

    })
  }
  const isValid=rules.length&&rules.upper&&rules.lower&&rules.specialChar;

  function handleSubmit(){
    if(!isValid||name.trim()==="") return ;
    const newUser={
      name,password:pass
    };
    setUsers([...users,newUser]);

    setName("");
    setPass("");
    setRules({
      length:false,upper:false,lower:false,specialChar:false,
    });
  }
  return (
    <>
      <h1>Sign Up</h1>
      <hr></hr>
      <NameBox name={name} setName={setName}></NameBox>
      <PasswordBox pass={pass} setPass={setPass} checkPassword={checkPassword} rules={rules}></PasswordBox>
      <hr></hr>
      <SubmitButton isValid={isValid} handleSubmit={handleSubmit}></SubmitButton>
      <UserList users={users}></UserList>
    </>
  )
}

export default App
