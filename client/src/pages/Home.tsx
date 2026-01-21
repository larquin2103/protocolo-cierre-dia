import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, Facebook } from "lucide-react";
import { useState, useEffect } from "react";

/**
 * Landing Page - Protocolo de Cierre del Día
 * Diseño: Minimalismo Cálido con Profundidad Emocional
 * Objetivo: Captar leads y dirigir a WhatsApp para el protocolo gratuito
 */

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const carouselImages = [
    {
      src: "/images/carousel_1.jpg",
      text: "Dormir no siempre empieza cerrando los ojos",
    },
    {
      src: "/images/carousel_2.jpg",
      text: "A veces empieza soltando la mente",
    },
    {
      src: "/images/carousel_3.jpg",
      text: "No te fuerces",
    },
  ];

  const testimonials = [
    "No me dormí más rápido, pero sí más tranquila. Y eso cambió todo.",
    "Por primera vez sentí que alguien entendía lo que me pasa por la noche.",
    "No es mágico, pero se siente diferente. Más humano.",
    "Dejé de pelear con mi cabeza al acostarme.",
    "Algo tan simple me dio más alivio que muchas cosas que probé.",
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % carouselImages.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) =>
      prev === 0 ? carouselImages.length - 1 : prev - 1
    );
  };

  useEffect(() => {
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* HERO SECTION */}
      <section
        className="relative w-full h-screen flex items-center justify-center overflow-hidden"
        style={{
          backgroundImage: "url(/images/hero_background.jpg)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Overlay suave */}
        <div className="absolute inset-0 bg-white/10 backdrop-blur-sm"></div>

        {/* Contenido Hero */}
        <div className="relative z-10 container max-w-3xl text-center px-4 md:px-8">
          <h1 className="heading-xl mb-6 animate-fade-in">
            Cierra el día sin forzar el sueño: una guía gratuita para darle
            descanso real a tu mente
          </h1>
          <p className="body-lg text-foreground/80 mb-8 animate-fade-in">
            Si tu mente no se apaga cuando el cuerpo se acuesta, esto es para
            ti.
          </p>
          <button className="btn-primary animate-fade-in">
            Acceder gratis al protocolo
          </button>
        </div>
      </section>

      {/* IDENTIFICACIÓN SECTION */}
      <section className="py-16 md:py-24 container">
        <div className="max-w-2xl mx-auto">
          <h2 className="heading-lg mb-8">Tal vez te pasa esto:</h2>
          <ul className="space-y-4 body-base">
            <li className="flex items-start gap-4">
              <span className="text-accent text-2xl mt-1">•</span>
              <span>Te despiertas siempre a la misma hora con la mente activa</span>
            </li>
            <li className="flex items-start gap-4">
              <span className="text-accent text-2xl mt-1">•</span>
              <span>Duermes… pero no descansas</span>
            </li>
            <li className="flex items-start gap-4">
              <span className="text-accent text-2xl mt-1">•</span>
              <span>Sientes que "algo" dentro no termina de soltar</span>
            </li>
            <li className="flex items-start gap-4">
              <span className="text-accent text-2xl mt-1">•</span>
              <span>
                Has probado dormir más, meditar, desconectarte… y sigues igual
              </span>
            </li>
            <li className="flex items-start gap-4">
              <span className="text-accent text-2xl mt-1">•</span>
              <span>No estás mal, pero tampoco estás realmente bien</span>
            </li>
          </ul>
          <p className="body-base mt-8 text-foreground/70">
            <strong>No estás sola.</strong> Y no es falta de voluntad.
          </p>
        </div>
      </section>

      <div className="section-divider"></div>

      {/* REENCUADRE SECTION */}
      <section className="py-16 md:py-24 container">
        <div className="max-w-2xl mx-auto">
          <h2 className="heading-lg mb-8">El problema no es lo que crees</h2>
          <div className="space-y-4 body-base text-foreground/80">
            <p>
              <strong className="text-foreground">El problema no es dormir poco.</strong>
            </p>
            <p>
              <strong className="text-foreground">Ni la edad.</strong>
            </p>
            <p>
              <strong className="text-foreground">Ni el café.</strong>
            </p>
            <p className="mt-8">
              Muchas veces es que tu sistema interno aún no sabe sentirse a
              salvo cuando paras.
            </p>
            <p className="mt-4">
              Y eso se puede empezar a cambiar… sin pastillas, sin presión, sin
              exigirte más.
            </p>
          </div>
        </div>
      </section>

      <div className="section-divider"></div>

      {/* PROPUESTA DE VALOR SECTION */}
      <section className="py-16 md:py-24 container">
        <div className="max-w-2xl mx-auto">
          <h2 className="heading-lg mb-12">
            🎁 Protocolo gratuito: "Cerrar el día sin forzar el sueño"
          </h2>
          <div className="bg-secondary/50 rounded-lg p-8 md:p-12">
            <p className="body-base mb-8">
              Un protocolo simple, guiado y práctico para:
            </p>
            <ul className="space-y-4 body-base mb-8">
              <li className="flex items-start gap-4">
                <span className="text-accent text-xl mt-1">✓</span>
                <span>Calmar la mente antes de dormir</span>
              </li>
              <li className="flex items-start gap-4">
                <span className="text-accent text-xl mt-1">✓</span>
                <span>Soltar la alerta interna acumulada del día</span>
              </li>
              <li className="flex items-start gap-4">
                <span className="text-accent text-xl mt-1">✓</span>
                <span>Darle una señal real de descanso a tu cuerpo</span>
              </li>
              <li className="flex items-start gap-4">
                <span className="text-accent text-xl mt-1">✓</span>
                <span>Empezar a dormir desde otro lugar</span>
              </li>
            </ul>
            <p className="body-base text-foreground/70">
              <strong>No es terapia.</strong> No es diagnóstico. Es una
              herramienta de alivio diario.
            </p>
          </div>
        </div>
      </section>

      <div className="section-divider"></div>

      {/* FORMULARIO SECTION */}
      <section className="py-16 md:py-24 container">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="heading-lg mb-4">Descárgalo gratis ahora</h2>
          <p className="body-base text-foreground/70 mb-12">
            Déjanos tu nombre y correo y accede al protocolo completo sin costo.
          </p>

          {/* Formulario HubSpot */}
          <div className="bg-secondary/30 rounded-lg p-8 md:p-12">
            <script
              src="https://js-na2.hsforms.net/forms/embed/244032023.js"
              defer
            ></script>
            <div
              className="hs-form-frame"
              data-region="na2"
              data-form-id="45c189a9-b8d3-4c1b-b8ba-f5b3d3740e95"
              data-portal-id="244032023"
            ></div>
          </div>
        </div>
      </section>

      <div className="section-divider"></div>

      {/* TESTIMONIOS SECTION */}
      <section className="py-16 md:py-24 container">
        <div className="max-w-3xl mx-auto">
          <h2 className="heading-lg mb-12 text-center">
            Lo que dicen quienes ya lo probaron
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {testimonials.map((testimonial, idx) => (
              <div
                key={idx}
                className="bg-secondary/50 rounded-lg p-6 hover:shadow-lg transition-shadow"
              >
                <p className="body-base text-foreground/80">"{testimonial}"</p>
                <div className="flex gap-1 mt-4">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-accent text-lg">
                      ⭐
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider"></div>

      {/* CARRUSEL DE IMÁGENES SECTION */}
      <section className="py-16 md:py-24 container">
        <div className="max-w-4xl mx-auto">
          <div className="relative rounded-lg overflow-hidden shadow-lg">
            {/* Imagen actual */}
            <div className="relative h-96 md:h-[500px] overflow-hidden">
              {carouselImages.map((image, idx) => (
                <div
                  key={idx}
                  className={`absolute inset-0 transition-opacity duration-500 ${
                    idx === currentSlide ? "opacity-100" : "opacity-0"
                  }`}
                  style={{
                    backgroundImage: `url(${image.src})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }}
                >
                  {/* Overlay con texto */}
                  <div className="absolute inset-0 bg-black/20 flex items-end justify-center pb-8">
                    <p className="text-white text-2xl md:text-3xl font-serif font-semibold text-center px-4">
                      {image.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Controles */}
            <div className="absolute inset-0 flex items-center justify-between px-4 pointer-events-none">
              <button
                onClick={prevSlide}
                className="pointer-events-auto bg-white/80 hover:bg-white rounded-full p-2 transition-all"
              >
                <ChevronLeft className="w-6 h-6 text-foreground" />
              </button>
              <button
                onClick={nextSlide}
                className="pointer-events-auto bg-white/80 hover:bg-white rounded-full p-2 transition-all"
              >
                <ChevronRight className="w-6 h-6 text-foreground" />
              </button>
            </div>

            {/* Indicadores */}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
              {carouselImages.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentSlide(idx)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    idx === currentSlide ? "bg-white w-8" : "bg-white/50"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="section-divider"></div>

      {/* AUTORIDAD SECTION */}
      <section className="py-16 md:py-24 container">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="heading-lg mb-8">¿Quién está detrás de esto?</h2>
          <div className="body-base text-foreground/80 space-y-4">
            <p>
              Creado por alguien que no habla desde teorías, sino desde escuchar
              durante meses a personas reales decir:
            </p>
            <p className="italic text-foreground">
              "Duermo… pero no descanso"
              <br />
              "Mi mente no se apaga"
              <br />
              "No sé cómo parar"
            </p>
            <p>
              Y transformar eso en una herramienta útil que realmente funcione.
            </p>
          </div>
        </div>
      </section>

      <div className="section-divider"></div>

      {/* SOCIAL PROOF SECTION */}
      <section className="py-16 md:py-24 container">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="heading-lg mb-8">¿Quieres más contenido como este?</h2>
          <p className="body-base text-foreground/70 mb-8">
            Sígueme en Facebook donde publico reflexiones, preguntas incómodas y
            herramientas reales para quienes ya no quieren seguir forzándose.
          </p>
          <a
            href="https://www.facebook.com/profile.php?id=61586486039495"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 btn-secondary"
          >
            <Facebook className="w-5 h-5" />
            Sígueme en Facebook
          </a>
        </div>
      </section>

      <div className="section-divider"></div>

      {/* CTA FINAL SECTION */}
      <section className="py-20 md:py-32 container">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="heading-lg mb-6">
            Descárgalo gratis ahora y empieza hoy a cerrar el día de otra forma.
          </h2>
          <button className="btn-primary text-lg">
            Acceder gratis al protocolo
          </button>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-secondary/50 py-8 border-t border-border">
        <div className="container text-center text-foreground/60 text-sm">
          <p>
            © 2026 Protocolo de Cierre del Día. Todos los derechos reservados.
          </p>
        </div>
      </footer>
    </div>
  );
}
