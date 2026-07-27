import "./Navbar.css";
import { Link } from "react-router-dom";
import {
  FaPlane,
  FaHotel,
  FaCar,
  FaCompass,
  FaUser,
} from "react-icons/fa";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        <FaPlane style={{ marginRight: "10px" }} />
        SkyScanner
      </div>

      <ul className="nav-links">
        <li>
          <Link to="/">
            <FaPlane /> Flights
          </Link>
        </li>

        <li>
          <Link to="/hotels">
            <FaHotel /> Hotels
          </Link>
        </li>

        <li>
          <Link to="/cars">
            <FaCar /> Car Hire
          </Link>
        </li>

        <li>
          <Link to="/explore">
            <FaCompass /> Explore
          </Link>
        </li>
      </ul>

      <div className="nav-buttons">
        <button className="login-btn">
          <FaUser /> Login
        </button>

        <button className="signup-btn">
          Sign Up
        </button>
      </div>
    </nav>
  );
}

export default Navbar;