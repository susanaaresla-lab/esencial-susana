import { useEffect, useState } from 'react';

// Aviso de cookies. Google Tag Manager y AnyTrack (píxel) solo se cargan si la visitante acepta.
// La carga está en public/index.html (window.__loadTracking). La elección se guarda en localStorage.
const KEY = 'cookie_consent';

export function reabrirCookies() {
  try { localStorage.removeItem(KEY); } catch (e) {}
  window.location.reload();
}

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let choice = null;
    try { choice = localStorage.getItem(KEY); } catch (e) {}
    if (!choice) setVisible(true);
  }, []);

  const elegir = (valor) => {
    try { localStorage.setItem(KEY, valor); } catch (e) {}
    if (valor === 'accepted' && window.__loadTracking) window.__loadTracking();
    setVisible(false);
  };

  if (!visible) return null;

  const btn = {
    flex: '1 1 140px', padding: '0.8rem 1.2rem', borderRadius: 6, fontFamily: 'var(--sans)',
    fontWeight: 700, fontSize: '0.9rem', cursor: 'pointer', border: '1px solid var(--black)',
  };

  return (
    <div role="dialog" aria-live="polite" aria-label="Aviso de cookies" style={{
      position: 'fixed', left: '1rem', right: '1rem', bottom: '1rem', zIndex: 1000,
      maxWidth: 560, margin: '0 auto', background: 'var(--white)', color: 'var(--black)',
      borderRadius: 8, padding: '1.25rem 1.5rem', boxShadow: '0 8px 40px rgba(0,0,0,0.18)',
      fontFamily: 'var(--sans)',
    }}>
      <p style={{ fontSize: '0.9rem', lineHeight: 1.6, margin: '0 0 1rem' }}>
        Usamos cookies propias y de terceros para medir las visitas y mejorar nuestros anuncios.
        Solo las activamos si las aceptas. Más información en la{' '}
        <a href="/politica-privacidad" style={{ color: 'var(--coral)', fontWeight: 600 }}>política de privacidad</a>.
      </p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
        <button type="button" onClick={() => elegir('rejected')} style={{ ...btn, background: 'var(--white)', color: 'var(--black)' }}>
          Rechazar
        </button>
        <button type="button" onClick={() => elegir('accepted')} style={{ ...btn, background: 'var(--coral)', borderColor: 'var(--coral)', color: 'white' }}>
          Aceptar
        </button>
      </div>
    </div>
  );
}
