import React from 'react'
import"./Navbar.css";
import { Link } from 'react-router-dom';
 const Navbar = () => {
  return(
  <div>
<nav className="Navbar">
  <ul>
    <li><Link to ="/Home">Home</Link></li>
    <li><Link to ="/About">About</Link></li>
    <li><Link to ="/Contact">Contact</Link></li> 
    <li><Link to ="/service">Service</Link></li>
    <li><Link to ="/usestate">usestate</Link></li>
    <li><Link to ="/useEffect">useEffect</Link></li>
    <li><Link to ="/Form">Form</Link></li>
    <li><Link to ="/Todo">Todo</Link></li>
  </ul>
  </nav>
  </div>
  )
}
export default Navbar
