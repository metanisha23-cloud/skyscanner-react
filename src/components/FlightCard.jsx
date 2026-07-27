import "./FlightCard.css";
import { Link } from "react-router-dom";

function FlightCard({
  airline,
  route,
  time,
  rating,
  price,
}) {
  return (
    <div className="flight-card">
      <div className="flight-left">
        <div className="airline-header">
          <div className="airline-logo">✈️</div>

          <div>
            <h3>{airline}</h3>
            <p className="route">{route}</p>
          </div>
        </div>

        <div className="flight-details">
          <div>
            <strong>{time.split(" - ")[0]}</strong>
            <p>Departure</p>
          </div>

          <div className="flight-center">
            <p>2h 15m</p>
            <span>────────✈────────</span>
            <p>Non-stop</p>
          </div>

          <div>
            <strong>{time.split(" - ")[1]}</strong>
            <p>Arrival</p>
          </div>
        </div>

        <div className="extra-info">
          <span>⭐ {rating}</span>
          <span>🧳 Cabin: 15kg</span>
          <span>🍽️ Meal Included</span>
        </div>
      </div>

      <div className="flight-right">
        <h2>{price}</h2>
        <p className="price-text">Per Passenger</p>

        <Link to="/booking">
          <button>Book Now</button>
        </Link>
      </div>
    </div>
  );
}

export default FlightCard;