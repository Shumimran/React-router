import React, { useState } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'

const Header = () => {
const navigate = useNavigate();

const {pathname}= useLocation();
// const [currentActive, setCurrentActive]= useState();


const navigateToHome = ()=>{
  // setCurrentActive("/")
  navigate("/")
}
const navigateToLogin = ()=>{
  // setCurrentActive("/login")
  navigate("/login")
}
const navigateToRegister = ()=>{
  // setCurrentActive("/register")
  navigate("/register")
}
const navigateToPosts = ()=>{
  // setCurrentActive("/posts")
  navigate("/posts")
}

  return (
    <div className='Header-main'>
      <div>
        <h1 className='logo'>React Router</h1>
      </div>
      <div>
      <ul className='header'>
        <li 
        className={pathname === "/" ? "header-active": ""}
        onClick={navigateToHome}
        >Home</li>
        <li 
        className={pathname === "/login" ? "header-active": ""}
        onClick={navigateToLogin}>Login</li>
        <li 
        className={pathname === "/posts" ? "header-active": ""}
        onClick={navigateToPosts}>Posts</li>
        <li 
        className= {pathname === "/register" ? "header-active": ""}
        onClick={navigateToRegister}>Register</li>
      </ul>
      </div>
      <div></div>
    </div>
  )
}

export default Header