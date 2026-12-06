import { Helmet } from 'react-helmet-async';

// Texto generado desde 01_Web/legal/ (carpeta Esencial Madres). Cambiar allí y aquí a la vez.
const DOC = {
  "title": "Términos y condiciones",
  "intro": "Estos términos regulan el uso de esencialsusanaares.com y la compra de los programas de ESENCIAL · Susana Ares. Al usar la web o comprar un programa, aceptas estas condiciones.",
  "sections": [
    [
      "1. Titular",
      [
        "Titular: Susana Ares Lavado (marca comercial: ESENCIAL · Susana Ares)",
        "NIF: 53394727C",
        "Domicilio: Calle Pepe Colmenar 62, 28770 Madrid",
        "Email: info@esencialsusanaares.com"
      ]
    ],
    [
      "2. Qué ofrecemos",
      [
        "Programas online de ejercicio y acompañamiento para la recuperación después de ser madre (Método Esencial Madre: Actívate, Avanza y los que se incorporen), así como contenidos gratuitos (masterclass, clases y rutinas).",
        "Las características, la duración, el periodo de acceso y el precio de cada programa se indican en su página de venta."
      ]
    ],
    [
      "3. Aviso de salud: lee esto antes de empezar",
      [
        "Los contenidos de ESENCIAL son de carácter informativo y de ejercicio físico general. No son un diagnóstico, un tratamiento médico ni sustituyen la valoración de tu médico, matrona o fisioterapeuta de suelo pélvico.",
        "Antes de empezar cualquier programa, consulta con tu profesional sanitario, sobre todo después de una cesárea, un parto o una histerectomía, o si tienes cualquier patología o molestia.",
        "Respeta los plazos indicados en cada programa y no realices los ejercicios si tu médico te lo ha desaconsejado.",
        "Escucha a tu cuerpo: si notas dolor, sangrado, mareo o cualquier síntoma extraño, detén el ejercicio y consulta con un profesional.",
        "Cada cuerpo tiene su ritmo. Los resultados varían de una persona a otra y no se garantizan resultados concretos."
      ]
    ],
    [
      "4. Compra y pago",
      [
        "Las compras se realizan a través de Hotmart, que gestiona el pago, la factura y, cuando se ofrece, el pago a plazos. Al comprar aceptas también las condiciones de Hotmart.",
        "Los precios se muestran en euros e incluyen los impuestos aplicables, salvo que se indique lo contrario.",
        "Tras la compra recibirás por email los datos de acceso al programa."
      ]
    ],
    [
      "5. Acceso al programa",
      [
        "El acceso es personal e intransferible y dura el periodo indicado en la página de cada programa.",
        "Los programas con fecha de inicio (ediciones) comienzan en la fecha anunciada. Las plazas pueden ser limitadas.",
        "Para acceder necesitas conexión a internet y un dispositivo compatible."
      ]
    ],
    [
      "6. Garantía, desistimiento y devoluciones",
      [
        "Los programas son contenido digital. Al comprar, solicitas expresamente que el acceso comience de inmediato y aceptas que, una vez iniciado el acceso, pierdes el derecho de desistimiento, conforme al artículo 103.m) del Texto Refundido de la Ley General para la Defensa de los Consumidores y Usuarios.",
        "Sin perjuicio de lo anterior, se aplica la garantía de devolución indicada en la página de pago de Hotmart para cada programa, dentro del plazo que allí se especifique. Para solicitarla, puedes hacerlo desde Hotmart o escribiendo a info@esencialsusanaares.com."
      ]
    ],
    [
      "7. Propiedad intelectual",
      [
        "Todos los vídeos, audios, textos, imágenes y materiales de la web y de los programas son propiedad del titular o se usan con autorización.",
        "Su uso es exclusivamente personal. No está permitido copiarlos, descargarlos (salvo los materiales descargables previstos), compartirlos, revenderlos ni difundirlos sin autorización por escrito.",
        "Compartir tus datos de acceso con otras personas puede suponer la cancelación del acceso sin derecho a reembolso."
      ]
    ],
    [
      "8. Comunidad y comportamiento",
      [
        "La comunidad del programa (por ejemplo, el grupo o canal de WhatsApp) es un espacio de apoyo entre madres. Te pedimos respeto y confidencialidad sobre lo que comparten las demás.",
        "Nos reservamos el derecho de retirar de la comunidad a quien no respete estas normas."
      ]
    ],
    [
      "9. Responsabilidad",
      [
        "El titular no se hace responsable de lesiones o daños derivados de no seguir las indicaciones de los programas, de no respetar los plazos o las recomendaciones médicas, ni del uso indebido de los contenidos.",
        "Hacemos lo posible para que la web y la plataforma funcionen sin interrupciones, pero no podemos garantizarlo en todo momento."
      ]
    ],
    [
      "10. Testimonios",
      [
        "Los testimonios que aparecen en la web son experiencias reales de alumnas, compartidas con su permiso. Reflejan su experiencia personal y no garantizan que obtengas los mismos resultados."
      ]
    ],
    [
      "11. Protección de datos",
      [
        "El tratamiento de tus datos se explica en la Política de privacidad."
      ]
    ],
    [
      "12. Legislación aplicable",
      [
        "Estos términos se rigen por la legislación española. Si eres consumidora, podrás acudir a los juzgados de tu domicilio.",
        "Podemos modificar estos términos. Las compras ya realizadas se rigen por los términos vigentes en el momento de la compra."
      ]
    ]
  ],
  "fecha": "6 de diciembre de 2026"
};

export default function TerminosPage() {
  return (
    <div style={{ paddingTop: 96, paddingBottom: '5rem', background: 'var(--white)' }}>
      <Helmet>
        <title>{DOC.title} | Esencial Susana Ares</title>
        <link rel="canonical" href="https://esencialsusanaares.com/terminos-y-condiciones" />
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
