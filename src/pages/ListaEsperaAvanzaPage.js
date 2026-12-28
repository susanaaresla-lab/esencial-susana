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

const BARRA_TEXTO = 'Edición de enero · Máximo 10 plazas · Empieza el 11 de enero';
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

const PROBLEMAS = [
  ['01', 'Tu base ya está construida', 'Actívate te dio los cimientos. Ahora toca seguir trabajando tu abdomen: fortalecerlo, seguir reduciendo y mantener un abdomen profundo fuerte.'],
  ['02', 'Subimos la intensidad', 'Activamos tu abdomen con ejercicios sin impacto y también con impacto, de forma progresiva y segura.'],
  ['03', 'La novedad: ejercicios con impacto', 'Te los voy enseñando poco a poco, para que los hagas con control y sin miedo.'],
  ['04', 'Y al final, fuerza', 'Al final del programa trabajamos fuerza para seguir construyendo músculo y que tu transformación sea aún mayor.'],
];

const PLAZAS = [
  ['10', 'plazas máximo por edición'],
  ['3', 'ediciones al año'],
  ['Enero', 'esta es la edición'],
];

const INCLUYE = [
  ['36', 'entrenamientos', '3 rutinas a la semana durante 3 meses.'],
  ['8', 'domingos de mente', 'Un vídeo de trabajo de mente en domingo, para cerrar la semana.'],
  ['3', 'bonus', 'Forman parte del camino, dentro del programa.'],
];

const MESES = [
  ['MES 1', 'Base estable', 'Más intenso que Actívate, aún sin impacto. Y en tu mente: descubrir quién eres hoy.'],
  ['MES 2', 'Evolución', 'Llega el impacto, poco a poco y de forma segura. Y en tu mente: soltar lo que te pesa.'],
  ['MES 3', 'Transformación', 'Fuerza y resistencia para ver y sentir la diferencia. Y en tu mente: construir tu mejor versión.'],
];

const VENTAJAS = [
  ['1. Rellena el formulario', 'Déjame tu nombre y tu email. No te compromete a nada.'],
  ['2. Te respondo en 24–48 horas', 'Te digo si todavía hay plazas y, si queda, te mando el enlace para reservar la tuya. Empezamos el 11 de enero.'],
];

const SI_ES = [
  'Ya completaste Actívate',
  'Han pasado al menos 5 meses desde tu parto o cesárea',
  'Quieres subir la intensidad de forma segura',
  'Estás lista para comprometerte 3 meses contigo',
];

const NO_ES = [
  'Aún no has hecho Actívate',
  'Han pasado menos de 5 meses desde el parto',
  'Tu médico te ha desaconsejado el impacto',
];

const FAQS = [
  { q: '¿Cuándo empieza Avanza?', a: 'La edición de enero, la primera del año, empieza el 11 de enero para todas.' },
  { q: '¿Cuántas plazas hay?', a: 'Máximo 10 plazas en cada edición, y hay 3 ediciones al año. Esta es la edición de enero.' },
  { q: '¿Necesito haber hecho Actívate?', a: 'Sí. Avanza parte de la base que construyes en Actívate.' },
  { q: '¿En qué se diferencia de Actívate?', a: 'Todo el contenido es nuevo: más intensidad, impacto progresivo y 8 domingos de trabajo de mente durante los 3 meses.' },
  { q: '¿Podré pagarlo a plazos?', a: 'Sí. Son 499 € en un único pago, que es la opción más económica. Si lo prefieres, también puedes pagarlo en 2 o 3 cuotas; en ese caso el total es un poco más alto.' },
  { q: '¿Escribirte me compromete a algo?', a: 'No. Te digo si quedan plazas y cómo reservar la tuya. Decides después.' },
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
        <meta name="description" content="Avanza: el programa de 3 meses para madres que ya completaron Actívate. Edición de enero con un máximo de 10 plazas. Empieza el 11 de enero." />
        <meta property="og:title" content="Avanza · Programa de 3 meses" />
        <meta property="og:description" content="Reconectar fue el inicio. Ahora toca transformarte. Programa de 3 meses, continuación de Actívate." />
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
            <span style={{ alignSelf: 'flex-start', background: INK, color: '#fff', fontWeight: 700, fontSize: '0.75rem', letterSpacing: '0.12em', padding: '0.5rem 0.9rem', borderRadius: 999, textTransform: 'uppercase' }}>✦ El siguiente paso después de Actívate</span>
            <h1 style={{ ...serif, margin: 0, fontWeight: 400, fontSize: 'clamp(2.6rem, 6.5vw, 4rem)', lineHeight: 1.05 }}>Reconectar fue el inicio. Ahora toca transformarte.</h1>
            <p style={{ margin: 0, fontSize: 'clamp(1.05rem, 2vw, 1.25rem)', lineHeight: 1.5, color: '#333' }}>Avanza es mi programa de 3 meses para mamás que ya tienen la base y quieren más: más fuerza, más intensidad y más confianza en sí mismas. La edición de enero empieza el 11 de enero y solo hay 10 plazas.</p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '0.6rem' }}>
              {PLAZAS.map(([n, t]) => (
                <div key={t} style={{ background: INK, color: '#fff', borderRadius: 14, padding: '0.8rem 0.8rem', display: 'flex', flexDirection: 'column', gap: '0.15rem' }}>
                  <span style={{ ...serif, fontWeight: 700, fontSize: 'clamp(1.5rem, 5vw, 2.1rem)', lineHeight: 1, color: CORAL }}>{n}</span>
                  <span style={{ fontSize: '0.8rem', lineHeight: 1.3 }}>{t}</span>
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', background: SAND, borderRadius: 12, padding: '1.5rem' }}>
              <b style={{ fontSize: '1rem' }}>Escríbeme para saber si todavía hay plazas. Máximo 10 plazas.</b>
              <p style={{ margin: 0, fontSize: '1.05rem', lineHeight: 1.45 }}><strong style={{ color: CORAL }}>Empezamos el 11 de enero, ¡date prisa!</strong> <strong>Las inscripciones cierran el domingo 10 a las 23:00 h.</strong></p>
              <EOForm instanceId="hero" />
              <span style={{ fontSize: '0.88rem', color: '#555' }}>Te respondo en 24–48 horas. También te enviaré contenido útil y avisos de mis programas.</span>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem 1rem', alignItems: 'center', border: `1.5px solid ${CORAL}`, borderRadius: 12, padding: '1rem 1.25rem' }}>
              <span style={{ ...serif, fontWeight: 700, fontSize: '1.65rem' }}>499 € en un único pago</span>
              <span style={{ fontSize: '1rem', color: '#444' }}>También puedes pagarlo en 2 o 3 cuotas.</span>
            </div>
          </div>
          <div style={{ minWidth: 0, width: '100%', maxWidth: 600, justifySelf: 'center', aspectRatio: '4 / 5', borderRadius: 28, overflow: 'hidden', background: '#EAE3DA' }}>
            <img src="/images/susana-ejercicio.JPG" alt="Susana Ares entrenando — Avanza" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top', display: 'block' }} />
          </div>
        </div>
      </section>

      {/* ── Pasos ── */}
      <section style={{ background: INK, color: '#fff' }}>
        <div style={{ maxWidth: 900, margin: '0 auto', padding: '4rem 1.5rem', display: 'flex', flexWrap: 'wrap', gap: '1.5rem', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
          <div style={{ flex: '1 1 240px', border: '1.5px solid #444', borderRadius: 20, padding: '1.5rem' }}>
            <span style={{ fontSize: '0.8rem', letterSpacing: '0.12em', color: '#bbb' }}>PASO 1 · 4 SEMANAS</span>
            <div style={{ ...serif, fontWeight: 700, fontSize: '1.9rem', marginTop: 6 }}>Actívate ✓</div>
            <div style={{ color: '#ccc', marginTop: 4 }}>Recuperas la base</div>
          </div>
          <div style={{ fontSize: '2rem', color: CORAL }}>→</div>
          <div style={{ flex: '1 1 240px', background: CORAL, color: BG, borderRadius: 20, padding: '1.5rem' }}>
            <span style={{ fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.12em' }}>PASO 2 · 3 MESES</span>
            <div style={{ ...serif, fontWeight: 700, fontSize: '1.9rem', marginTop: 6 }}>Avanza</div>
            <div style={{ marginTop: 4 }}>Te transformas</div>
          </div>
        </div>
      </section>

      {/* ── ¿Terminaste Actívate? ── */}
      <section style={{ maxWidth: 1120, margin: '0 auto', padding: '5rem 1.5rem', display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', maxWidth: 760 }}>
          <span style={eyebrow()}>¿Terminaste Actívate?</span>
          <h2 style={h2()}>Notaste el cambio. Y ahora te preguntas: ¿qué hago para no perderlo?</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.25rem' }}>
          {PROBLEMAS.map(([n, t, d]) => (
            <div key={n} style={{ background: SAND, borderRadius: 22, padding: '1.75rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <span style={{ ...serif, fontWeight: 700, fontSize: '2.5rem', color: CORAL, lineHeight: 1 }}>{n}</span>
              <h3 style={{ margin: 0, fontSize: '1.3rem', lineHeight: 1.25 }}>{t}</h3>
              <p style={{ margin: 0, fontSize: '1rem', lineHeight: 1.55, color: '#444' }}>{d}</p>
            </div>
          ))}
        </div>
        <p style={{ ...serif, margin: 0, fontWeight: 600, fontSize: 'clamp(1.6rem, 3.5vw, 2.1rem)', lineHeight: 1.25, color: CORAL, maxWidth: 820 }}>Actívate fue el comienzo de tu transformación. Después de Avanza vas a notar muchísimo más los cambios.</p>
      </section>

      {/* ── Qué incluye ── */}
      <section style={{ background: INK, color: '#fff' }}>
        <div style={{ maxWidth: 1120, margin: '0 auto', padding: '5rem 1.5rem', display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
          <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', gap: '0.75rem', alignItems: 'center' }}>
            <span style={eyebrow()}>Qué incluye Avanza</span>
            <h2 style={h2({ color: '#fff' })}>Todo lo que vas a tener en 3 meses.</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.25rem' }}>
            {INCLUYE.map(([n, t, d]) => (
              <div key={t} style={{ border: '1.5px solid #444', borderRadius: 22, padding: '2rem 1.5rem', textAlign: 'center', display: 'flex', flexDirection: 'column', gap: '0.4rem', alignItems: 'center' }}>
                <span style={{ ...serif, fontWeight: 700, fontSize: 'clamp(4rem, 9vw, 5.5rem)', lineHeight: 1, color: CORAL }}>{n}</span>
                <span style={{ fontSize: '1.2rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>{t}</span>
                <span style={{ fontSize: '1rem', lineHeight: 1.5, color: '#ccc' }}>{d}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Adelanto ── */}
      <section style={{ background: ROSE }}>
        <div style={{ maxWidth: 1120, margin: '0 auto', padding: '5rem 1.5rem', display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
          <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', gap: '0.75rem', alignItems: 'center' }}>
            <span style={eyebrow()}>Un adelanto de lo que te espera</span>
            <h2 style={h2()}>3 meses. 3 transformaciones.</h2>
            <p style={{ margin: 0, fontSize: '1.1rem', color: '#444', maxWidth: 640 }}>Cuerpo y mente, siempre juntos. Cada mes tiene un objetivo claro.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.25rem' }}>
            {MESES.map(([m, t, d]) => (
              <div key={m} style={{ background: BG, borderRadius: 22, padding: '2rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <span style={eyebrow()}>{m}</span>
                <h3 style={{ ...serif, margin: 0, fontWeight: 700, fontSize: '1.7rem' }}>{t}</h3>
                <p style={{ margin: 0, fontSize: '1rem', lineHeight: 1.55, color: '#444' }}>{d}</p>
              </div>
            ))}
          </div>
          <div style={{ background: INK, color: '#fff', borderRadius: 24, padding: '2rem', display: 'flex', flexWrap: 'wrap', gap: '1.5rem', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ flex: '999 1 420px', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <span style={eyebrow()}>Y hay más…</span>
              <p style={{ margin: 0, fontSize: '1.1rem', lineHeight: 1.55 }}>3 bonus que forman parte del camino. Escríbeme y te lo cuento con detalle.</p>
            </div>
            <a href="#apuntate" onClick={goForm} style={{ flex: '0 0 auto', background: CORAL, color: BG, textDecoration: 'none', fontWeight: 600, fontSize: '1rem', letterSpacing: '0.03em', padding: '1.1rem 1.75rem', borderRadius: 4 }}>Quiero que me lo cuentes</a>
          </div>
        </div>
      </section>

      {/* ── Testimonio de Estefanía ── */}
      <section style={{ maxWidth: 900, margin: '0 auto', padding: '5rem 1.5rem 0', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', gap: '0.75rem', alignItems: 'center' }}>
          <span style={eyebrow()}>Ella ya ha terminado Avanza</span>
          <h2 style={h2()}>«¡Ha merecido muchísimo la pena!»</h2>
        </div>
        <div style={{ background: SAND, borderRadius: 22, overflow: 'hidden' }}>
          <img src="/images/estefania-avanza-antes-despues.jpg" alt="Estefanía, antes y después de Avanza" width="1612" height="800" loading="lazy" style={{ width: '100%', height: 'auto', display: 'block' }} />
          <div style={{ padding: 'clamp(1.5rem, 4vw, 2.25rem)', display: 'flex', flexDirection: 'column', gap: '1rem', fontSize: '1.1rem', lineHeight: 1.6, color: '#333' }}>
            <p style={{ margin: 0 }}>«Estoy súper contenta y orgullosa de haber llegado hasta el final. He notado muchísimos cambios físicos y también a nivel mental, que ha sido una parte genial del programa.</p>
            <p style={{ margin: 0 }}>Más allá de los cambios físicos, me siento mucho más cómoda conmigo misma, feliz con mi evolución y muy orgullosa de todo lo conseguido.»</p>
            <p style={{ margin: 0, fontWeight: 700, color: INK }}>Estefanía</p>
          </div>
        </div>
      </section>

      {/* ── ¿Por qué apuntarte? ── */}
      <section style={{ maxWidth: 1000, margin: '0 auto', padding: '5rem 1.5rem', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        <h2 style={h2({ textAlign: 'center' })}>¿Cómo conseguir tu plaza?</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.25rem' }}>
          {VENTAJAS.map(([t, d]) => (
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
          <h2 style={h2({ textAlign: 'center' })}>Avanza es para ti si…</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: '1.25rem' }}>
            <div style={{ background: BG, borderRadius: 22, padding: '2rem', display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '1.05rem', lineHeight: 1.5 }}>
              <b style={{ color: CORAL, letterSpacing: '0.1em', fontSize: '0.85rem' }}>SÍ ES PARA TI</b>
              {SI_ES.map((t) => <div key={t}>✓ {t}</div>)}
            </div>
            <div style={{ background: BG, borderRadius: 22, padding: '2rem', display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '1.05rem', lineHeight: 1.5 }}>
              <b style={{ color: '#555', letterSpacing: '0.1em', fontSize: '0.85rem' }}>TODAVÍA NO ES PARA TI</b>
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
          <p style={{ margin: 0 }}>Mamá de tres, con dos partos y una cesárea. Me formé como especialista en recuperación postcesárea y he acompañado a más de 3.000 mamás.</p>
          <p style={{ margin: 0 }}>Avanza es el siguiente capítulo. Y quiero que lo vivas conmigo.</p>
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
          <h2 style={h2({ fontSize: 'clamp(2.2rem, 5vw, 3rem)' })}>¿Lista para el siguiente nivel?</h2>
          <p style={{ margin: 0, fontSize: '1.15rem', color: '#ccc' }}>Escríbeme para saber si todavía hay plazas en la edición de enero. Máximo 10 plazas. 499 € en un único pago, o en 2 o 3 cuotas.</p>
          <p style={{ margin: 0, fontSize: '1.2rem', lineHeight: 1.45 }}><strong style={{ color: CORAL }}>Empezamos el 11 de enero, ¡date prisa!</strong> <strong>Las inscripciones cierran el domingo 10 a las 23:00 h.</strong></p>
          <EOForm instanceId="bottom" />
          <span style={{ fontSize: '0.88rem', color: '#bbb' }}>Te enviaré contenido útil y avisos de mis programas. Puedes darte de baja cuando quieras.</span>
        </div>
      </section>
    </div>
  );
}
