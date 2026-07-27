import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

function Payment() {
  return (
    <>
      <Navbar />

      <div className="container">
        <div className="search-box">
          <h1>Payment 💳</h1>
          <p>Complete your booking securely.</p>

          <input type="text" placeholder="Card Holder Name" />

          <input type="text" placeholder="Card Number" />

          <input type="text" placeholder="Expiry Date (MM/YY)" />

          <input type="password" placeholder="CVV" />

          <h2>Total Amount: ₹4,999</h2>

          <Link to="/confirmation">
            <button>Pay Now</button>
          </Link>
        </div>
      </div>
    </>
  );
}

export default Payment;