import React,{useState} from 'react'
import {Link,NavLink} from 'react-router-dom'
import "./Navbar.css"
import { HiBars2 } from "react-icons/hi2";

export const Navbar = () => {
const [menuopen,setMenuOpen] = useState(false);
  return (
   <nav>
    <Link to="/" className='title'>NDTin</Link>
    <div className='menu' onClick={() => {setMenuOpen(!menuopen)}}>
    <HiBars2 />
    </div>
    <ul className={menuopen ? "open" : ""}  onClick={() => {setMenuOpen(!menuopen)}}>
        <li>
            <NavLink to="/" >Home</NavLink>
        </li>
        <li>
            <NavLink to="/Services">Inspection</NavLink>
        </li>
        <li>
            <NavLink to="/For_training">Institution</NavLink>
        </li>
        <li>
            <NavLink to="/About_us">About us</NavLink>
        </li>
        <li>
            <NavLink to="/Contact_us">Contact us</NavLink>
        </li>

    </ul>

   </nav>
  )
}
