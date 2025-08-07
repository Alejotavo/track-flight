
import { useNavigate } from "react-router-dom";
import { useFlight } from "../../context/FlightContext";
import FlightCard from "./FlightCard";


function Result() {
  const navigate = useNavigate();
  const { flights } = useFlight();

  if (!flights || flights.length === 0) {
    return (
      <div>
        <h2>No flight data available</h2>
        <button onClick={() => navigate('/')}>Back to Search</button>
      </div>
    );
  }

  return (
    <div>
      <h2>Flight Information</h2>
      <p><strong>Found {flights.length} flight(s)</strong></p>
      
      {flights.map((flight, index) => (
        <FlightCard key={index} flight={flight} index={index} />
      ))}
      
      <button onClick={() => navigate('/')}>Back to Search</button>
    </div>
  );
}

export default Result;