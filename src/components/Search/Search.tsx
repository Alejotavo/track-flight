
import React from 'react';
import './search.css';

interface SearchProps {
  fecha: string;
  numeroTicket: string;
  onFechaChange: (fecha: string) => void;
  onTicketChange: (ticket: string) => void;
  onHandleSearch: () => void;
}

const Search = React.memo(function Search({ 
  fecha, 
  numeroTicket, 
  onFechaChange, 
  onTicketChange, 
  onHandleSearch 
}: SearchProps) {
  
  return (
    <div className="search-container">
      <div className="search-input-group">
        <label htmlFor="fecha" className="search-label">
          Fecha del vuelo:
        </label>
        <input
          type="date"
          id="fecha"
          value={fecha}
          onChange={(e) => onFechaChange(e.target.value)}
          className="search-input search-date"
          required
        />
      </div>

      <div className="search-input-group">
        <label htmlFor="ticket" className="search-label">
          Número de ticket:
        </label>
        <input
          type="text"
          id="ticket"
          value={numeroTicket}
          onChange={(e) => onTicketChange(e.target.value)}
          className="search-input search-text"
          placeholder="Ej: ABC123456"
          required
        />
      </div>
      <button onClick={onHandleSearch}>
        Buscar vuelo
      </button>
    </div>
  );
});

export default Search;
