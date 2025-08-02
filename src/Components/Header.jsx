import React from 'react'
import { Navigate, useNavigate } from 'react-router-dom'

const Header = () => {
const navigate = useNavigate()

const navigateTologin =()=> navigate("/login")

  return (
    <div className='Header-main'>
      <div>
        <h1 className='logo'>React Router</h1>
      </div>
      <div>
      <ul className='header'>
        <li onClick={()=>navigate("/")}>Home</li>
        <li onClick={navigateTologin}>Login</li>
        <li onClick={()=> navigate("/posts")}>Posts</li>
        <li onClick={()=> navigate("/register")}>Register</li>
      </ul>
      </div>
      <div></div>
    </div>
  )
}

export default Header