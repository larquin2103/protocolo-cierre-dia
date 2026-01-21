import { ChevronLeft, ChevronRight, Facebook, ArrowRight, Check } from "lucide-react";
import { useState, useEffect } from "react";
import { HubSpotForm } from "@/components/HubSpotForm";
import { WhatsAppButton } from "@/components/WhatsAppButton";

/**
 * Landing Page Premium - Protocolo de Cierre del Día
 * Diseño: Atmosférico y Relajante para personas con insomnio
 * Objetivo: Captar leads y dirigir a WhatsApp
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

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-blue-900 to-slate-900 text-white overflow-hidden">
      {/* Botón flotante de WhatsApp */}
      <WhatsAppButton url="https://bit.ly/3YMEHWF" />

      {/* HERO SECTION - ATMOSFÉRICO */}
      <section
        className="relative w-full min-h-screen flex items-center justify-center overflow-hidden"
        style={{
          backgroundImage: "url(/images/hero_background.jpg)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
        }}
      >
        {/* Overlay oscuro mejorado */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/50 to-black/60"></div>

        {/* Contenido Hero */}
        <div className="relative z-10 container max-w-4xl text-center px-4 md:px-8 py-20">
          <div className="space-y-6 animate-fade-in-up">
            <h1 className="text-5xl md:text-7xl font-serif font-bold leading-tight drop-shadow-2xl">
              Cierra el día sin forzar el sueño
            </h1>
            <p className="text-2xl md:text-3xl text-white/90 font-light drop-shadow-lg">
              Una guía gratuita para darle descanso real a tu mente
            </p>
            <p className="text-lg md:text-xl text-white/80 drop-shadow-md max-w-2xl mx-auto">
              Si tu mente no se apaga cuando el cuerpo se acuesta, esto es para ti.
            </p>
          </div>

          <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up">
            <button
              onClick={handleCTAClick}
              className="px-8 py-4 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white font-semibold rounded-xl transition-all duration-300 hover:shadow-2xl hover:scale-105 active:scale-95 inline-flex items-center justify-center gap-2 shadow-xl"
            >
              <span>Acceder gratis al protocolo</span>
              <ArrowRight className="w-5 h-5" />
            </button>
            <a
              href="https://bit.ly/3YMEHWF"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 border-2 border-white text-white font-semibold rounded-xl transition-all duration-300 hover:bg-white hover:text-blue-900 inline-flex items-center justify-center gap-2"
            >
              <span>Contactar por WhatsApp</span>
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-2 bg-white/50 rounded-full animate-bounce"></div>
          </div>
        </div>
      </section>

      {/* IDENTIFICACIÓN SECTION */}
      <section className="py-20 md:py-32 container relative">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: "url(/images/bg_section_calm.jpg)",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        ></div>
        <div className="relative z-10 max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-12 text-center">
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
                className="flex items-start gap-4 p-4 rounded-lg bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-all duration-300 animate-fade-in-up"
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                <div className="w-6 h-6 rounded-full bg-amber-500 flex items-center justify-center flex-shrink-0 mt-1">
                  <Check className="w-4 h-4 text-white" />
                </div>
                <span className="text-base md:text-lg">{item}</span>
              </div>
            ))}
          </div>
          <p className="text-center text-white/80 text-lg mt-12 animate-fade-in-up">
            <strong>No estás sola.</strong> Y no es falta de voluntad.
          </p>
        </div>
      </section>

      {/* REENCUADRE SECTION */}
      <section className="py-20 md:py-32 container relative">
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: "url(/images/bg_section_peace.jpg)",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        ></div>
        <div className="relative z-10 max-w-3xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="animate-slide-in-left">
              <h2 className="text-4xl md:text-5xl font-serif font-bold mb-8">
                El problema no es lo que crees
              </h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-red-500/20 flex items-center justify-center flex-shrink-0">
                    <span className="text-2xl">❌</span>
                  </div>
                  <div>
                    <p className="font-semibold text-lg">No es dormir poco</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-red-500/20 flex items-center justify-center flex-shrink-0">
                    <span className="text-2xl">❌</span>
                  </div>
                  <div>
                    <p className="font-semibold text-lg">Ni la edad</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-red-500/20 flex items-center justify-center flex-shrink-0">
                    <span className="text-2xl">❌</span>
                  </div>
                  <div>
                    <p className="font-semibold text-lg">Ni el café</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="animate-slide-in-right">
              <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-8 md:p-12">
                <p className="text-lg md:text-xl leading-relaxed mb-6">
                  Muchas veces es que tu sistema interno aún no sabe sentirse a salvo cuando paras.
                </p>
                <p className="text-xl font-semibold text-amber-400 mb-4">
                  Y eso se puede empezar a cambiar…
                </p>
                <p className="text-base md:text-lg text-white/80">
                  sin pastillas, sin presión, sin exigirte más.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BENEFICIOS DETALLADOS SECTION */}
      <section className="py-20 md:py-32 container relative">
        <div className="relative z-10 max-w-5xl mx-auto">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">
              ¿Qué lograrás con el Protocolo?
            </h2>
            <p className="text-lg md:text-xl text-white/80">
              5 cambios reales que notarás desde la primera noche
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Beneficio 1 */}
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-8 hover:bg-white/15 transition-all duration-300 animate-fade-in-up group">
              <div className="w-14 h-14 rounded-lg bg-amber-500/20 flex items-center justify-center mb-6 group-hover:bg-amber-500/30 transition-all duration-300">
                <span className="text-3xl">🧠</span>
              </div>
              <h3 className="text-xl font-semibold mb-3 text-white">Mente más tranquila</h3>
              <p className="text-white/80 leading-relaxed">
                Aprenderás a soltar los pensamientos del día y a calmar el ruido mental que te mantiene despierta.
              </p>
            </div>

            {/* Beneficio 2 */}
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-8 hover:bg-white/15 transition-all duration-300 animate-fade-in-up group" style={{ animationDelay: '100ms' }}>
              <div className="w-14 h-14 rounded-lg bg-blue-500/20 flex items-center justify-center mb-6 group-hover:bg-blue-500/30 transition-all duration-300">
                <span className="text-3xl">😴</span>
              </div>
              <h3 className="text-xl font-semibold mb-3 text-white">Sueño más profundo</h3>
              <p className="text-white/80 leading-relaxed">
                No dormirás más horas, pero descansarás mejor. Tu cuerpo entrará en un estado de relajación real.
              </p>
            </div>

            {/* Beneficio 3 */}
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-8 hover:bg-white/15 transition-all duration-300 animate-fade-in-up group" style={{ animationDelay: '200ms' }}>
              <div className="w-14 h-14 rounded-lg bg-green-500/20 flex items-center justify-center mb-6 group-hover:bg-green-500/30 transition-all duration-300">
                <span className="text-3xl">⚡</span>
              </div>
              <h3 className="text-xl font-semibold mb-3 text-white">Más energía al despertar</h3>
              <p className="text-white/80 leading-relaxed">
                Te levantarás sin ese cansancio acumulado. Sentirás que realmente descansaste durante la noche.
              </p>
            </div>

            {/* Beneficio 4 */}
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-8 hover:bg-white/15 transition-all duration-300 animate-fade-in-up group" style={{ animationDelay: '300ms' }}>
              <div className="w-14 h-14 rounded-lg bg-purple-500/20 flex items-center justify-center mb-6 group-hover:bg-purple-500/30 transition-all duration-300">
                <span className="text-3xl">🛡️</span>
              </div>
              <h3 className="text-xl font-semibold mb-3 text-white">Menos ansiedad nocturna</h3>
              <p className="text-white/80 leading-relaxed">
                Dejarás de pelear con tu mente al acostarte. Tu sistema nervioso aprenderá que es seguro relajarse.
              </p>
            </div>

            {/* Beneficio 5 */}
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-8 hover:bg-white/15 transition-all duration-300 animate-fade-in-up group" style={{ animationDelay: '400ms' }}>
              <div className="w-14 h-14 rounded-lg bg-pink-500/20 flex items-center justify-center mb-6 group-hover:bg-pink-500/30 transition-all duration-300">
                <span className="text-3xl">🌙</span>
              </div>
              <h3 className="text-xl font-semibold mb-3 text-white">Rutina que funciona</h3>
              <p className="text-white/80 leading-relaxed">
                Tendrás un protocolo simple y real que puedes hacer cada noche. Sin complicaciones, sin esfuerzo.
              </p>
            </div>

            {/* Beneficio 6 */}
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-8 hover:bg-white/15 transition-all duration-300 animate-fade-in-up group" style={{ animationDelay: '500ms' }}>
              <div className="w-14 h-14 rounded-lg bg-cyan-500/20 flex items-center justify-center mb-6 group-hover:bg-cyan-500/30 transition-all duration-300">
                <span className="text-3xl">💪</span>
              </div>
              <h3 className="text-xl font-semibold mb-3 text-white">Confianza en ti misma</h3>
              <p className="text-white/80 leading-relaxed">
                Recuperarás la sensación de control sobre tu descanso. Sabrás qué hacer cuando la mente no se apaga.
              </p>
            </div>
          </div>

          {/* Nota importante */}
          <div className="mt-16 bg-gradient-to-r from-blue-500/10 to-purple-500/10 backdrop-blur-md rounded-2xl p-8 md:p-12 border border-white/20 animate-fade-in-up" style={{ animationDelay: '600ms' }}>
            <p className="text-center text-white/90 text-lg">
              <strong>⏱️ Tiempo:</strong> Solo 5 minutos cada noche
              <br className="hidden md:block" />
              <strong className="ml-0 md:ml-8">📱 Formato:</strong> Simple, práctico, sin complicaciones
              <br className="hidden md:block" />
              <strong className="ml-0 md:ml-8">✓ Resultado:</strong> Cambios reales desde la primera noche
            </p>
          </div>
        </div>
      </section>

      <div className="section-divider"></div>

      {/* PROPUESTA DE VALOR SECTION */}
      <section className="py-20 md:py-32 container relative">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: "url(/images/bg_gradient_night.jpg)",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        ></div>
        <div className="relative z-10 max-w-4xl mx-auto">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">
              🎁 Protocolo gratuito
            </h2>
            <p className="text-2xl font-serif font-semibold text-amber-400">
              "Cerrar el día sin forzar el sueño"
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {benefits.map((benefit, idx) => (
              <div
                key={idx}
                className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6 hover:bg-white/15 transition-all duration-300 animate-fade-in-up"
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-amber-500/30 flex items-center justify-center flex-shrink-0">
                    <Check className="w-6 h-6 text-amber-400" />
                  </div>
                  <p className="text-base md:text-lg">{benefit}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 backdrop-blur-md rounded-2xl p-8 md:p-12 border border-white/20 animate-fade-in-up">
            <p className="text-center text-lg md:text-xl">
              <strong>No es terapia.</strong> No es diagnóstico.
              <br />
              <strong className="text-amber-400">Es una herramienta de alivio diario.</strong>
            </p>
          </div>
        </div>
      </section>

      {/* FORMULARIO SECTION */}
      <section id="hubspot-form" className="py-20 md:py-32 container scroll-mt-20 relative">
        <div className="relative z-10 max-w-2xl mx-auto">
          <div className="text-center mb-12 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">
              Descárgalo gratis ahora
            </h2>
            <p className="text-lg md:text-xl text-white/80">
              Déjanos tu nombre y correo y accede al protocolo completo sin costo.
            </p>
          </div>

          {/* Formulario HubSpot */}
          <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-8 md:p-12">
            <HubSpotForm
              portalId="244032023"
              formId="45c189a9-b8d3-4c1b-b8ba-f5b3d3740e95"
            />
          </div>

          <p className="text-center text-white/60 text-sm mt-6">
            ✓ Sin spam. ✓ Acceso inmediato. ✓ 100% gratuito.
          </p>
        </div>
      </section>

      {/* TESTIMONIOS SECTION */}
      <section className="py-20 md:py-32 container relative">
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: "url(/images/bg_gradient_night.jpg)",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        ></div>
        <div className="relative z-10 max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-16 text-center animate-fade-in-up">
            Lo que dicen quienes ya lo probaron
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((testimonial, idx) => (
              <div
                key={idx}
                className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6 hover:bg-white/15 transition-all duration-300 animate-fade-in-up"
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-lg">
                      ⭐
                    </span>
                  ))}
                </div>
                <p className="italic text-white/90">"{testimonial}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CARRUSEL DE IMÁGENES SECTION */}
      <section className="py-20 md:py-32 container relative">
        <div className="relative z-10 max-w-5xl mx-auto animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-12 text-center">
            Momentos de descanso
          </h2>
          <div className="relative rounded-2xl overflow-hidden shadow-2xl">
            {/* Imagen actual */}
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
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent flex items-end justify-center pb-12">
                    <p className="text-white text-2xl md:text-4xl font-serif font-semibold text-center px-6 drop-shadow-lg">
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
                className="pointer-events-auto bg-white/90 hover:bg-white rounded-full p-3 transition-all duration-300 hover:shadow-lg hover:scale-110"
              >
                <ChevronLeft className="w-6 h-6 text-slate-900" />
              </button>
              <button
                onClick={nextSlide}
                className="pointer-events-auto bg-white/90 hover:bg-white rounded-full p-3 transition-all duration-300 hover:shadow-lg hover:scale-110"
              >
                <ChevronRight className="w-6 h-6 text-slate-900" />
              </button>
            </div>

            {/* Indicadores */}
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

      {/* AUTORIDAD SECTION */}
      <section className="py-20 md:py-32 container relative">
        <div className="relative z-10 max-w-3xl mx-auto text-center animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-8">
            ¿Quién está detrás de esto?
          </h2>
          <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-8 md:p-12">
            <p className="text-lg md:text-xl leading-relaxed mb-6">
              Creado por alguien que no habla desde teorías, sino desde escuchar durante meses a personas reales decir:
            </p>
            <div className="space-y-3 mb-8">
              <p className="italic text-amber-400 font-semibold text-lg">
                "Duermo… pero no descanso"
              </p>
              <p className="italic text-amber-400 font-semibold text-lg">
                "Mi mente no se apaga"
              </p>
              <p className="italic text-amber-400 font-semibold text-lg">
                "No sé cómo parar"
              </p>
            </div>
            <p className="text-base md:text-lg text-white/80">
              Y transformar eso en una herramienta útil que realmente funcione.
            </p>
          </div>
        </div>
      </section>

      {/* SOCIAL PROOF SECTION */}
      <section className="py-20 md:py-32 container relative">
        <div className="relative z-10 max-w-3xl mx-auto text-center animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-8">
            ¿Quieres más contenido como este?
          </h2>
          <p className="text-lg md:text-xl text-white/80 mb-12">
            Sígueme en Facebook donde publico reflexiones, preguntas incómodas y herramientas reales para quienes ya no quieren seguir forzándose.
          </p>
          <a
            href="https://www.facebook.com/profile.php?id=61586486039495"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 border-2 border-white text-white font-semibold rounded-xl transition-all duration-300 hover:bg-white hover:text-blue-900"
          >
            <Facebook className="w-5 h-5" />
            Sígueme en Facebook
          </a>
        </div>
      </section>

      {/* CTA FINAL SECTION */}
      <section className="py-24 md:py-40 container relative">
        <div className="relative z-10 max-w-2xl mx-auto text-center animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-8">
            Descárgalo gratis ahora y empieza hoy a cerrar el día de otra forma.
          </h2>
          <button
            onClick={handleCTAClick}
            className="px-8 py-4 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white font-semibold rounded-xl transition-all duration-300 hover:shadow-2xl hover:scale-105 active:scale-95 inline-flex items-center gap-2 shadow-xl text-lg"
          >
            <span>Acceder gratis al protocolo</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-black/50 backdrop-blur-md py-12 border-t border-white/10 mt-20">
        <div className="container text-center text-white/60 text-sm">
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
