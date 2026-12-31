import { Helmet } from 'react-helmet-async';

const WHATSAPP_URL = 'https://chat.whatsapp.com/EJmcC0VvL3JKwdMrQPuEP5';

export default function ActivateCerradoPage() {
  return (
    <div style={{ paddingTop: 80, fontSize: '1.1rem', lineHeight: 1.6 }}>
      <Helmet>
        <title>Actívate ha cerrado sus puertas | Esencial Susana Ares</title>
        <meta name="description" content="La última edición de Actívate ha cerrado. Susana Ares está preparando un programa nuevo para madres." />
      </Helmet>
      <section style={{ background: 'linear-gradient(180deg, var(--peach) 0%, white 100%)' }}>
        <div className="container-narrow" style={{ padding: '5rem 1.5rem 6rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.4rem', textAlign: 'center' }}>
          <img src="/images/susana-listaespera2.jpg" alt="Susana Ares" style={{ width: 200, height: 250, objectFit: 'cover', objectPosition: 'center 20%', borderRadius: '100px 100px 12px 12px' }} />
          <h1 className="t-serif" style={{ fontSize: 'clamp(2.2rem, 5.5vw, 3.4rem)', lineHeight: 1.1, textWrap: 'balance' }}>Actívate ha cerrado sus puertas</h1>
          <p style={{ maxWidth: '32em', color: 'rgba(26,26,26,0.78)' }}>Ha sido la última edición tal y como la conocías. Estoy preparando un programa nuevo, para seguir ayudándote a recuperarte después de la cesárea o el parto.</p>
          <p style={{ maxWidth: '32em', fontWeight: 700 }}>¿Quieres ser de las primeras en saberlo? En mi grupo de WhatsApp aviso de todo primero.</p>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn-coral" style={{ fontWeight: 700, textAlign: 'center' }}>Quiero que me avises</a>
          <p style={{ fontSize: '0.95rem', color: 'rgba(26,26,26,0.7)' }}>
            ¿Ya eres alumna? Tu acceso sigue igual, durante tus 12 meses. Si necesitas algo, escríbeme a{' '}
            <a href="mailto:info@esencialsusanaares.com" style={{ color: 'var(--black)', fontWeight: 600 }}>info@esencialsusanaares.com</a>
          </p>
        </div>
      </section>
    </div>
  );
}
