import { useEffect, useState } from 'react';

// Última edición de Actívate: la venta se cierra sola a esta hora (decisión de Susana, 28/12/2026).
export const FIN_ACTIVATE = new Date('2027-01-16T23:00:00+01:00');

// Solo en local: añadir ?ver=cerrado a la dirección para ver cómo quedará la web tras el cierre.
const verCerrado = () =>
  process.env.NODE_ENV === 'development' && window.location.search.includes('ver=cerrado');

export const activateCerrado = () => Date.now() >= FIN_ACTIVATE.getTime() || verCerrado();

export function useActivateCerrado() {
  const [cerrado, setCerrado] = useState(activateCerrado);
  useEffect(() => {
    const timer = setInterval(() => setCerrado(activateCerrado()), 1000);
    return () => clearInterval(timer);
  }, []);
  return cerrado;
}
