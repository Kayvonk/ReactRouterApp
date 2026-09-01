import { useEffect } from "react";
import { Link, NavLink } from "react-router";
import '../styles/Navbar.css'
import { useLocation } from 'react-router'

export default function Navbar() {


let location = useLocation()


useEffect(() => {
console.log("location:", location.pathname);

}, [location])





  return (
    <nav>
      <ul>
        {/* <li>
          <Link className={location.pathname === "/" ? "nav-link active" : "nav-link"} to="/">Home</Link>
        </li>
        <li>
          <Link className={location.pathname === "/about" ? "nav-link active" : "nav-link"} to="/about">About</Link>
        </li> */}
        <li>
          <NavLink className="nav-link" to="/">Home</NavLink>
        </li>
        <li>
          <NavLink className="nav-link" to="/about">About</NavLink>
        </li>
      </ul>
    </nav>
  );
}
