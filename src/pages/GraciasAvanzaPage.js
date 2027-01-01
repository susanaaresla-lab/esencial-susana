import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Check, Mail } from 'lucide-react';

const WHATSAPP_URL = 'https://chat.whatsapp.com/EJmcC0VvL3JKwdMrQPuEP5?mode=gi_t';

export default function GraciasAvanzaPage() {
  const navigate = useNavigate();

  return (
    <div style={{ minHeight: '100vh', background: 'var(--white)', fontFamily: 'var(--sans)', display: 'flex', flexDirection: 'column' }}>

      <Helmet>
        <title>¡Ya tengo tu mensaje! | Avanza</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      {/* ── HEADER mínimo ── */}
      <div style={{ textAlign: 'center', padding: '2rem 1.5rem 0' }}>
        <div style={{ fontFamily: 'var(--serif)', fontSize: '1.4rem', letterSpacing: '0.2em', color: 'var(--black)', lineHeight: 1 }}>ESENCIAL</div>
        <div style={{ fontFamily: 'var(--sans)', fontWeight: 600, fontSize: '0.65rem', letterSpacing: '0.25em', textTransform: 'uppercase', color: 'var(--coral)', marginTop: 2 }}>Susana Ares</div>
      </div>

      {/* ── CONTENIDO ── */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '3rem 1.5rem' }}>
        <div style={{ maxWidth: 520, width: '100%', textAlign: 'center' }}>

          {/* Icono */}
          <div style={{ width: 72, height: 72, borderRadius: '50%', background: 'rgba(232,115,90,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 2rem' }}>
            <Check size={32} style={{ color: 'var(--coral)' }} />
          </div>

          <div className="t-label" style={{ color: 'var(--coral)', marginBottom: '0.75rem' }}>Avanza · 3 meses, 1 a 1</div>
          <h1 className="t-serif" style={{ fontSize: 'clamp(1.75rem, 5vw, 2.75rem)', color: 'var(--black)', fontWeight: 400, lineHeight: 1.2, marginBottom: '1.25rem' }}>
            ¡Ya tengo tu mensaje!
          </h1>
          <p style={{ fontSize: '1.05rem', color: 'rgba(26,26,26,0.75)', lineHeight: 1.75, marginBottom: '2.5rem' }}>
            En 24–48 horas te escribo para que me cuentes cómo estás y explicarte cómo sería Avanza para ti.
          </p>

          {/* Grupo de WhatsApp */}
          <div style={{ marginBottom: '2.5rem' }}>
            <p style={{ fontSize: '1.05rem', color: 'var(--black)', lineHeight: 1.65, marginBottom: '1.25rem' }}>
              <strong>Mientras tanto, únete a mi grupo de WhatsApp.</strong> Comparto consejos y aviso de mis clases gratuitas en directo.
            </p>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn-coral" style={{ fontSize: '1.05rem', fontWeight: 700, padding: '1.1rem 1.5rem', width: '100%', maxWidth: 460, textAlign: 'center' }}>
              Entrar al grupo de WhatsApp
            </a>
            <p style={{ fontSize: '0.9rem', color: 'rgba(26,26,26,0.7)', marginTop: '0.8rem' }}>Es gratis y puedes salir cuando quieras.</p>
          </div>

          {/* Confirmar email */}
          <div style={{ background: 'var(--peach)', borderRadius: 8, padding: '1.5rem 2rem', marginBottom: '2rem', textAlign: 'left' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
              <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'var(--coral)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 2 }}>
                <Mail size={18} color="white" />
              </div>
              <div>
                <p style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--black)', marginBottom: '0.4rem' }}>Confirma que has recibido el email</p>
                <p style={{ fontSize: '0.875rem', color: 'rgba(26,26,26,0.7)', lineHeight: 1.65 }}>
                  Te hemos enviado un email de confirmación. Por favor revisa tu bandeja de entrada — y también la carpeta de spam por si acaso.
                </p>
                <p style={{ fontSize: '0.875rem', color: 'rgba(26,26,26,0.7)', lineHeight: 1.65, marginTop: '0.5rem' }}>
                  Si no lo ves en los próximos minutos escríbeme a{' '}
                  <a href="mailto:info@esencialsusanaares.com" style={{ color: 'var(--coral)', fontWeight: 600 }}>info@esencialsusanaares.com</a>
                </p>
              </div>
            </div>
          </div>

          <p className="t-serif-italic" style={{ fontSize: '1.2rem', color: 'rgba(26,26,26,0.7)', lineHeight: 1.65, marginBottom: '2.5rem' }}>
            "Empieza desde donde estás."
          </p>

          <button
            style={{ background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'var(--sans)', fontSize: '1rem', color: 'var(--black)', textDecoration: 'underline', padding: '0.75rem 1rem' }}
            onClick={() => { navigate('/'); window.scrollTo(0, 0); }}
          >
            Volver al inicio
          </button>
        </div>
      </div>
    </div>
  );
}