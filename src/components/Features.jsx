import "./Features.css";
import {
  FaShieldAlt,
  FaMoneyBillWave,
  FaBolt,
  FaGlobe,
} from "react-icons/fa";

function Features() {
  const features = [
    {
      icon: <FaShieldAlt />,
      title: "Secure Payments",
      text: "100% safe and secure payment gateway.",
    },
    {
      icon: <FaMoneyBillWave />,
      title: "Best Price",
      text: "We compare hundreds of airlines.",
    },
    
    {
      icon: <FaGlobe />,
      title: "500+ Airlines",
      text: "Travel anywhere in the world.",
    },
  ];

  return (
    <section className="features">
      <h2>Why Choose Us?</h2>

      <div className="feature-grid">
        {features.map((item, index) => (
          <div className="feature-card" key={index}>
            <div className="feature-icon">{item.icon}</div>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Features;