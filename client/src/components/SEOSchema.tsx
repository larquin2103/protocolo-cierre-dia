/**
 * Componente para inyectar Schema Markup en el head
 * Mejora SEO y permite que los motores de búsqueda entiendan mejor el contenido
 */

export function SEOSchema() {
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Protocolo de Cierre del Día - Descanso Mental Gratuito",
    description:
      "Guía gratuita para calmar la mente por la noche, aliviar el cansancio mental y cerrar el día sin forzar el sueño.",
    url: "https://protocolo-cierre-dia.com",
    image: "https://protocolo-cierre-dia.com/images/hero_background.jpg",
    author: {
      "@type": "Person",
      name: "Protocolo de Cierre del Día",
    },
    publisher: {
      "@type": "Organization",
      name: "Protocolo de Cierre del Día",
      logo: {
        "@type": "ImageObject",
        url: "https://protocolo-cierre-dia.com/logo.png",
      },
    },
    datePublished: new Date().toISOString(),
    mainEntity: {
      "@type": "CreativeWork",
      name: "Protocolo de Cierre del Día",
      description:
        "Un protocolo simple, guiado y práctico para calmar la mente antes de dormir, soltar la alerta interna y darle una señal real de descanso a tu cuerpo.",
      url: "https://protocolo-cierre-dia.com",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
        availability: "https://schema.org/InStock",
      },
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
    />
  );
}
