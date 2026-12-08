import { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';

const CLASS_DATE = new Date('2027-01-14T21:00:00+01:00');
// Mismo formulario que la lista de espera de Actívate (decisión de Susana).
const EO_FORM_ID = 'bbfaed1a-513e-11f1-bf07-67defba4d3c4';

const serif = { fontFamily: 'var(--serif)' };
const eyebrow = { fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase' };

function calcTimeLeft() {
  const diff = Math.max(0, CLASS_DATE - Date.now());
  return {
    d: Math.floor(diff / 86400000),
    h: Math.floor((diff % 86400000) / 3600000),
    m: Math.floor((diff % 3600000) / 60000),
    s: Math.floor((diff % 60000) / 1000),
  };
}

export function Countdown() {
  const [t, setT] = useState(calcTimeLeft);
  useEffect(() => {
    const timer = setInterval(() => setT(calcTimeLeft()), 1000);
    return () => clearInterval(timer);
  }, []);
  const pad = (n) => String(n).padStart(2, '0');
  const units = [[t.d, 'Días'], [t.h, 'Hrs'], [t.m, 'Min'], [t.s, 'Seg']];
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontVariantNumeric: 'tabular-nums' }} aria-label="Cuenta atrás hasta la clase">
      {units.map(([v, l], i) => (
        <div key={l} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          {i > 0 && <span style={{ color: 'var(--coral)', fontSize: '1.3rem' }} aria-hidden="true">:</span>}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', minWidth: 40 }}>
            <span style={{ ...serif, fontSize: '1.8rem', lineHeight: 1.05, color: 'var(--coral)', fontWeight: 600 }}>{pad(v)}</span>
            <span style={{ fontSize: '0.6rem', letterSpacing: '0.14em', textTransform: 'uppercase' }}>{l}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

function EOForm() {
  const containerId = 'eo-form-container-clase-activate';
  useEffect(() => {
    const container = document.getElementById(containerId);
    if (!container) return;
    const script = document.createElement('script');
    script.src = `https://eocampaign1.com/form/${EO_FORM_ID}.js`;
    script.setAttribute('data-form', EO_FORM_ID);
    script.async = true;
    container.appendChild(script);
    return () => { container.innerHTML = ''; };
  }, []);
  return <div id={containerId} />;
}

const scrollToForm = (e) => {
  e.preventDefault();
  document.getElementById('registro')?.scrollIntoView({ behavior: 'smooth' });
};

const testimonios = ['/images/testimonio-1.jpg', '/images/testimonio-2.jpg', '/images/testimonio-3.jpg', '/images/testimonio-4.jpg'];

const claves = [
  ['1', 'Por qué lo dejas', 'Y no es falta de fuerza de voluntad. Lo que hace que casi todas abandonemos en enero, y cómo evitarlo esta vez.'],
  ['2', 'Por dónde empezar', 'El orden que tu cuerpo necesita después de la cesárea o el parto, aunque hayan pasado años.'],
  ['3', 'Moverte sin miedo', 'Cómo saber que lo estás haciendo bien y qué señales te dicen que vayas más despacio.'],
  ['4', 'Encajarlo en tu día', 'Cómo cuidarte con 15 minutos, con un bebé, un trabajo y una casa.'],
  ['5', 'Tu primer paso', 'Te vas de la clase sabiendo qué hacer a partir del día siguiente, paso a paso.'],
];

export default function ClaseActivatePage() {
  return (
    <div style={{ fontSize: '1.1rem', lineHeight: 1.6 }}>
      <Helmet>
        <title>Clase gratuita en directo: cómo volver a cuidar tu cuerpo | Esencial Susana Ares</title>
        <meta name="description" content="Clase gratuita en directo el jueves 14 de enero a las 21:00 (hora España): cómo volver a cuidar tu cuerpo después de la cesárea o el parto, sin miedo a hacerte daño y sin dejarlo a las dos semanas." />
        <meta property="og:title" content="Clase gratuita: cómo volver a cuidar tu cuerpo después de la cesárea o el parto, sin miedo y sin dejarlo" />
        <meta property="og:url" content="https://esencialsusanaares.com/clase-gratis" />
      </Helmet>

      {/* ── Barra superior fija con cuenta atrás ── */}
      <div style={{ background: 'var(--black)', color: 'white', position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100, padding: '0.7rem 1rem', display: 'flex', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center', gap: '0.5rem 1.75rem' }}>
        <p style={{ ...eyebrow, fontSize: '0.75rem' }}>Clase gratuita en directo · Jueves 14 ene · 21:00 h España</p>
        <Countdown />
      </div>
      <div style={{ height: 76 }} />

      {/* ── Hero + formulario ── */}
      <section style={{ background: 'white' }}>
        <div className="container" style={{ paddingTop: '4.5rem', paddingBottom: '5rem', display: 'flex', flexWrap: 'wrap', gap: '3rem', alignItems: 'center' }}>
          <div style={{ flex: '999 1 480px', minWidth: 0, display: 'flex', flexDirection: 'column', gap: '1.3rem' }}>
            <p style={{ ...serif, fontStyle: 'italic', fontSize: '1.5rem', color: 'var(--coral)' }}>Clase gratuita en directo</p>
            <h1 style={{ ...serif, fontWeight: 600, fontSize: 'clamp(2.3rem, 5vw, 3.4rem)', lineHeight: 1.08, textWrap: 'balance' }}>Cómo volver a cuidar tu cuerpo después de la cesárea o el parto, sin miedo a hacerte daño y sin dejarlo a las dos semanas.</h1>
            <p style={{ maxWidth: '34em', color: 'rgba(26,26,26,0.78)' }}>Una hora conmigo, en directo. Te explico por qué los propósitos de enero casi nunca duran y por dónde empezar esta vez, en el orden que tu cuerpo necesita.</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
              <p style={{ fontWeight: 700 }}>Jueves 14 de enero de 2027 · 21:00 h (hora España) · 60 minutos</p>
              <p style={{ fontSize: '0.95rem', color: 'rgba(26,26,26,0.7)' }}>14:00 h México · 15:00 h Colombia · 17:00 h Argentina</p>
            </div>
          </div>
          <div id="registro" style={{ flex: '1 1 340px', minWidth: 0, background: 'white', borderRadius: 8, padding: '2rem 1.75rem', boxShadow: '0 4px 32px rgba(0,0,0,0.1)', borderTop: '4px solid var(--coral)', scrollMarginTop: 100 }}>
            <p style={{ ...eyebrow, color: 'var(--coral)', marginBottom: '1rem' }}>Reserva tu plaza gratis</p>
            <EOForm />
            <p style={{ fontSize: '0.8rem', color: 'rgba(26,26,26,0.6)', marginTop: '1rem' }}>Al apuntarte, también entras en la lista de espera de Actívate.</p>
          </div>
        </div>
      </section>

      {/* ── Las 5 claves ── */}
      <section style={{ background: 'var(--beige)' }}>
        <div className="container" style={{ paddingTop: '5rem', paddingBottom: '5rem', display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
          <h2 style={{ ...serif, fontWeight: 600, fontSize: 'clamp(2rem, 4.5vw, 3rem)', lineHeight: 1.1, textWrap: 'balance' }}>Lo que vas a aprender en la clase</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.5rem' }}>
            {claves.map(([n, t, d]) => (
              <div key={n} style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                <p style={{ ...serif, fontSize: '3rem', lineHeight: 1, color: 'var(--coral)', fontWeight: 600 }}>{n}</p>
                <p style={{ ...serif, fontSize: '1.6rem', lineHeight: 1.2, fontWeight: 600 }}>{t}</p>
                <p style={{ color: 'rgba(26,26,26,0.78)', fontSize: '1rem' }}>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Para quién ── */}
      <section style={{ background: 'var(--black)', color: 'white' }}>
        <div className="container-narrow" style={{ paddingTop: '5rem', paddingBottom: '5rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.3rem', textAlign: 'center' }}>
          <p style={{ ...eyebrow, color: 'var(--coral)' }}>Esta clase es para ti si…</p>
          <h2 style={{ ...serif, fontWeight: 600, fontSize: 'clamp(2.1rem, 5vw, 3.2rem)', lineHeight: 1.1, textWrap: 'balance' }}>Cada enero te prometes que este año te vas a cuidar. Y a las pocas semanas lo dejas.</h2>
          <p style={{ maxWidth: '34em', color: 'rgba(255,255,255,0.8)' }}>Has tenido una cesárea o un parto, no sabes por dónde empezar sin hacerte daño y has probado rutinas sueltas sin sentir que avanzas. Da igual si fue hace dos meses o hace cinco años: empieza desde donde estás.</p>
          <p style={{ ...serif, fontStyle: 'italic', fontSize: 'clamp(1.5rem, 3.5vw, 2rem)', lineHeight: 1.3, color: 'var(--coral)' }}>No te falta fuerza de voluntad. Te faltaba un plan con orden.</p>
          <a href="#registro" onClick={scrollToForm} className="btn-coral" style={{ textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 700, marginTop: '0.5rem' }}>Quiero reservar mi plaza</a>
        </div>
      </section>

      {/* ── Historia ── */}
      <section style={{ background: 'white' }}>
        <div className="container" style={{ paddingTop: '5.5rem', paddingBottom: '5.5rem', display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
          <p style={{ ...serif, fontStyle: 'italic', fontSize: 'clamp(2.4rem, 6vw, 3.6rem)', lineHeight: 1.1, color: 'var(--coral)' }}>mi familia, lo más importante.</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '3rem', alignItems: 'center' }}>
            <div style={{ flex: '1 1 320px', minWidth: 0, maxWidth: 520, display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
                <p style={eyebrow}>Antes</p>
                <p style={{ ...eyebrow, color: 'var(--coral)' }}>Después</p>
              </div>
              <img src="/images/susana-antes-despues-2.jpg" alt="Susana antes y después de su recuperación" style={{ display: 'block', width: '100%', height: 'auto', borderRadius: 6 }} />
            </div>
            <div style={{ flex: '999 1 400px', minWidth: 0, maxWidth: 600, display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
              <h2 style={{ ...serif, fontWeight: 600, fontSize: 'clamp(2rem, 4vw, 2.6rem)', lineHeight: 1.15 }}>Soy madre de tres.</h2>
              <p style={{ color: 'rgba(26,26,26,0.78)' }}>Dos partos vaginales y una cesárea. Viví la recuperación en mi propio cuerpo, y sé que no se parece a lo que te cuentan.</p>
              <p style={{ color: 'rgba(26,26,26,0.78)' }}>Después de ayudar a más de 3.000 madres a recuperarse, lo tengo claro: no estás estancada porque tu cuerpo no pueda. Estás estancada porque nadie te enseñó a construir la base.</p>
              <p style={{ color: 'rgba(26,26,26,0.78)' }}>Por eso creé Actívate. Para reconstruir esa base, por fuera y por dentro: respiración, suelo pélvico, core y movimiento progresivo. Y también volver a confiar en ti, priorizarte y sentirte capaz.</p>
              <p style={{ ...serif, fontSize: '1.7rem', lineHeight: 1.3 }}>No se trata de volver a ser la mujer de antes. Se trata de construir una versión más fuerte, más consciente y más conectada con tu cuerpo.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Prueba social ── */}
      <section style={{ background: 'var(--beige)' }}>
        <div className="container" style={{ paddingTop: '5rem', paddingBottom: '5rem', display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
          <div>
            <p style={{ ...serif, fontWeight: 600, fontSize: 'clamp(3.5rem, 9vw, 5rem)', lineHeight: 1, color: 'var(--coral)' }}>+3.000</p>
            <h2 style={{ ...serif, fontWeight: 600, fontSize: 'clamp(2rem, 4vw, 2.6rem)', lineHeight: 1.15 }}>mamás que se han recuperado conmigo.</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem', alignItems: 'start' }}>
            {testimonios.map((src) => (
              <img key={src} src={src} alt="Testimonio de una alumna de Actívate" style={{ display: 'block', width: '100%', height: 'auto', borderRadius: 6 }} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Cierre ── */}
      <section style={{ background: 'var(--black)', color: 'white' }}>
        <div className="container-narrow" style={{ paddingTop: '5.5rem', paddingBottom: '5.5rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.4rem', textAlign: 'center' }}>
          <h2 style={{ ...serif, fontWeight: 600, fontSize: 'clamp(2.2rem, 5vw, 3.4rem)', lineHeight: 1.08, textWrap: 'balance' }}>Nos vemos en directo el jueves 14 de enero.</h2>
          <p style={{ maxWidth: '34em', color: 'rgba(255,255,255,0.8)' }}>Reserva tu plaza y te mando el enlace por email y por WhatsApp.</p>
          <a href="#registro" onClick={scrollToForm} className="btn-coral" style={{ textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 700 }}>Reservar mi plaza gratis</a>
        </div>
      </section>

      {/* ── Pie ── */}
      <section style={{ background: 'white', padding: '3rem 1rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.3rem', textAlign: 'center' }}>
        <p style={{ fontWeight: 700 }}>Jueves 14 de enero de 2027 · 21:00 h</p>
        <p style={{ fontSize: '0.9rem', color: 'rgba(26,26,26,0.6)' }}>Hora España</p>
        <p style={{ ...serif, fontStyle: 'italic', fontSize: '1.4rem', marginTop: '1rem' }}>Con cariño, Susana</p>
        <p style={{ ...eyebrow, fontSize: '0.75rem', color: 'rgba(26,26,26,0.6)' }}>Esencial Susana Ares</p>
      </section>
    </div>
  );
}
