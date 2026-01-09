import React from 'react'
import {Link} from 'react-router-dom';
import '../Navbar.css';
 function NavBar() {

  return (
    <nav className="navbar">
    <div className="navbar-logo">Bookfy.</div>
    <div className="navbar-links">
        <Link to = "/"> Home </Link>
        <Link to = "shop"> Shop </Link>
        <Link to = "About"> About </Link>       
        <Link to = "Contact"> Contact </Link>
    </div>

    <div className="navbar-auth">
        <Link to="/login" className="login-btn">Login</Link>
        <Link to="/register" className="register-btn">Register</Link>
      </div>
    </nav>
  )
 }
export default NavBar