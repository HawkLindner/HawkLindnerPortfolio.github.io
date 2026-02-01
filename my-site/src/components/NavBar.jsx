import logo from "/src/assets/DSC_0377.JPG";

import { userState } from 'react';
import "./NavBar.css";

export default function NavBar() {
    const {open, setOpen} = userState (false);
    
  return (
    <nav className="navbar">
      <div className="navbar__logo">
        <img src={logo} alt="Logo" className="logo"   />

        <ul>
            <li><a href = "#Projects">Projects</a></li>
            <li><a href = "#About">About</a></li>
            <li><a href = "#Contact">Contact</a></li>

        </ul>
        </div>
    </nav>
  );
}   