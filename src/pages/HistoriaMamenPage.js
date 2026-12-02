import { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';

const DEADLINE = new Date('2026-12-05T08:00:00+01:00');
const VIDEO_ID = 'tdhKQ_rQzhQ';
const BUY_URL = '/acceso-prioritario';

const serif = { fontFamily: 'var(--serif)' };
const eyebrow = { fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase' };

function calcTimeLeft() {
  const diff = DEADLINE - Date.now();
  if (diff <= 0) return null;
  return {
    d: Math.floor(diff / 86400000),
    h: Math.floor((diff % 86400000) / 3600000),
    m: Math.floor((diff % 3600000) / 60000),
    s: Math.floor((diff % 60000) / 1000),
  };
}

function TopBar() {
  const [t, setT] = useState(calcTimeLeft);
  useEffect(() => {
    const timer = setInterval(() => setT(calcTimeLeft()), 1000);
    return () => clearInterval(timer);
  }, []);
  if (!t) return null;
  const pad = (n) => String(n).padStart(2, '0');
  return (
    <>
      <div style={{ background: 'var(--black)', color: 'white', position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100, padding: '0.7rem 1rem', textAlign: 'center', fontSize: '0.85rem', lineHeight: 1.4 }}>
        Actívate a 97 € (en vez de 147 €) solo hasta el <strong>sábado 5 de diciembre a las 08:00</strong> · Quedan{' '}
        <strong style={{ color: 'var(--coral)', fontVariantNumeric: 'tabular-nums' }}>{t.d}d : {pad(t.h)}h : {pad(t.m)}m : {pad(t.s)}s</strong>
      </div>
      <div style={{ height: 64 }} />
    </>
  );
}

const Boton = ({ children }) => (
  <a href={BUY_URL} className="btn-coral" style={{ textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 700, textAlign: 'center' }}>{children}</a>
);

const beneficios = ['Mejorar la diástasis', 'Fortalecer tu abdomen profundo', 'Fortalecer tu suelo pélvico'];

export default function HistoriaMamenPage() {
  return (
    <div style={{ fontSize: '1.1rem', lineHeight: 1.6 }}>
      <Helmet>
        <title>Lo que le pasó a Mamen por hacer cualquier ejercicio | Esencial Susana Ares</title>
        <meta name="description" content="Después de una cesárea, no vale cualquier ejercicio. Mira la historia de Mamen." />
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <TopBar />

      {/* ── Historia + vídeo ── */}
      <section style={{ background: 'white' }}>
        <div className="container-mid" style={{ paddingTop: '3.5rem', paddingBottom: '4rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.4rem', textAlign: 'center' }}>
          <p style={{ ...eyebrow, color: 'var(--coral)' }}>La historia de Mamen</p>
          <h1 style={{ ...serif, fontWeight: 600, fontSize: 'clamp(2.3rem, 6vw, 3.8rem)', lineHeight: 1.05, textWrap: 'balance' }}>Lo que le pasó a Mamen por hacer cualquier ejercicio.</h1>
          <p style={{ ...serif, fontStyle: 'italic', fontSize: '1.5rem', color: 'var(--coral)' }}>Después de una cesárea, no todo vale.</p>
          <div style={{ position: 'relative', width: '100%', maxWidth: 760, aspectRatio: '16 / 9', borderRadius: 8, overflow: 'hidden', background: 'var(--black)', marginTop: '0.5rem' }}>
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}?rel=0&modestbranding=1&playsinline=1`}
              title="La historia de Mamen"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0 }}
            />
          </div>
          <p style={{ maxWidth: '34em', color: 'rgba(26,26,26,0.78)', marginTop: '0.5rem' }}>
            Mamen quería recuperar su cuerpo cuanto antes y empezó a hacer cualquier tipo de ejercicio. El resultado: <strong>un hematoma</strong>. No fue culpa suya. Nadie le había explicado que, después de una cesárea o un parto, no vale cualquier ejercicio.
          </p>
          <p style={{ ...serif, fontSize: '1.8rem', lineHeight: 1.25, fontWeight: 600 }}>Hacer más no es mejor. Hacer lo correcto, sí.</p>
          <p style={{ maxWidth: '34em', color: 'rgba(26,26,26,0.78)' }}>Mamen volvió a empezar, esta vez con el ejercicio correcto. Mira cómo ha mejorado su abdomen.</p>
        </div>
      </section>

      {/* ── Qué es Actívate ── */}
      <section style={{ background: 'var(--beige)' }}>
        <div className="container" style={{ paddingTop: '5rem', paddingBottom: '5rem', display: 'flex', flexWrap: 'wrap', gap: '3rem' }}>
          <div style={{ flex: '999 1 440px', minWidth: 0, display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
            <h2 style={{ ...serif, fontWeight: 600, fontSize: 'clamp(2rem, 4.5vw, 3rem)', lineHeight: 1.1, textWrap: 'balance' }}>El ejercicio adecuado te ayuda a:</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              {beneficios.map((b) => (
                <p key={b} style={{ fontWeight: 700 }}><span style={{ color: 'var(--coral)' }}>✔</span> {b}</p>
              ))}
            </div>
            <p style={{ maxWidth: '34em', color: 'rgba(26,26,26,0.78)' }}>Eso es lo que trabajamos en <strong>Actívate</strong>: ejercicios adaptados, sin impacto y respetando tus tiempos, para construir una buena base en tu cuerpo y seguir avanzando después de las 4 semanas.</p>
            <p style={{ maxWidth: '34em', color: 'rgba(26,26,26,0.78)' }}>Da igual si has hecho ejercicio antes o no: te lo explico todo semana a semana.</p>
          </div>
          <div style={{ flex: '1 1 280px', minWidth: 0, background: 'white', borderRadius: 8, padding: '2rem 1.75rem', boxShadow: '0 4px 32px rgba(0,0,0,0.1)', borderTop: '4px solid var(--coral)', display: 'flex', flexDirection: 'column', gap: '0.8rem', alignSelf: 'flex-start' }}>
            <p style={{ ...eyebrow, color: 'var(--coral)' }}>Acceso prioritario</p>
            <p style={{ ...serif, fontSize: '3.2rem', lineHeight: 1, fontWeight: 600 }}>97 € <span style={{ fontSize: '1.5rem', textDecoration: 'line-through', textDecorationColor: 'var(--coral)', color: 'rgba(26,26,26,0.55)' }}>147 €</span></p>
            <p style={{ fontSize: '0.95rem', color: 'rgba(26,26,26,0.7)' }}>Hasta el sábado 5 de diciembre a las 08:00. Programa de 4 semanas, con 12 meses de acceso a la plataforma.</p>
            <Boton>Quiero empezar mi recuperación</Boton>
          </div>
        </div>
      </section>

      {/* ── Cierre ── */}
      <section style={{ background: 'var(--black)', color: 'white' }}>
        <div className="container-narrow" style={{ paddingTop: '5rem', paddingBottom: '5rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.4rem', textAlign: 'center' }}>
          <h2 style={{ ...serif, fontWeight: 600, fontSize: 'clamp(2.1rem, 5vw, 3.2rem)', lineHeight: 1.1, textWrap: 'balance' }}>Haz lo correcto desde el principio.</h2>
          <p style={{ maxWidth: '34em', color: 'rgba(255,255,255,0.8)' }}>Actívate sigue a 97 € en vez de 147 € hasta el sábado 5 de diciembre a las 08:00.</p>
          <Boton>Quiero empezar mi recuperación</Boton>
          <p style={{ ...serif, fontStyle: 'italic', fontSize: '1.4rem', marginTop: '1rem' }}>Te espero, Susana</p>
        </div>
      </section>
    </div>
  );
}
