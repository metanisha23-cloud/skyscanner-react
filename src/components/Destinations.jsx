import "./Destinations.css";
import { FaPlaneDeparture } from "react-icons/fa";

const destinations = [
  {
    city: "Dubai",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600",
    price: "₹15,999",
  },
  {
    city: "Paris",
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600",
    price: "₹42,999",
  },
  {
    city: "Bali",
    image: "https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?w=600",
    price: "₹19,999",
  },
  {
    city: "New York",
    image: "https://images.unsplash.com/photo-1499092346589-b9b6be3e94b2?w=600",
    price: "₹54,999",
  },
];

function Destinations() {
  return (
    <section className="destinations">
      <h2>🌍 Popular Destinations</h2>

      <div className="destination-grid">
        {destinations.map((place) => (
          <div className="destination-card" key={place.city}>
            <img src={place.image} alt={place.city} />

            <div className="destination-content">
              <h3>{place.city}</h3>
              <p>Starting from {place.price}</p>

              <button>
                <FaPlaneDeparture /> Book Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Destinations;