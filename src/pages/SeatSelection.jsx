import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

function SeatSelection() {
  const bookedSeats = ["A2", "B3", "C1", "D4"];

  const seats = [
    ["A1", "A2", "", "A3", "A4"],
    ["B1", "B2", "", "B3", "B4"],
    ["C1", "C2", "", "C3", "C4"],
    ["D1", "D2", "", "D3", "D4"],
  ];

  const [selectedSeat, setSelectedSeat] = useState("");

  const handleSeatClick = (seat) => {
    if (bookedSeats.includes(seat)) return;
    setSelectedSeat(seat);
  };

  return (
    <>
      <Navbar />

      <div className="container">
        <div className="search-box">
          <h1>💺 Select Your Seat</h1>
          <p>Select an available seat to continue.</p>

          <div className="seat-legend">
            <div><span className="legend available"></span> Available</div>
            <div><span className="legend selected-box"></span> Selected</div>
            <div><span className="legend booked"></span> Booked</div>
          </div>

          <div className="airplane-seats">
            {seats.map((row, index) => (
              <div className="seat-row" key={index}>
                {row.map((seat, i) =>
                  seat === "" ? (
                    <div key={i} className="aisle"></div>
                  ) : (
                    <button
                      key={seat}
                      onClick={() => handleSeatClick(seat)}
                      className={`seat
                        ${bookedSeats.includes(seat) ? "booked-seat" : ""}
                        ${selectedSeat === seat ? "selected" : ""}`}
                    >
                      {seat}
                    </button>
                  )
                )}
              </div>
            ))}
          </div>

          {selectedSeat && (
            <h2 style={{ marginTop: "25px", textAlign: "center" }}>
              ✅ Selected Seat: {selectedSeat}
            </h2>
          )}

          <Link to="/payment">
            <button style={{ marginTop: "30px" }}>
              Proceed to Payment
            </button>
          </Link>
        </div>
      </div>
    </>
  );
}

export default SeatSelection;