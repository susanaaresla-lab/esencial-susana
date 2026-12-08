import { Helmet } from 'react-helmet-async';
import { Countdown } from './ClaseActivatePage';

const WHATSAPP_URL = 'https://chat.whatsapp.com/F8TtukhhJS0BSlvAguplXS?mode=gi_t';

export default function GraciasListaEsperaActivatePage() {
  return (
    <div style={{ minHeight: '100vh', background: 'var(--black)', color: 'white', display: 'flex', flexDirection: 'column' }}>
      <Helmet>
        <title>¡Nos vemos el 14 de enero! | Esencial Susana Ares</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      {/* ── Barra superior con cuenta atrás ── */}
      <div style={{ borderBottom: '1px solid rgba(255,255,255,0.12)', padding: '0.7rem 1rem', display: 'flex', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center', gap: '0.5rem 1.75rem' }}>
        <p style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase' }}>Clase en directo · Jueves 14 ene · 21:00 h España</p>
        <Countdown />
      </div>

      {/* ── Contenido ── */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '4rem 1.5rem' }}>
        <div style={{ maxWidth: 560, width: '100%', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.25rem' }}>
          <p style={{ fontFamily: 'var(--serif)', fontStyle: 'italic', fontSize: '1.6rem', color: 'var(--coral)' }}>¡Gracias por apuntarte!</p>
          <h1 style={{ fontFamily: 'var(--serif)', fontWeight: 600, fontSize: 'clamp(2.2rem, 7vw, 3.4rem)', lineHeight: 1.08, textWrap: 'balance' }}>
            Nos vemos el <em style={{ color: 'var(--coral)' }}>jueves 14 de enero</em> a las 21:00 h.
          </h1>
          <p style={{ fontSize: '0.95rem', color: 'rgba(255,255,255,0.6)' }}>
            Hora España · 14:00 h México · 15:00 h Colombia · 17:00 h Argentina
          </p>
          <p style={{ fontSize: '1.05rem', lineHeight: 1.7, color: 'rgba(255,255,255,0.8)' }}>
            Ya tienes tu plaza en la <strong style={{ color: 'white' }}>clase gratuita en directo</strong> y estás en la <strong style={{ color: 'white' }}>lista de espera de Actívate</strong>, que abro ese mismo día.
          </p>
          <p style={{ fontSize: '1.05rem', lineHeight: 1.7, color: 'rgba(255,255,255,0.8)' }}>
            <strong style={{ color: 'white' }}>Último paso:</strong> entra al grupo de WhatsApp. Ahí te mando el enlace de la clase y te aviso de todo primero.
          </p>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn-coral" style={{ textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 700, marginTop: '0.75rem' }}>
            Entrar al grupo de WhatsApp
          </a>
          <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.6)' }}>
            También te llegará el enlace por email. Si no lo ves, mira en promociones o en spam.
          </p>
        </div>
      </div>
    </div>
  );
}