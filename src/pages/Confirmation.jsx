import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

function Confirmation() {
  return (
    <>
      <Navbar />

      <div className="container">
        <div className="ticket">

          <div className="ticket-header">
            <h1>✈ SkyScanner</h1>
            <h2>BOARDING PASS</h2>
          </div>

          <div className="ticket-body">

            <div className="ticket-row">
              <div>
                <h4>Passenger</h4>
                <p>Tanisha</p>
              </div>

              <div>
                <h4>Flight</h4>
                <p>AI-204</p>
              </div>
            </div>

            <div className="ticket-row">
              <div>
                <h4>From</h4>
                <p>Delhi</p>
              </div>

              <div>
                <h4>To</h4>
                <p>Mumbai</p>
              </div>
            </div>

            <div className="ticket-row">
              <div>
                <h4>Date</h4>
                <p>28 July 2026</p>
              </div>

              <div>
                <h4>Boarding</h4>
                <p>08:15 AM</p>
              </div>
            </div>

            <div className="ticket-row">
              <div>
                <h4>Gate</h4>
                <p>15</p>
              </div>

              <div>
                <h4>Seat</h4>
                <p>B2</p>
              </div>
            </div>

            <div className="status">
              ✅ Booking Confirmed
            </div>

            <div className="qr-box">
              █ █ ▓ ▓ █<br />
              ▓ █ █ ▓ █<br />
              █ ▓ █ █ ▓<br />
              ▓ █ ▓ █ █
            </div>

            <Link to="/">
              <button>Back to Home</button>
            </Link>

          </div>
        </div>
      </div>
    </>
  );
}

export default Confirmation;