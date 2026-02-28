import React, { useState } from 'react'
import Header from './Header'
import Step1 from './Step1'
import Step2 from './Step2'
import Step3 from './Step3'
import Login from './Login'
import Get from './Get'
// import { Routes,Route } from 'react-router-dom'
// import Com from './Com'

const Landing = () => {
  const[showForm,setShowForm]=useState(true)
  const changeHandle=()=>{
    setShowForm(false)
  }
  const[show,setShow]=useState(true)
  const showHandle=()=>{
    setShow(false)
  }
  return (
    <div>
      
      <Header apple={changeHandle} banana={showHandle}/>
      {!showForm && <Login/>}
      {show? <Step1/>:<Get/>}
      {/* <Step1/> */}
      {/* <Routes>
        <Route path='/comments' element={<Com/>}/>
      </Routes> */}
      <Step2/>
      <Step3/>
    </div>
  )
}

export default Landing
