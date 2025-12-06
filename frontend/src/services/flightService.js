import axios from "axios";

const BASE_URL = "http://localhost:9090/api/flights";

export const getAllFlights = () => axios.get(BASE_URL);

export const addFlight = (flight) => axios.post(BASE_URL, flight);

export const deleteFlight = (id) => axios.delete(`${BASE_URL}/${id}`);

export const getFlightById = (id) => axios.get(`${BASE_URL}/${id}` );

// ⭐ NEW: Search flights
export const searchFlights = (source, destination) => {
  return axios.get(`${BASE_URL}`, {
    params: {
      source: source,
      destination: destination
    }
  });
};