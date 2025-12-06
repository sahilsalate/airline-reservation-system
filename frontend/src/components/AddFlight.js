import "./AddFlight.css";
import React, { useState } from "react";
import { addFlight } from "../services/flightService";

function AddFlight() {
  const [flightName, setFlightName] = useState("");
  const [source, setSource] = useState("");
  const [destination, setDestination] = useState("");
  const [price, setPrice] = useState("");

  const handleSubmit = () => {
    if (!flightName || !source || !destination || !price) {
      alert("Fill all fields");
      return;
    }

    addFlight({ flightName, source, destination, price: Number(price) })
      .then(() => {
        alert("Flight added successfully!");
        setFlightName("");
        setSource("");
        setDestination("");
        setPrice("");
      })
      .catch(() => alert("Something went wrong"));
  };

  return (
    <div className="addflight-background card p-4">

      {/* ✔ THIS IS THE CONTAINER THAT MAKES WIDTH 50% AND CENTER */}
      <div className="addflight-form-container">

        <h4 className="addflight-title">
  <img
    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3cBq2PRZTR7YUte4SYuUOeoEYkFM-3NNdEg&s"
    alt="add"
    style={{ width: 40 }}
  />
  Add New Flight
</h4>

        <input
          className="form-control mb-2"
          placeholder="Flight Name"
          value={flightName}
          onChange={(e) => setFlightName(e.target.value)}
        />

        <input
          className="form-control mb-2"
          placeholder="Source"
          value={source}
          onChange={(e) => setSource(e.target.value)}
        />

        <input
          className="form-control mb-2"
          placeholder="Destination"
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
        />

        <input
          className="form-control mb-3"
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />

        <button className="btn btn-success w-100" onClick={handleSubmit}>
          Save Flight
        </button>

      </div>
      {/* END OF FORM CONTAINER */}

    </div>
  );
}

export default AddFlight;