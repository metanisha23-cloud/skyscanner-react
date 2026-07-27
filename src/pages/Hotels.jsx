import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Hotels() {
  const hotels = [
    {
      name: "Grand Palace Hotel",
      city: "Dubai",
      price: "₹7,999/night",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600",
    },
    {
      name: "Royal Stay",
      city: "Paris",
      price: "₹10,999/night",
      image: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=600",
    },
    {
      name: "Sea View Resort",
      city: "Bali",
      price: "₹8,499/night",
      image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=600",
    },
  ];

  return (
    <>
      <Navbar />

      <div className="container">
        <h1>🏨 Hotels</h1>

        <div className="destination-grid">
          {hotels.map((hotel, index) => (
            <div className="destination-card" key={index}>
              <img src={hotel.image} alt={hotel.name} />
              <div className="destination-content">
                <h3>{hotel.name}</h3>
                <p>{hotel.city}</p>
                <p>{hotel.price}</p>
                <button>Book Hotel</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </>
  );
}

export default Hotels;