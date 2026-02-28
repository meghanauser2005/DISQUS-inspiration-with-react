import React from 'react'
import Landing from './Disqus/Landing'
import Com from './Disqus/Com'
import { Routes,Route } from 'react-router-dom'
import Header from './Disqus/Header'
import Step1 from './Disqus/Step1'

const App = () => {
  return (
    <div>
      <Header/>
    {/* <Landing/> */}
    <Routes>
      <Route path='/' element={<Step1/>} />
        <Route path='/comments' element={<Com/>}/>
      </Routes>
      
    </div>
  )
}

export default App
