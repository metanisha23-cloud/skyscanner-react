import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

function Booking() {
  return (
    <>
      <Navbar />

      <div className="container">
        <div className="search-box">
          <h1>Passenger Details ✈️</h1>
          <p>Please fill in your details to continue.</p>

          <input type="text" placeholder="Full Name" />

          <input type="email" placeholder="Email Address" />

          <input type="tel" placeholder="Phone Number" />

          <input type="number" placeholder="Age" />

          <select>
            <option>Select Gender</option>
            <option>Female</option>
            <option>Male</option>
            <option>Other</option>
          </select>

          <Link to="/seat-selection">
            <button>Continue to Seat Selection</button>
          </Link>
        </div>
      </div>
    </>
  );
}

export default Booking;