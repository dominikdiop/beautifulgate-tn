import React from 'react'
import "./Navbar.css"
import logo from "../assets/logo-2.png"

const Navbar = () => {
  return (
   <nav className="navbar">
<div className="navbar-left">
<img src={logo} alt="Logo" className="navbar-logo" />
</div>


<div className="navbar-right">
{/* <button className="navbar-btn">Menu</button>
<button className="navbar-btn">Cart 0</button> */}
</div>
</nav>
  )
}

export default Navbar
