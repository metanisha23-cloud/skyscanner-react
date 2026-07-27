import "./Testimonials.css";
import { FaStar } from "react-icons/fa";

function Testimonials() {
  const reviews = [
    {
      name: "Sarah",
      text: "Amazing experience! Booking was fast and simple.",
    },
    {
      name: "Rahul",
      text: "Beautiful interface and very easy to use.",
    },
    {
      name: "Emily",
      text: "The best flight booking website I've used.",
    },
  ];

  return (
    <section className="testimonials">
      <h2>Customer Reviews</h2>

      <div className="testimonial-grid">
        {reviews.map((review, index) => (
          <div className="testimonial-card" key={index}>
            <div className="stars">
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
            </div>

            <p>"{review.text}"</p>

            <h4>- {review.name}</h4>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;