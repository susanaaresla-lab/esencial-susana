import { useState, useEffect, useRef } from 'react';
import { Helmet } from 'react-helmet-async';
import { Check } from 'lucide-react';

const VIDEO_ID = 'q0hSQVz4z8o';
const WHATSAPP_URL = 'https://chat.whatsapp.com/F8TtukhhJS0BSlvAguplXS?mode=gi_t';

// Fechas reales del lanzamiento de enero de 2027. La página cambia sola cuando pasan.
const FIN_CLASE_DUDAS = new Date('2027-01-07T21:30:00+01:00');
const FIN_CLASE_DIRECTO = new Date('2027-01-14T21:30:00+01:00');
const FIN_OFERTA = new Date('2027-01-16T23:00:00+01:00');

const PAGO_97 = 'https://pay.hotmart.com/M106127773H?checkoutMode=10';
const PAGO_147 = 'https://pay.hotmart.com/M106127773H?off=4aeiw6m5&checkoutMode=10&bid=1796544420589';

function getDirecto() {
  const ahora = Date.now();
  if (ahora < FIN_CLASE_DUDAS) {
    return {
      t: 'Todas tus dudas, resueltas en directo',
      d: 'Jueves 7 de enero, 21:00 h (España). Me preguntas lo que quieras y te respondo yo. El enlace solo lo comparto en el grupo.',
    };
  }
  if (ahora < FIN_CLASE_DIRECTO) {
    return {
      t: 'Mi próxima clase en directo',
      d: 'Jueves 14 de enero, 21:00 h (España). Te explico por dónde empezar, paso a paso. En el grupo te aviso y te paso el enlace.',
    };
  }
  return {
    t: 'Un sitio donde preguntar tus dudas',
    d: 'Me escribes en el grupo lo que te preocupa y te leo yo.',
  };
}

const serif = { fontFamily: 'var(--serif)' };
const suave = 'rgba(26,26,26,0.75)';

function BotonWhatsApp({ children, style }) {
  return (
    <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn-coral"
      style={{ fontSize: '1.1rem', fontWeight: 700, padding: '1.15rem 1.5rem', width: '100%', maxWidth: 460, textAlign: 'center', ...style }}>
      {children}
    </a>
  );
}

function Paso({ hecho, n, children }) {
  return (
    <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.95rem', fontWeight: 600 }}>
      <span aria-hidden="true" style={{ width: 26, height: 26, borderRadius: '50%', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.85rem', background: hecho ? 'var(--coral)' : 'transparent', color: hecho ? 'white' : 'var(--coral)', border: '2px solid var(--coral)' }}>
        {hecho ? <Check size={14} strokeWidth={3} /> : n}
      </span>
      {children}
    </li>
  );
}

export default function GraciasMasterclassPage() {
  const grupoRef = useRef(null);
  const [barraVisible, setBarraVisible] = useState(true);
  const directo = getDirecto();
  const enOferta = Date.now() < FIN_OFERTA;

  // La barra fija se esconde cuando ya se ve el botón del grupo (o lo que va después).
  useEffect(() => {
    const comprobar = () => {
      if (grupoRef.current) setBarraVisible(grupoRef.current.getBoundingClientRect().bottom > window.innerHeight);
    };
    comprobar();
    window.addEventListener('scroll', comprobar, { passive: true });
    window.addEventListener('resize', comprobar);
    return () => {
      window.removeEventListener('scroll', comprobar);
      window.removeEventListener('resize', comprobar);
    };
  }, []);

  const beneficios = [
    directo,
    { t: 'Recomendaciones para empezar tu recuperación', d: 'Qué hacer primero y qué dejar para más adelante, en mensajes cortos que lees en un minuto.' },
    { t: 'Guías en PDF', d: 'Para que las guardes y vuelvas a ellas cuando las necesites.' },
    { t: 'Otras madres que están como tú', d: 'Que también empiezan, también tienen dudas y también sacan ratitos de donde no los hay.' },
  ];

  return (
    <div style={{ minHeight: '100vh', background: 'var(--white)', fontFamily: 'var(--sans)', lineHeight: 1.6 }}>

      <Helmet>
        <title>Tu clase gratuita ya está lista | Esencial Susana Ares</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      {/* ── Cabecera mínima ── */}
      <div style={{ textAlign: 'center', padding: '1.5rem 1.5rem 0' }}>
        <div style={{ ...serif, fontSize: '1.4rem', letterSpacing: '0.2em', lineHeight: 1 }}>ESENCIAL</div>
        <div style={{ fontWeight: 600, fontSize: '0.65rem', letterSpacing: '0.25em', textTransform: 'uppercase', color: 'var(--coral)', marginTop: 2 }}>Susana Ares</div>
      </div>

      {/* ── Clase ── */}
      <section style={{ padding: '1.5rem 1.25rem 2.5rem' }}>
        <div style={{ maxWidth: 720, margin: '0 auto', textAlign: 'center' }}>
          <ol style={{ listStyle: 'none', padding: 0, margin: '0 0 1.25rem', display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.5rem 1.5rem' }}>
            <Paso hecho>Tu clase, lista</Paso>
            <Paso n="2">Únete al grupo</Paso>
          </ol>
          <h1 style={{ ...serif, fontSize: 'clamp(2.1rem, 6vw, 3.1rem)', fontWeight: 600, lineHeight: 1.1, marginBottom: '0.6rem', textWrap: 'balance' }}>
            Tu clase ya está lista. Te falta <em style={{ color: 'var(--coral)' }}>un paso</em>.
          </h1>
          <p style={{ fontSize: '1.05rem', color: suave, maxWidth: '32em', margin: '0 auto 1.5rem' }}>
            Puedes verla ahora o a ratitos. Y antes de irte, entra al grupo: ahí seguimos juntas.
          </p>
          <div style={{ position: 'relative', width: '100%', paddingBottom: '56.25%', borderRadius: 8, overflow: 'hidden', boxShadow: '0 4px 24px rgba(0,0,0,0.12)' }}>
            <iframe
              src={`https://www.youtube.com/embed/${VIDEO_ID}?rel=0&playsinline=1`}
              title="Clase gratuita de Susana Ares"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', border: 0 }}
            />
          </div>
        </div>
      </section>

      {/* ── Grupo de WhatsApp (lo principal) ── */}
      <section style={{ background: 'var(--peach)', padding: '3rem 1.25rem' }}>
        <div style={{ maxWidth: 600, margin: '0 auto', textAlign: 'center' }}>
          <p style={{ fontWeight: 700, fontSize: '0.85rem', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.6rem' }}>Paso 2 · Mi grupo de WhatsApp gratuito</p>
          <h2 style={{ ...serif, fontSize: 'clamp(2rem, 5.5vw, 2.8rem)', fontWeight: 600, lineHeight: 1.12, marginBottom: '0.8rem', textWrap: 'balance' }}>
            No te quedes solo con la clase. Empieza acompañada.
          </h2>
          <p style={{ fontSize: '1.05rem', color: suave, marginBottom: '1.75rem' }}>
            Después de mi cesárea nadie me explicó por dónde empezar. En este grupo, tú sí tienes a quién preguntar.
          </p>

          <p style={{ fontWeight: 700, textAlign: 'left', marginBottom: '0.9rem' }}>Dentro te comparto:</p>
          <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 1.75rem', display: 'flex', flexDirection: 'column', gap: '1rem', textAlign: 'left' }}>
            {beneficios.map(({ t, d }) => (
              <li key={t} style={{ display: 'flex', gap: '0.75rem' }}>
                <Check size={20} strokeWidth={3} aria-hidden="true" style={{ color: 'var(--coral)', flexShrink: 0, marginTop: 3 }} />
                <span><strong>{t}.</strong> <span style={{ color: suave }}>{d}</span></span>
              </li>
            ))}
          </ul>

          <div ref={grupoRef}><BotonWhatsApp>Quiero entrar al grupo</BotonWhatsApp></div>
          <p style={{ fontSize: '0.95rem', color: suave, marginTop: '0.9rem' }}>Es gratis y puedes salir cuando quieras.</p>
        </div>
      </section>

      {/* ── Mensaje de una alumna ── */}
      <section style={{ padding: '3rem 1.25rem' }}>
        <div style={{ maxWidth: 560, margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ ...serif, fontSize: 'clamp(1.7rem, 4.5vw, 2.2rem)', fontWeight: 600, lineHeight: 1.2, marginBottom: '1.25rem', textWrap: 'balance' }}>
            Ella tampoco se atrevía a empezar
          </h2>
          <blockquote style={{ margin: 0, background: 'white', borderRadius: 8, padding: '1.5rem', textAlign: 'left', boxShadow: '0 2px 14px rgba(0,0,0,0.07)' }}>
            <p style={{ fontSize: '1.05rem', margin: 0 }}>
              «No hacía nada por miedo a que fuera malo para la cesárea […]. De esta manera me he ido animando a tener más actividad y quitarme un poco el “miedo” que tenía».
            </p>
            <footer style={{ fontSize: '0.9rem', color: suave, marginTop: '0.75rem' }}>Una alumna de Actívate</footer>
          </blockquote>
          <p style={{ marginTop: '1.25rem', color: suave }}>Ya he acompañado a más de 3.000 madres. Me encantará acompañarte a ti.</p>
        </div>
      </section>

      {/* ── Actívate (secundario) ── */}
      <section style={{ background: 'var(--beige)', padding: '2.75rem 1.25rem' }}>
        <div style={{ maxWidth: 520, margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ ...serif, fontSize: 'clamp(1.6rem, 4vw, 2rem)', fontWeight: 600, lineHeight: 1.2, marginBottom: '0.6rem' }}>¿Prefieres empezar ya?</h2>
          <p style={{ color: suave, marginBottom: '1.25rem' }}>
            Actívate es mi programa de 4 semanas: rutinas de 15 a 30 minutos, en casa y sin impacto.{' '}
            {enOferta
              ? <><strong style={{ color: 'var(--black)' }}>97 €</strong> en vez de 147 €, en un solo pago.</>
              : <><strong style={{ color: 'var(--black)' }}>147 €</strong>, en un solo pago.</>}
          </p>
          <a href={enOferta ? PAGO_97 : PAGO_147} style={{ display: 'inline-block', padding: '0.9rem 1.75rem', border: '2px solid var(--black)', borderRadius: 4, color: 'var(--black)', fontWeight: 600, textDecoration: 'none' }}>
            Empezar con Actívate
          </a>
          <p style={{ fontSize: '0.9rem', color: suave, marginTop: '1rem' }}>
            Desde 2 meses después de una cesárea o 40 días después de un parto vaginal, con el visto bueno de tu médico o matrona.
          </p>
        </div>
      </section>

      <p style={{ textAlign: 'center', fontSize: '0.9rem', color: suave, padding: '2rem 1.25rem 2.5rem', margin: 0 }}>
        ¿Algún problema para ver la clase? Escríbeme a{' '}
        <a href="mailto:info@esencialsusanaares.com" style={{ color: 'var(--black)', fontWeight: 600 }}>info@esencialsusanaares.com</a>
      </p>

      {/* ── Barra fija: quien no baja también ve el grupo ── */}
      {barraVisible && (
        <div style={{ position: 'fixed', left: 0, right: 0, bottom: 0, zIndex: 50, background: 'var(--white)', boxShadow: '0 -2px 16px rgba(0,0,0,0.12)', padding: '0.7rem 1rem', textAlign: 'center' }}>
          <BotonWhatsApp style={{ fontSize: '1rem', padding: '0.9rem 1rem' }}>Entrar al grupo de WhatsApp</BotonWhatsApp>
        </div>
      )}
    </div>
  );
}
