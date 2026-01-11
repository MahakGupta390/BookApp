import React from 'react'

import Home from './home/Home.jsx'
import Course from './components/Course.jsx'
import Login from './components/Login.jsx'
import SignUp from './components/SignUp.jsx'
import {Route,Routes} from "react-router-dom"

function App() {
  return (
    <>
    {/* <Home/>
    <Course/> */}
    <Routes>
      <Route path="/" element={<Home/>}></Route>
      <Route path="/course" element={<Course/>}></Route>
      <Route path="/login" element={<Login/>}></Route>
      <Route path="/signup" element={<SignUp/>}></Route>
    </Routes>
    </>
  
  )
}

export default App