import React from 'react';
import './Header.css';
import beautiful from "../../assets/logo-2.png"

function Header() {
  return (
    <header className="header">
      <div className="container">
        <nav className="navbar">
          <div className="logo">
           <a href='/'>  <img src={beautiful} alt='img' /></a>
            {/* <h1>The Beautiful Gates</h1> */}
          </div>
          <ul className="nav-links">
            <li><a href="/">Home</a></li>
            <li><a href="/about">About</a></li>
            {/* <li><a href="#menu">Menu</a></li>  */}
            <li><a href="/contact">Contact</a></li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Header;