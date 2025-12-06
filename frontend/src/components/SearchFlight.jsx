import "./SearchFlight.css";
import React, { useState } from "react";
import axios from "axios";

function SearchFlight() {
  const [source, setSource] = useState("");
  const [destination, setDestination] = useState("");
  const [flights, setFlights] = useState([]);

  const handleSearch = async () => {
    const res = await axios.get(`http://localhost:9090/api/flights`);
    const filtered = res.data.filter(
      (f) =>
        f.source.toLowerCase() === source.toLowerCase() &&
        f.destination.toLowerCase() === destination.toLowerCase()
    );
    setFlights(filtered);
  };

  return (
    <div className="searchflight-background">
      <div className="searchflight-container">

        <h3 className="searchflight-title">Search Flights</h3>

        <div className="row mb-3">

          <div className="col-md-4">
            <label className="text-white mb-1">From</label>
            <input
              type="text"
              className="form-control"
              placeholder="Choose Source"
              value={source}
              onChange={(e) => setSource(e.target.value)}
            />
          </div>

          <div className="col-md-4">
            <label className="text-white mb-1">To</label>
            <input
              type="text"
              className="form-control"
              placeholder="Choose Destination"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
            />
          </div>

          <div className="col-md-4 d-flex align-items-end">
            <button className="btn btn-primary w-100" onClick={handleSearch}>
              Search
            </button>
          </div>

        </div>

        {/* Results with Airline UI table */}
        <div className="searchflight-table mt-4">
          <table className="table text-white">
            <thead>
              <tr>
                <th>ID</th>
                <th>Airline</th>
                <th>From</th>
                <th>To</th>
                <th>Price</th>
              </tr>
            </thead>

            <tbody>
              {flights.length === 0 ? (
                <tr>
                  <td colSpan="5" className="text-center text-white">
                    No flights found
                  </td>
                </tr>
              ) : (
                flights.map((f) => (
                  <tr key={f.id}>
                    <td>{f.id}</td>
                    <td>{f.flightName}</td>
                    <td>{f.source}</td>
                    <td>{f.destination}</td>
                    <td>{f.price}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}

export default SearchFlight;