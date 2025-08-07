import axios from 'axios';
import type { Flight } from '../models/flight';

// Variables de entorno de Vite
const API_BASE_URL = import.meta.env.VITE_API_URL;
const API_KEY = import.meta.env.VITE_API_KEY;
const API_TIMEOUT = Number(import.meta.env.VITE_API_TIMEOUT);

// Cliente axios configurado
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: API_TIMEOUT,
  headers: {
    'Content-Type': 'application/json',
    'X-RapidAPI-Key': API_KEY,
    'X-RapidAPI-Host': 'aerodatabox.p.rapidapi.com',
  },
});

// GET específico para tickets con fecha y número
export const postTicketData = async (fecha: string, numeroTicket: string): Promise<Flight> => {
  // Construir la URL específica para Aerodatabox
  const endpoint = `/flights/number/${numeroTicket}/${fecha}?withAircraftImage=false&withLocation=false&dateLocalRole=Both`;
  
  // Cambiar a GET ya que la API de Aerodatabox usa GET
  const response = await apiClient.get<Flight>(endpoint);
  return response.data;
};

