import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Cars() {
  const cars = [
    { name: "SUV", price: "₹2,500/day" },
    { name: "Sedan", price: "₹1,800/day" },
    { name: "Hatchback", price: "₹1,200/day" },
  ];

  return (
    <>
      <Navbar />

      <div className="container">
        <h1>🚗 Car Hire</h1>

        <div className="feature-grid">
          {cars.map((car, index) => (
            <div className="feature-card" key={index}>
              <h2>{car.name}</h2>
              <p>{car.price}</p>
              <button>Rent Now</button>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </>
  );
}

export default Cars;