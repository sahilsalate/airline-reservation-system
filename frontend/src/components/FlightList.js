import React, { useEffect, useState } from "react";
import { getAllFlights } from "../services/flightService";
import "./FlightList.css";

function FlightList() {
  const [flights, setFlights] = useState([]);

  useEffect(() => {
    getAllFlights()
      .then(res => setFlights(res.data))
      .catch(() => setFlights([]));
  }, []);

  return (
    <div className="flightlist-background">
      <div className="flightlist-container">

        <h4 className="flightlist-title d-flex align-items-center justify-content-center mb-4">
          <img
            src="data:image/jpeg;base64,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UMjnce4BztMtuRBWMOJN8/Py1nw8tcvPw5jPWA6RRMhb4XkkPWR9z+HKPBaisH+CMR/cn/ii/PMtqn8neJO404Z/FNF/a4lej14zuh6Mr2VVF0Ki8k9S756oiiH2A+Z3xDR8VdNndgKSlOYtNRKRbNKGua3nlZaw66nxWMuNjG8eDlXCMw5rzOOY94X0yzDIBwgjHSNg/oszaVg4RtH3Qp/E/op8Nfu+YAQ7QWd8VN4VX4hFbzZ9S0dzWCV7PwWLfgvogBerl9o32dns+u6i7E4ljEr2+eQNFNbtSSt3E/DTKwcTe3FreqvSIoZXd3pfHHU1sREWWhERAREQEREBERAREQaWNQyvgmZTv3c7mPETjwa4jQ37uvcuUDY7G2M3TJXbofRZWOazoASNPBdkRbwzuPRjPhzLq4O/yd4lx82BJ4kTQ3Pjq5YnbAYmP8mfZNT/APsXfUVPiMkvh8XAP8CYl+5O/mQf+a2aTyc4i/jC2LxklZb/AIC4/Bd2RPiMj4fH71yrD/JI7Q1NWAO9sUdz7HvP9qtGH+TrD4tTCZ3+tM4yX6sFmn3K2osXi53upOFhOzQiwwNblY7dR+pC1kLLeFhmHsIX4ZgNMHB5hbJI3g+W88g6PkJcPepJFjdb1HgHLgvURcdEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERB//2Q=="
          alt="flight"
          style={{ width: "80px", marginRight: "10px" }}
        />
        Available Flights
      </h4>

        <div className="flightlist-table">
          <div className="table-responsive">
            <table className="table table-hover text-center text-white">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Airline</th>
                  <th>From</th>
                  <th>To</th>
                  <th>Price (₹)</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {flights.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="text-center py-3 text-white">
                      No Flights Available
                    </td>
                  </tr>
                ) : (
                  flights.map((f,index) => (
                    <tr key={f.id}>

                      <td>{index+1}</td>
                      <td>{f.flightName}</td>
                      <td>{f.source}</td>
                      <td>{f.destination}</td>
                      <td>₹{f.price}</td>
                      <td>
                        <a href={`/book/${f.id}`} className="btn btn-primary btn-sm">
                          Book Now
                        </a>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>

            </table>
          </div>
        </div>

      </div>
    </div>
  );
}

export default FlightList;