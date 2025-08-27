import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import './Navbar.css';
import logo from './assets/logo-1.jpg';

const Navbar = () => {
  const [showNav, setShowNav] = useState(false);

  const toggleNav = () => {
    setShowNav(!showNav);
  };

  return (
    <div className='navbar'>
      <nav className='nav'>
        <img src={logo} alt="Logo" className="logo" />
        <h2>TripWise</h2>
        <div className='hamburger' onClick={toggleNav}>
          <div className='line'></div>
          <div className='line'></div>
          <div className='line'></div>
        </div>
      </nav>
      <nav className={`nav1 ${showNav ? 'show' : ''}`}>
        <NavLink className={(e)=>{ return e.isActive ? "red" : "nav-link"}} to="/"><li>Home</li></NavLink>
        <NavLink className={(e)=>{ return e.isActive ? "red" : "nav-link"}} to='/contact'><li>Contact</li></NavLink>
        {/* <NavLink className={(e)=>{ return e.isActive ? "red" : "nav-link"}} to='/help'><li>Help</li></NavLink> */}
        <NavLink className={(e)=>{ return e.isActive ? "red" : "nav-link"}} to='/signup'><li>SignUp</li></NavLink>
        <NavLink className={(e)=>{ return e.isActive ? "red" : "nav-link"}} to='/login'><li>Login</li></NavLink>
      </nav>
    </div>
  );
};

export default Navbar;
