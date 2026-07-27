import "./Explore.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Explore() {
  const places = [
    {
      name: "Dubai 🇦🇪",
      description: "Burj Khalifa • Desert Safari • Luxury Shopping",
    },
    {
      name: "Paris 🇫🇷",
      description: "Eiffel Tower • Louvre Museum • Cafés",
    },
    {
      name: "Bali 🇮🇩",
      description: "Beautiful Beaches • Temples • Nature",
    },
    {
      name: "Switzerland 🇨🇭",
      description: "Swiss Alps • Snow Adventures • Lakes",
    },
    {
      name: "Maldives 🇲🇻",
      description: "Luxury Resorts • Beaches • Water Sports",
    },
    {
      name: "New York 🇺🇸",
      description: "Times Square • Central Park • Statue of Liberty",
    },
  ];

  return (
    <>
      <Navbar />

      <div className="explore-container">
        <h1>🌍 Explore Destinations</h1>
        <p className="explore-subtitle">
          Discover the world's most popular travel destinations.
        </p>

        <div className="explore-grid">
          {places.map((place, index) => (
            <div className="explore-card" key={index}>
              <h2>{place.name}</h2>
              <p>{place.description}</p>
              <button>Explore Now</button>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </>
  );
}

export default Explore;