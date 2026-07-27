import "./SearchForm.css";
import React, { useState } from "react";
import FlightCard from "./FlightCard";

function SearchForm() {
  const [showResults, setShowResults] = useState(false);

  return (
    <div className="container">
      <div className="search-box">
        <h1>✈ Find Your Perfect Flight</h1>
        <p>Search and compare flights from top airlines worldwide.</p>

        <input type="text" placeholder="🛫 From (e.g. Delhi)" />
        <input type="text" placeholder="🛬 To (e.g. Mumbai)" />

        <input type="date" />
        <input type="date" />

        <select>
          <option>1 Passenger</option>
          <option>2 Passengers</option>
          <option>3 Passengers</option>
          <option>4 Passengers</option>
        </select>

        <button onClick={() => setShowResults(true)}>
          🔍 Search Flights
        </button>

        {showResults && (
          <div className="results">
            <FlightCard
              airline="IndiGo"
              route="Delhi → Mumbai"
              time="08:00 AM - 10:15 AM"
              rating="⭐⭐⭐⭐☆"
              price="₹4,999"
            />

            <FlightCard
              airline="Air India"
              route="Delhi → Mumbai"
              time="11:00 AM - 01:20 PM"
              rating="⭐⭐⭐⭐⭐"
              price="₹5,499"
            />

            <FlightCard
              airline="Vistara"
              route="Delhi → Mumbai"
              time="03:30 PM - 05:45 PM"
              rating="⭐⭐⭐⭐☆"
              price="₹6,299"
            />
          </div>
        )}
      </div>
    </div>
  );
}

export default SearchForm;