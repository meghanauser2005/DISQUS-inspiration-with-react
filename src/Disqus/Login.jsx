import React, { useState } from 'react'

const Login = () => {
    const[username,setUsername]=useState("")
    const[password,setPassword]=useState("")
    const formHandle=(e)=>{
        e.preventDefault()
        console.log(username,password)
        localStorage.setItem("wednesday",username)
    }
  return (
    <div className='tablecontainer'>
      <form onSubmit={formHandle}>
        <div>
            <h4>Username</h4>
            <input type="text" value={username} 
            onChange={(e)=>setUsername(e.target.value)}/>
        </div>
        <div>
            <h4>Password</h4>
            <input type="text" value={password} 
            onChange={(e)=>setPassword(e.target.value)}/>
        </div><br/>
        <button type="submit">submit</button>
      </form>
    </div>
  )
}

export default Login
