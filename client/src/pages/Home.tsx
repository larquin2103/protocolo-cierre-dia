import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, Facebook, ArrowRight, Check } from "lucide-react";
import { useState, useEffect } from "react";
import { HubSpotForm } from "@/components/HubSpotForm";

/**
 * Landing Page Premium - Protocolo de Cierre del Día
 * Diseño: Minimalismo Cálido con Animaciones Fluidas
 * Objetivo: Captar leads y dirigir a WhatsApp
 */

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);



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

  const benefits = [
    "Calmar la mente antes de dormir",
    "Soltar la alerta interna acumulada del día",
    "Darle una señal real de descanso a tu cuerpo",
    "Empezar a dormir desde otro lugar",
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % carouselImages.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) =>
      prev === 0 ? carouselImages.length - 1 : prev - 1
    );
  };

  const handleCTAClick = () => {
    const formElement = document.getElementById("hubspot-form");
    if (formElement) {
      formElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  useEffect(() => {
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden">
      {/* HERO SECTION - PREMIUM */}
      <section
        className="relative w-full min-h-screen flex items-center justify-center overflow-hidden"
        style={{
          backgroundImage: "url(/images/hero_background.jpg)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
        }}
      >
        {/* Overlay mejorado con gradiente */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/20 to-black/50"></div>

        {/* Contenido Hero con animaciones */}
        <div className="relative z-10 container max-w-4xl text-center px-4 md:px-8 py-20">
          <h1 className="heading-xl mb-6 animate-fade-in-up text-white drop-shadow-lg">
            Cierra el día sin forzar el sueño
          </h1>
          <p className="text-2xl md:text-3xl text-white/90 mb-8 animate-fade-in-up font-light drop-shadow-md">
            Una guía gratuita para darle descanso real a tu mente
          </p>
          <p className="body-lg text-white/80 mb-12 animate-fade-in-up max-w-2xl mx-auto drop-shadow-md">
            Si tu mente no se apaga cuando el cuerpo se acuesta, esto es para ti.
          </p>
          <button
            onClick={handleCTAClick}
            className="btn-primary animate-fade-in-up inline-flex items-center gap-2 text-white shadow-2xl"
          >
            <span>Acceder gratis al protocolo</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 animate-float">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-2 bg-white/50 rounded-full animate-bounce"></div>
          </div>
        </div>
      </section>

      {/* IDENTIFICACIÓN SECTION */}
      <section className="py-20 md:py-32 container">
        <div className="max-w-3xl mx-auto">
          <h2 className="heading-lg mb-12 animate-fade-in-up">
            Tal vez te pasa esto:
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              "Te despiertas siempre a la misma hora con la mente activa",
              "Duermes… pero no descansas",
              "Sientes que 'algo' dentro no termina de soltar",
              "Has probado dormir más, meditar, desconectarte… y sigues igual",
              "No estás mal, pero tampoco estás realmente bien",
            ].map((item, idx) => (
              <div
                key={idx}
                className="flex items-start gap-4 p-4 rounded-lg hover:bg-secondary/30 transition-all duration-300 animate-fade-in-up"
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                <div className="w-6 h-6 rounded-full bg-accent flex items-center justify-center flex-shrink-0 mt-1">
                  <Check className="w-4 h-4 text-accent-foreground" />
                </div>
                <span className="body-base">{item}</span>
              </div>
            ))}
          </div>
          <p className="body-lg mt-12 text-center text-foreground/70 animate-fade-in-up">
            <strong className="text-foreground">No estás sola.</strong> Y no es falta de voluntad.
          </p>
        </div>
      </section>

      <div className="section-divider"></div>

      {/* REENCUADRE SECTION */}
      <section className="py-20 md:py-32 container">
        <div className="max-w-3xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="animate-slide-in-left">
              <h2 className="heading-lg mb-8">
                El problema no es lo que crees
              </h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                    <span className="text-2xl">❌</span>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">No es dormir poco</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                    <span className="text-2xl">❌</span>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Ni la edad</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                    <span className="text-2xl">❌</span>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Ni el café</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="animate-slide-in-right">
              <div className="card-premium">
                <p className="body-lg mb-6">
                  Muchas veces es que tu sistema interno aún no sabe sentirse a salvo cuando paras.
                </p>
                <p className="body-lg text-accent font-semibold">
                  Y eso se puede empezar a cambiar…
                </p>
                <p className="body-base text-foreground/70 mt-4">
                  sin pastillas, sin presión, sin exigirte más.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="section-divider"></div>

      {/* PROPUESTA DE VALOR SECTION */}
      <section className="py-20 md:py-32 container">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="heading-lg mb-4">
              🎁 Protocolo gratuito
            </h2>
            <p className="text-2xl font-serif font-semibold text-accent">
              "Cerrar el día sin forzar el sueño"
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {benefits.map((benefit, idx) => (
              <div
                key={idx}
                className="card-premium hover-lift animate-fade-in-up"
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center flex-shrink-0">
                    <Check className="w-6 h-6 text-accent" />
                  </div>
                  <p className="body-base">{benefit}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-gradient-to-br from-secondary/50 to-secondary/30 rounded-2xl p-8 md:p-12 border border-border/50 animate-fade-in-up">
            <p className="body-base text-center">
              <strong>No es terapia.</strong> No es diagnóstico.
              <br />
              <strong className="text-accent">Es una herramienta de alivio diario.</strong>
            </p>
          </div>
        </div>
      </section>

      <div className="section-divider"></div>

      {/* FORMULARIO SECTION */}
      <section id="hubspot-form" className="py-20 md:py-32 container scroll-mt-20">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-12 animate-fade-in-up">
            <h2 className="heading-lg mb-4">Descárgalo gratis ahora</h2>
            <p className="body-lg text-foreground/70">
              Déjanos tu nombre y correo y accede al protocolo completo sin costo.
            </p>
          </div>

          {/* Formulario HubSpot con estilos mejorados */}
          <div className="card-premium">
            <HubSpotForm
              portalId="244032023"
              formId="45c189a9-b8d3-4c1b-b8ba-f5b3d3740e95"
              redirectUrl="https://bit.ly/3YMEHWF"
            />
          </div>

          <p className="text-center text-foreground/60 text-sm mt-6">
            ✓ Sin spam. ✓ Acceso inmediato. ✓ 100% gratuito.
          </p>
        </div>
      </section>

      <div className="section-divider"></div>

      {/* TESTIMONIOS SECTION */}
      <section className="py-20 md:py-32 container">
        <div className="max-w-4xl mx-auto">
          <h2 className="heading-lg mb-16 text-center animate-fade-in-up">
            Lo que dicen quienes ya lo probaron
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((testimonial, idx) => (
              <div
                key={idx}
                className="card-testimonial hover-lift animate-fade-in-up"
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-lg">
                      ⭐
                    </span>
                  ))}
                </div>
                <p className="body-base italic text-foreground/80">
                  "{testimonial}"
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider"></div>

      {/* CARRUSEL DE IMÁGENES SECTION */}
      <section className="py-20 md:py-32 container">
        <div className="max-w-5xl mx-auto animate-fade-in-up">
          <h2 className="heading-lg mb-12 text-center">Momentos de descanso</h2>
          <div className="relative rounded-2xl overflow-hidden shadow-2xl">
            {/* Imagen actual con efecto de transición suave */}
            <div className="relative h-96 md:h-[550px] overflow-hidden">
              {carouselImages.map((image, idx) => (
                <div
                  key={idx}
                  className={`absolute inset-0 transition-all duration-700 ${
                    idx === currentSlide ? "opacity-100 scale-100" : "opacity-0 scale-105"
                  }`}
                  style={{
                    backgroundImage: `url(${image.src})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }}
                >
                  {/* Overlay mejorado */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent flex items-end justify-center pb-12">
                    <p className="text-white text-2xl md:text-4xl font-serif font-semibold text-center px-6 drop-shadow-lg">
                      {image.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Controles mejorados */}
            <div className="absolute inset-0 flex items-center justify-between px-4 pointer-events-none">
              <button
                onClick={prevSlide}
                className="pointer-events-auto bg-white/90 hover:bg-white rounded-full p-3 transition-all duration-300 hover:shadow-lg hover:scale-110"
              >
                <ChevronLeft className="w-6 h-6 text-foreground" />
              </button>
              <button
                onClick={nextSlide}
                className="pointer-events-auto bg-white/90 hover:bg-white rounded-full p-3 transition-all duration-300 hover:shadow-lg hover:scale-110"
              >
                <ChevronRight className="w-6 h-6 text-foreground" />
              </button>
            </div>

            {/* Indicadores mejorados */}
            <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex gap-3">
              {carouselImages.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentSlide(idx)}
                  className={`transition-all duration-300 rounded-full ${
                    idx === currentSlide
                      ? "bg-white w-8 h-3"
                      : "bg-white/50 w-3 h-3 hover:bg-white/70"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="section-divider"></div>

      {/* AUTORIDAD SECTION */}
      <section className="py-20 md:py-32 container">
        <div className="max-w-3xl mx-auto text-center animate-fade-in-up">
          <h2 className="heading-lg mb-8">¿Quién está detrás de esto?</h2>
          <div className="card-premium">
            <p className="body-lg mb-6">
              Creado por alguien que no habla desde teorías, sino desde escuchar durante meses a personas reales decir:
            </p>
            <div className="space-y-3 mb-8">
              <p className="italic text-accent font-semibold text-lg">
                "Duermo… pero no descanso"
              </p>
              <p className="italic text-accent font-semibold text-lg">
                "Mi mente no se apaga"
              </p>
              <p className="italic text-accent font-semibold text-lg">
                "No sé cómo parar"
              </p>
            </div>
            <p className="body-base text-foreground/80">
              Y transformar eso en una herramienta útil que realmente funcione.
            </p>
          </div>
        </div>
      </section>

      <div className="section-divider"></div>

      {/* SOCIAL PROOF SECTION */}
      <section className="py-20 md:py-32 container">
        <div className="max-w-3xl mx-auto text-center animate-fade-in-up">
          <h2 className="heading-lg mb-8">¿Quieres más contenido como este?</h2>
          <p className="body-lg text-foreground/70 mb-12">
            Sígueme en Facebook donde publico reflexiones, preguntas incómodas y herramientas reales para quienes ya no quieren seguir forzándose.
          </p>
          <a
            href="https://www.facebook.com/profile.php?id=61586486039495"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary inline-flex items-center gap-3 hover-lift"
          >
            <Facebook className="w-5 h-5" />
            Sígueme en Facebook
          </a>
        </div>
      </section>

      <div className="section-divider"></div>

      {/* CTA FINAL SECTION */}
      <section className="py-24 md:py-40 container bg-gradient-to-b from-secondary/30 to-background rounded-3xl -mx-4 md:-mx-8 px-4 md:px-8">
        <div className="max-w-2xl mx-auto text-center animate-fade-in-up">
          <h2 className="heading-lg mb-6">
            Descárgalo gratis ahora y empieza hoy a cerrar el día de otra forma.
          </h2>
          <button
            onClick={handleCTAClick}
            className="btn-primary inline-flex items-center gap-2 text-lg shadow-2xl"
          >
            <span>Acceder gratis al protocolo</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-secondary/50 py-12 border-t border-border mt-20">
        <div className="container text-center text-foreground/60 text-sm">
          <p>
            © 2026 Protocolo de Cierre del Día. Todos los derechos reservados.
          </p>
          <p className="mt-2">
            Creado con ❤️ para quienes merecen descansar de verdad.
          </p>
        </div>
      </footer>
    </div>
  );
}
