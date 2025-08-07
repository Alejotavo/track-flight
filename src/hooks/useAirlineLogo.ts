import { useMemo } from 'react';

/**
 * Hook personalizado para obtener la URL del logo de una aerolínea
 * @param iataCode Código IATA de la aerolínea
 * @returns URL del logo de la aerolínea
 */
export const useAirlineLogo = (iataCode: string) => {
  const logoUrl = useMemo(() => {
    if (!iataCode) return null;
    
    // Probando con el servicio de Cleartrip que suele funcionar mejor
    return `https://images.kiwi.com/airlines/64/${iataCode.toUpperCase()}.png`;
  }, [iataCode]);

  return logoUrl;
};
