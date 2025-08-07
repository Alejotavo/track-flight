import { useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import Search from "./Search";
import { postTicketData } from "../../services/services";
import { useFlight } from "../../context/FlightContext";

function SearchContainer() {
  const navigate = useNavigate();
  const { setFlights } = useFlight();
  const [fecha, setFecha] = useState('');
  const [numeroTicket, setNumeroTicket] = useState('');

  const handleSearch = useCallback(async () => {
    if (fecha && numeroTicket) {
      try {
        const resultado = await postTicketData(fecha, numeroTicket);
        console.log('Resultado:', resultado);
        
        // Convertir el resultado a array si no lo es
        const flightsArray = Array.isArray(resultado) ? resultado : [resultado];
        setFlights(flightsArray);
        navigate('/result');
      } catch (error) {
        console.error('Error:', error);
        setFlights([]);
      }
    }
  }, [fecha, numeroTicket, setFlights, navigate]);

  return (
    <div>
      <Search
        fecha={fecha}
        numeroTicket={numeroTicket}
        onFechaChange={setFecha}
        onTicketChange={setNumeroTicket} 
        onHandleSearch={handleSearch}
      />
    </div>
  );
}

export default SearchContainer;