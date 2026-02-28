import React, { useState } from 'react'
import { FaCommentDots } from "react-icons/fa";
import { MdPoll } from "react-icons/md";
import { IoPricetags } from "react-icons/io5";
import { GrResources } from "react-icons/gr";
import { PiQuestionFill } from "react-icons/pi";
import { PiPhoneCallFill } from "react-icons/pi";
import { FaUser } from "react-icons/fa6";
import { Link } from 'react-router-dom';

const Header = ({apple,banana}) => {
  const[log,setLog]=useState(false)
  const[showlog,setShowlog]=useState("Login")
  const logHandle=()=>{
    setLog(true)
    setShowlog("")
    apple()
  }
  const[get,setGet]=useState(false)
  const[showGet,setShowGet]=useState("Get Started")
  const getHandle=()=>{
    setGet(true)
    setShowGet("started")
    banana()
  }
  const[user,setUser]=useState(localStorage.getItem("wednesday"))
  const logout=()=>{
    localStorage.removeItem("wednesday")
  }
  return (
    <div className="">
      <div className='header'>
      <br/>
      <Link to='/' ><h1>DISQUS</h1></Link>
      <div className='menu'>
        <FaCommentDots className='symbol'/>
        <Link to="/comments"><h4>Comments</h4></Link>
        <MdPoll className='poll'/>
      <h4>Polls</h4>
      <IoPricetags className='price' />
      <h4>Pricing</h4>
      <GrResources className='res'/>
      <h4>Resources</h4>
      <PiQuestionFill className='about'/>
      <h4>About</h4>
      <PiPhoneCallFill className='contact'/>
      <h4>Contact Us</h4>
      <h4 onClick={logHandle}>{showlog}</h4>
      <FaUser className='pers'/>
      <h4>User {user}</h4>
      <h4 onClick={logout}>logout</h4>
      </div>
      <h5 className='end' onClick={getHandle}>{showGet}</h5>
      
    </div>
    </div>
  )
}

export default Header
