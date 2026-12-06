import { Helmet } from 'react-helmet-async';

// Texto generado desde 01_Web/legal/ (carpeta Esencial Madres). Cambiar allí y aquí a la vez.
const DOC = {
  "title": "Política de privacidad",
  "intro": "En ESENCIAL · Susana Ares cuidamos tus datos con el mismo respeto con el que cuidamos tu proceso. Aquí te explicamos, de forma clara, qué datos recogemos, para qué y cuáles son tus derechos, conforme al Reglamento (UE) 2016/679 (RGPD) y a la Ley Orgánica 3/2018 (LOPDGDD).",
  "sections": [
    [
      "1. Responsable del tratamiento",
      [
        "Titular: Susana Ares Lavado (marca comercial: ESENCIAL · Susana Ares)",
        "NIF: 53394727C",
        "Domicilio: Calle Pepe Colmenar 62, 28770 Madrid",
        "Email de contacto: info@esencialsusanaares.com",
        "Sitio web: esencialsusanaares.com"
      ]
    ],
    [
      "2. Qué datos recogemos",
      [
        "Datos que nos das al apuntarte a una masterclass, clase gratuita o lista de espera: nombre y email.",
        "Datos de compra cuando adquieres un programa: nombre, email, teléfono (si lo facilitas) y datos de facturación. El pago lo gestiona Hotmart; nosotros no vemos ni guardamos los datos de tu tarjeta.",
        "Datos que compartes voluntariamente cuando nos escribes por email o en la comunidad de WhatsApp del programa.",
        "Datos de navegación recogidos mediante cookies y tecnologías similares (ver apartado 8)."
      ]
    ],
    [
      "3. Para qué usamos tus datos",
      [
        "Enviarte el acceso a la masterclass, clase o material gratuito que has solicitado.",
        "Enviarte comunicaciones por email sobre recuperación postparto, nuestros contenidos y nuestros programas. Puedes darte de baja en cualquier momento desde el enlace que aparece en cada email.",
        "Gestionar la compra, el acceso al programa y el acompañamiento incluido.",
        "Responder a tus consultas.",
        "Medir y mejorar la web y nuestras campañas publicitarias."
      ]
    ],
    [
      "4. Base legal",
      [
        "Tu consentimiento, al rellenar un formulario o aceptar cookies. Puedes retirarlo cuando quieras.",
        "La ejecución del contrato, cuando compras un programa.",
        "El cumplimiento de obligaciones legales (por ejemplo, fiscales y contables)."
      ]
    ],
    [
      "5. Cuánto tiempo los conservamos",
      [
        "Los datos de la lista de email, hasta que te des de baja.",
        "Los datos de compra, durante la relación contractual y los plazos legales posteriores (por ejemplo, fiscales).",
        "Los datos de cookies, durante los plazos indicados en el apartado 8."
      ]
    ],
    [
      "6. Con quién compartimos tus datos",
      [
        "No vendemos tus datos. Solo los compartimos con proveedores que necesitamos para prestar el servicio, que actúan como encargados del tratamiento:",
        "Hotmart: pagos, facturación y plataforma de acceso a los programas.",
        "EmailOctopus: envío de emails y gestión de la lista.",
        "Vercel: alojamiento de la web.",
        "Google (Tag Manager y Analytics): medición de la web.",
        "Meta (Facebook e Instagram) y herramientas de medición publicitaria: medición de campañas, solo si aceptas las cookies correspondientes.",
        "YouTube: reproducción de los vídeos insertados en la web.",
        "WhatsApp: comunidad del programa, si decides unirte.",
        "Algunos de estos proveedores pueden tratar datos fuera del Espacio Económico Europeo. En esos casos, la transferencia se ampara en decisiones de adecuación de la Comisión Europea o en cláusulas contractuales tipo."
      ]
    ],
    [
      "7. Tus derechos",
      [
        "Puedes ejercer tus derechos de acceso, rectificación, supresión, oposición, limitación del tratamiento y portabilidad escribiendo a info@esencialsusanaares.com, indicando qué derecho quieres ejercer.",
        "Si consideras que no hemos atendido correctamente tu solicitud, puedes reclamar ante la Agencia Española de Protección de Datos (www.aepd.es)."
      ]
    ],
    [
      "8. Cookies",
      [
        "Esta web utiliza cookies propias y de terceros para que funcione correctamente, para analizar la navegación y para medir nuestras campañas publicitarias.",
        "Cookies técnicas: necesarias para que la web funcione y para recordar tu elección sobre cookies. No requieren consentimiento.",
        "Cookies de análisis (Google Analytics, a través de Google Tag Manager): nos ayudan a saber cuántas personas visitan la web y qué páginas ven.",
        "Cookies de publicidad y medición (píxel de Meta y AnyTrack): miden qué anuncios funcionan.",
        "Las cookies de análisis y publicidad solo se activan si pulsas «Aceptar» en el aviso de cookies. Si pulsas «Rechazar», no se instalan.",
        "Puedes cambiar tu elección en cualquier momento desde el enlace «Configurar cookies» del pie de la web, o borrar las cookies desde la configuración de tu navegador."
      ]
    ],
    [
      "9. Seguridad",
      [
        "Aplicamos medidas técnicas y organizativas razonables para proteger tus datos frente a pérdidas, accesos no autorizados o usos indebidos."
      ]
    ],
    [
      "10. Cambios en esta política",
      [
        "Podemos actualizar esta política para adaptarla a cambios legales o del servicio. La versión vigente es siempre la publicada en esta página."
      ]
    ]
  ],
  "fecha": "6 de diciembre de 2026"
};

export default function PrivacidadPage() {
  return (
    <div style={{ paddingTop: 96, paddingBottom: '5rem', background: 'var(--white)' }}>
      <Helmet>
        <title>{DOC.title} | Esencial Susana Ares</title>
        <link rel="canonical" href="https://esencialsusanaares.com/politica-privacidad" />
      </Helmet>
      <div className="container-narrow" style={{ maxWidth: 760 }}>
        <h1 className="t-serif" style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', marginBottom: '0.5rem' }}>{DOC.title}</h1>
        <p style={{ fontSize: '0.85rem', color: 'rgba(26,26,26,0.5)', marginBottom: '2rem' }}>Última actualización: {DOC.fecha}</p>
        <p style={{ lineHeight: 1.7, color: 'rgba(26,26,26,0.85)', marginBottom: '2rem' }}>{DOC.intro}</p>
        {DOC.sections.map(([h, items]) => (
          <section key={h} style={{ marginBottom: '2rem' }}>
            <h2 className="t-serif" style={{ fontSize: '1.4rem', marginBottom: '0.75rem' }}>{h}</h2>
            <ul style={{ paddingLeft: '1.2rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {items.map((x, i) => (
                <li key={i} style={{ lineHeight: 1.7, color: 'rgba(26,26,26,0.85)' }}>{x}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
