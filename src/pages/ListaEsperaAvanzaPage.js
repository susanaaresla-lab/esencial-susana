import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ChevronDown } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import { useState, useEffect } from 'react';

const EO_FORM_ID = 'a5cac8e0-631c-11f1-9540-43fc2d9c895b';

const INK = '#1A1A1A';
const BG = '#FAFAF8';
const SAND = '#F2EDE6';
const ROSE = '#FBF1EE';
const CORAL = '#E8735A';

const serif = { fontFamily: 'var(--serif)' };

const BARRA_TEXTO = 'Avanza · 3 meses · 1 a 1 conmigo';
const BARRA = { background: INK, color: '#fff', textAlign: 'center', padding: '0.75rem 1.25rem', fontSize: '0.88rem', letterSpacing: '0.04em', textTransform: 'uppercase' };

function EOForm({ instanceId = 'default' }) {
  const containerId = `eo-form-container-avanza-${instanceId}`;
  useEffect(() => {
    const container = document.getElementById(containerId);
    if (!container) return;
    const script = document.createElement('script');
    script.src = `https://eomail4.com/form/${EO_FORM_ID}.js`;
    script.setAttribute('data-form', EO_FORM_ID);
    script.async = true;
    container.appendChild(script);
    return () => { container.innerHTML = ''; };
  }, [containerId]);
  return (
    <div style={{ background: '#FFFFFF', borderRadius: 8, padding: '1.5rem', boxShadow: '0 4px 32px rgba(0,0,0,0.08)', width: '100%', maxWidth: 460, textAlign: 'left', color: INK }}>
      <div id={containerId} />
    </div>
  );
}

const BENEFICIOS = [
  'Elimina la flacidez del abdomen sin dolor',
  'Recupera tu físico natural',
  'Eleva tu autoestima y confianza',
  'Aumenta tu energía y disfruta de sentirte bien contigo misma y con tu cuerpo',
  'Mejora tu estado de ánimo para crear una mejor relación con tu familia',
];

const INCLUYE = [
  ['Acompañamiento 1 a 1', 'Nos vemos tú y yo, para trabajar también la mentalidad y resolver tus dudas.'],
  ['Un programa hecho para ti', 'Ejercicios personalizados, según tu momento y lo que tu cuerpo necesita.'],
  ['Rutinas grabadas', 'Para entrenar conmigo desde casa, cuando mejor te venga.'],
  ['Seguimiento cercano', 'Estoy a tu lado durante el proceso, para darte apoyo y que no lo dejes a medias.'],
];

const PASOS = [
  ['1. Rellena el formulario', 'Déjame tu nombre y tu email. No te compromete a nada.'],
  ['2. Te escribo en 24–48 horas', 'Me cuentas cómo estás y qué necesitas.'],
  ['3. Hablamos en una llamada', 'Te explico cómo sería Avanza para ti y decides con calma.'],
];

const SI_ES = [
  'Eres madre y quieres volver a sentirte bien en tu cuerpo',
  'Has probado rutinas sueltas y no sabes qué necesitas tú',
  'Quieres a alguien a tu lado, no otro programa que haces sola',
  'Estás lista para dedicarte 3 meses a ti',
];

const NO_ES = [
  'Tu médico te ha desaconsejado hacer ejercicio por ahora',
  'Buscas rutinas sueltas, sin acompañamiento',
];

const FAQS = [
  { q: '¿Cuánto dura Avanza?', a: '3 meses, en los que te acompaño 1 a 1.' },
  { q: '¿Es igual para todas?', a: 'No. Preparo los ejercicios para ti, según tu momento y lo que tu cuerpo necesita.' },
  { q: '¿Y si hace mucho que no hago ejercicio?', a: 'Empezamos desde donde estás. Por eso el programa es personalizado.' },
  { q: '¿Es solo ejercicio?', a: 'No. También trabajamos la mentalidad y tienes mi apoyo durante todo el proceso.' },
  { q: '¿Escribirte me compromete a algo?', a: 'No. Hablamos, te cuento cómo funciona y decides después.' },
];

function FaqItem({ q, a, defaultOpen }) {
  const [open, setOpen] = useState(!!defaultOpen);
  return (
    <div onClick={() => setOpen(!open)} style={{ background: BG, borderRadius: 16, padding: '1.3rem 1.6rem', cursor: 'pointer' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
        <p style={{ fontWeight: 700, fontSize: '1.1rem', lineHeight: 1.4 }}>{q}</p>
        <ChevronDown size={18} style={{ color: CORAL, flexShrink: 0, transform: open ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s ease' }} />
      </div>
      {open && <p style={{ fontSize: '1rem', lineHeight: 1.6, color: '#444', marginTop: '0.75rem' }}>{a}</p>}
    </div>
  );
}

const eyebrow = (color) => ({ fontSize: '0.85rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: color || CORAL });
const h2 = (extra) => ({ ...serif, fontWeight: 700, fontSize: 'clamp(2rem, 4.6vw, 2.75rem)', lineHeight: 1.08, margin: 0, ...extra });

export default function ListaEsperaAvanzaPage() {
  const navigate = useNavigate();

  const goForm = (e) => {
    e.preventDefault();
    document.getElementById('apuntate')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <div style={{ paddingTop: 64, background: BG, color: INK, fontFamily: 'var(--sans)' }}>
      <Helmet>
        <title>Avanza · Programa de 3 meses | Esencial Susana Ares</title>
        <meta name="description" content="Avanza: 3 meses de acompañamiento 1 a 1 con Susana Ares y un programa personalizado para ti, para recuperarte después de ser madre." />
        <meta property="og:title" content="Avanza · Programa de 3 meses" />
        <meta property="og:description" content="Vuelve a enamorarte de ti y recupera tu felicidad como madre. 3 meses de acompañamiento 1 a 1." />
        <meta property="og:image" content="https://esencialsusanaares.com/images/susana-og-new.jpg" />
        <meta property="og:url" content="https://esencialsusanaares.com/programa-avanza" />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:image" content="https://esencialsusanaares.com/images/susana-og-new.jpg" />
      </Helmet>

      {/* ── Barra superior (fija): una copia invisible reserva el sitio y otra se queda fija ── */}
      <div aria-hidden="true" style={{ visibility: 'hidden', ...BARRA }}>{BARRA_TEXTO}</div>
      <div style={{ position: 'fixed', top: 64, left: 0, right: 0, zIndex: 90, ...BARRA }}>{BARRA_TEXTO}</div>

      {/* ── Portada ── */}
      <section style={{ maxWidth: 1240, margin: '0 auto', padding: '2.5rem 1.5rem 4rem' }}>
        <button className="btn-back" style={{ marginBottom: '2rem' }} onClick={() => { navigate('/'); window.scrollTo(0, 0); }}>
          <ArrowLeft size={15} /> Volver al inicio
        </button>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 420px), 1fr))', gap: '3rem', alignItems: 'center' }}>
          <div style={{ minWidth: 0, display: 'flex', flexDirection: 'column', gap: '1.4rem' }}>
            <span style={{ alignSelf: 'flex-start', background: INK, color: '#fff', fontWeight: 700, fontSize: '0.75rem', letterSpacing: '0.12em', padding: '0.5rem 0.9rem', borderRadius: 999, textTransform: 'uppercase' }}>✦ Para madres</span>
            <h1 style={{ ...serif, margin: 0, fontWeight: 400, fontSize: 'clamp(2.6rem, 6.5vw, 4rem)', lineHeight: 1.05 }}>Vuelve a enamorarte de ti y recupera tu felicidad como madre.</h1>
            <p style={{ margin: 0, fontSize: 'clamp(1.05rem, 2vw, 1.25rem)', lineHeight: 1.5, color: '#333' }}>Avanza es mi programa de 3 meses para madres. Te acompaño 1 a 1, con ejercicios personalizados para ti y trabajando cuerpo y mente a la vez.</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', background: SAND, borderRadius: 12, padding: '1.5rem' }}>
              <b style={{ fontSize: '1rem' }}>¿Quieres saber si Avanza es para ti?</b>
              <p style={{ margin: 0, fontSize: '1.05rem', lineHeight: 1.45 }}>Déjame tus datos y te cuento cómo sería para ti.</p>
              <EOForm instanceId="hero" />
              <span style={{ fontSize: '0.88rem', color: '#555' }}>Te respondo en 24–48 horas. También te enviaré contenido útil y avisos de mis programas.</span>
            </div>
          </div>
          <div style={{ minWidth: 0, width: '100%', maxWidth: 600, justifySelf: 'center', aspectRatio: '4 / 5', borderRadius: 28, overflow: 'hidden', background: '#EAE3DA' }}>
            <img src="/images/susana-ejercicio.JPG" alt="Susana Ares entrenando — Avanza" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top', display: 'block' }} />
          </div>
        </div>
      </section>

      {/* ── Beneficios ── */}
      <section style={{ background: ROSE }}>
        <div style={{ maxWidth: 820, margin: '0 auto', padding: '5rem 1.5rem', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', gap: '0.75rem', alignItems: 'center' }}>
            <span style={eyebrow()}>Para qué es Avanza</span>
            <h2 style={h2()}>Tu cuerpo, tu energía y tú.</h2>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
            {BENEFICIOS.map((t) => (
              <div key={t} style={{ background: BG, borderRadius: 16, padding: '1.2rem 1.5rem', display: 'flex', gap: '0.9rem', fontSize: '1.1rem', lineHeight: 1.45 }}>
                <span style={{ color: CORAL, fontWeight: 700 }}>✓</span>
                <span>{t}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Qué incluye ── */}
      <section style={{ background: INK, color: '#fff' }}>
        <div style={{ maxWidth: 1120, margin: '0 auto', padding: '5rem 1.5rem', display: 'flex', flexDirection: 'column', gap: '2.5rem', alignItems: 'center' }}>
          <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', gap: '0.75rem', alignItems: 'center' }}>
            <span style={eyebrow()}>Qué incluye Avanza</span>
            <h2 style={h2({ color: '#fff' })}>3 meses contigo, paso a paso.</h2>
          </div>
          <div style={{ width: '100%', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 400px), 1fr))', gap: '1.25rem' }}>
            {INCLUYE.map(([t, d]) => (
              <div key={t} style={{ border: '1.5px solid #444', borderRadius: 22, padding: '1.75rem', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                <h3 style={{ ...serif, margin: 0, fontWeight: 700, fontSize: '1.5rem', lineHeight: 1.2, color: CORAL }}>{t}</h3>
                <p style={{ margin: 0, fontSize: '1rem', lineHeight: 1.55, color: '#ccc' }}>{d}</p>
              </div>
            ))}
          </div>
          <a href="#apuntate" onClick={goForm} style={{ background: CORAL, color: BG, textDecoration: 'none', fontWeight: 600, fontSize: '1rem', letterSpacing: '0.03em', padding: '1.1rem 1.75rem', borderRadius: 4 }}>Quiero que me lo cuentes</a>
        </div>
      </section>

      {/* ── Testimonio de Estefanía ── */}
      <section style={{ maxWidth: 900, margin: '0 auto', padding: '5rem 1.5rem 0', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', gap: '0.75rem', alignItems: 'center' }}>
          <span style={eyebrow()}>La experiencia de Estefanía</span>
          <h2 style={h2()}>«¡Ha merecido muchísimo la pena!»</h2>
        </div>
        <div style={{ background: SAND, borderRadius: 22, overflow: 'hidden' }}>
          <img src="/images/estefania-avanza-antes-despues.jpg" alt="Estefanía, antes y después de Avanza" width="1612" height="800" loading="lazy" style={{ width: '100%', height: 'auto', display: 'block' }} />
          <div style={{ padding: 'clamp(1.5rem, 4vw, 2.25rem)', display: 'flex', flexDirection: 'column', gap: '1rem', fontSize: '1.1rem', lineHeight: 1.6, color: '#333' }}>
            <p style={{ margin: 0 }}>«Estoy súper contenta y orgullosa de haber llegado hasta el final. He notado muchísimos cambios físicos y también a nivel mental, que ha sido una parte genial del programa.</p>
            <p style={{ margin: 0 }}>Más allá de los cambios físicos, me siento mucho más cómoda conmigo misma, feliz con mi evolución y muy orgullosa de todo lo conseguido.»</p>
            <p style={{ margin: 0, fontWeight: 700, color: INK }}>Estefanía <span style={{ fontWeight: 400, color: '#555' }}>· alumna de una edición anterior de Avanza</span></p>
          </div>
        </div>
      </section>

      {/* ── Cómo empezar ── */}
      <section style={{ maxWidth: 1000, margin: '0 auto', padding: '5rem 1.5rem', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        <h2 style={h2({ textAlign: 'center' })}>¿Cómo empezamos?</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.25rem' }}>
          {PASOS.map(([t, d]) => (
            <div key={t} style={{ border: '1.5px solid #e2e2e2', borderRadius: 22, padding: '1.75rem', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <b style={{ fontSize: '1.25rem' }}>{t}</b>
              <span style={{ fontSize: '1rem', lineHeight: 1.55, color: '#444' }}>{d}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── Para quién ── */}
      <section style={{ background: SAND }}>
        <div style={{ maxWidth: 1000, margin: '0 auto', padding: '5rem 1.5rem', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <h2 style={h2({ textAlign: 'center' })}>¿Es Avanza para ti?</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: '1.25rem' }}>
            <div style={{ background: BG, borderRadius: 22, padding: '2rem', display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '1.05rem', lineHeight: 1.5 }}>
              <b style={{ color: CORAL, letterSpacing: '0.1em', fontSize: '0.85rem' }}>SÍ ES PARA TI SI…</b>
              {SI_ES.map((t) => <div key={t}>✓ {t}</div>)}
            </div>
            <div style={{ background: BG, borderRadius: 22, padding: '2rem', display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '1.05rem', lineHeight: 1.5 }}>
              <b style={{ color: '#555', letterSpacing: '0.1em', fontSize: '0.85rem' }}>NO ES PARA TI SI…</b>
              {NO_ES.map((t) => <div key={t}>✕ {t}</div>)}
            </div>
          </div>
        </div>
      </section>

      {/* ── Susana ── */}
      <section style={{ maxWidth: 1120, margin: '0 auto', padding: '5rem 1.5rem', display: 'flex', flexWrap: 'wrap', gap: '3rem', alignItems: 'center' }}>
        <div style={{ flex: '1 1 320px', minWidth: 0, aspectRatio: '1 / 1', borderRadius: 28, overflow: 'hidden', background: '#EAE3DA' }}>
          <img src="/images/susana-cercana.JPG" alt="Susana Ares" loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top', display: 'block' }} />
        </div>
        <div style={{ flex: '999 1 460px', minWidth: 0, display: 'flex', flexDirection: 'column', gap: '1rem', fontSize: '1.1rem', lineHeight: 1.6, color: '#333' }}>
          <span style={eyebrow()}>Hola, soy Susana</span>
          <h2 style={h2({ fontSize: 'clamp(1.9rem, 4vw, 2.5rem)', lineHeight: 1.1, color: INK })}>No soy una entrenadora más. Soy una madre que lo ha vivido.</h2>
          <p style={{ margin: 0 }}>Madre de tres, con dos partos y una cesárea. Me formé como especialista en recuperación postcesárea y he acompañado a más de 3.000 madres.</p>
          <p style={{ margin: 0 }}>Sé lo que es no saber por dónde empezar. Por eso en Avanza te acompaño yo, de principio a fin.</p>
          <p style={{ margin: 0, fontWeight: 700, color: INK }}>Con cariño, Susana</p>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section style={{ background: SAND }}>
        <div style={{ maxWidth: 820, margin: '0 auto', padding: '5rem 1.5rem', display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
          <h2 style={h2({ textAlign: 'center', marginBottom: '1rem' })}>Preguntas frecuentes</h2>
          {FAQS.map((f, i) => <FaqItem key={f.q} q={f.q} a={f.a} defaultOpen={i === 0} />)}
          <p style={{ margin: '0.6rem 0 0', textAlign: 'center', fontSize: '1rem', color: '#444' }}>
            ¿Otra duda? Escríbeme a <a href="mailto:info@esencialsusanaares.com" style={{ color: INK }}>info@esencialsusanaares.com</a>
          </p>
        </div>
      </section>

      {/* ── Cierre + formulario ── */}
      <section id="apuntate" style={{ background: INK, color: '#fff' }}>
        <div style={{ maxWidth: 760, margin: '0 auto', padding: '6rem 1.5rem', textAlign: 'center', display: 'flex', flexDirection: 'column', gap: '1.4rem', alignItems: 'center' }}>
          <h2 style={h2({ fontSize: 'clamp(2.2rem, 5vw, 3rem)' })}>¿Hablamos?</h2>
          <p style={{ margin: 0, fontSize: '1.15rem', color: '#ccc' }}>Déjame tus datos y te escribo en 24–48 horas para contarte cómo sería Avanza para ti.</p>
          <EOForm instanceId="bottom" />
          <span style={{ fontSize: '0.88rem', color: '#bbb' }}>Te enviaré contenido útil y avisos de mis programas. Puedes darte de baja cuando quieras.</span>
        </div>
      </section>
    </div>
  );
}
