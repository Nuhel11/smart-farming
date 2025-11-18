import { Link } from "react-router-dom";
import { GiWheat } from "react-icons/gi"; // crop icon
import "./Navbar.css"; // make sure this file is in the same folder

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-left">
        <h1 className="logo">Smart Farming</h1>
      </div>

      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/services">Services</Link></li>
        <li><Link to="/register">Register</Link></li>
        <li><Link to="/login">Login</Link></li>
      </ul>

      <div className="navbar-right">
        <GiWheat size={30} color="#2e7d32" />
      </div>
    </nav>
  );
}


