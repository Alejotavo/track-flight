import { useAirlineLogo } from "../../hooks/useAirlineLogo";
import type { Flight } from "../../models/flight";
import "./FlightCard.css";
// Componente para mostrar un vuelo individual


function FlightCard({ flight, index }: { flight: Flight; index: number }) {
  
    const airlineLogoUrl = useAirlineLogo(flight.airline.iata);
  
    return (
      <div>
        <h3>Flight {index + 1}</h3>
        <div className="flight-card">
          <p><strong>Flight Number:</strong> {flight.number}</p>
          <p><strong>Aircraft Model:</strong> {flight.aircraft.model}</p>
          <div>
            <strong>Airline:</strong> 
            {airlineLogoUrl && (
              <img 
                src={airlineLogoUrl} 
                alt={`${flight.airline.name} logo`}
                onError={(e) => {
                  // Si falla la carga del logo, ocultamos la imagen
                  e.currentTarget.style.display = 'none';
                }}
              />
            )}
            <span>{flight.airline.name}</span>
          </div>
          <p><strong>Status:</strong> {flight.status}</p>
          <p><strong>Last Updated:</strong> {flight.lastUpdatedUtc}</p>
          
          {/* Información de salida */}
          {flight.departure && (
            <div>
              <h4>Departure</h4>
              <p><strong>Airport:</strong> {flight.departure.airport.name} ({flight.departure.airport.iata})</p>
              <p><strong>Time:</strong> {flight.departure.scheduledTime?.local || flight.departure.scheduledTime}</p>
              <p><strong>Terminal:</strong> {flight.departure.terminal || 'N/A'}</p>
            </div>
          )}
          
          {/* Información de llegada */}
          {flight.arrival && (
            <div>
              <h4>Arrival</h4>
              <p><strong>Airport:</strong> {flight.arrival.airport.name} ({flight.arrival.airport.iata})</p>
              <p><strong>Time:</strong> {flight.arrival.scheduledTime?.local || flight.arrival.scheduledTime}</p>
              <p><strong>Terminal:</strong> {flight.arrival.terminal || 'N/A'}</p>
            </div>
          )}
        </div>
      </div>
    );
  }

  export default FlightCard;