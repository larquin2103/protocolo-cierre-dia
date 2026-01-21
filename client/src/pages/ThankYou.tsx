import { ArrowRight, CheckCircle, MessageCircle } from "lucide-react";
import { useEffect } from "react";

/**
 * Página de agradecimiento post-formulario
 * Muestra el enlace de acceso a WhatsApp
 */
export default function ThankYou() {
  useEffect(() => {
    // Auto-redirigir después de 8 segundos
    const timer = setTimeout(() => {
      window.location.href = "https://bit.ly/3YMEHWF";
    }, 8000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-blue-900 to-slate-900 text-white flex items-center justify-center px-4">
      <div className="max-w-2xl mx-auto text-center space-y-8 animate-fade-in-up">
        {/* Icono de éxito */}
        <div className="flex justify-center">
          <div className="relative">
            <div className="absolute inset-0 bg-green-500/20 rounded-full blur-2xl"></div>
            <CheckCircle className="w-24 h-24 text-green-400 relative z-10" />
          </div>
        </div>

        {/* Título */}
        <h1 className="text-5xl md:text-6xl font-serif font-bold">
          ¡Lo hiciste! 🎉
        </h1>

        {/* Subtítulo */}
        <p className="text-2xl md:text-3xl text-white/90">
          Tu acceso al Protocolo de Cierre del Día está listo
        </p>

        {/* Descripción */}
        <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-8 md:p-12">
          <p className="text-lg md:text-xl leading-relaxed text-white/80 mb-6">
            Ahora tienes acceso a la guía completa para cerrar el día sin forzar el sueño.
          </p>
          <p className="text-base md:text-lg text-white/70">
            Te estamos redirigiendo a WhatsApp donde podrás acceder al protocolo completo...
          </p>
        </div>

        {/* Botón de WhatsApp */}
        <a
          href="https://bit.ly/3YMEHWF"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-semibold rounded-xl transition-all duration-300 hover:shadow-2xl hover:scale-105 active:scale-95 shadow-xl text-lg"
        >
          <MessageCircle className="w-6 h-6" />
          <span>Ir a WhatsApp ahora</span>
          <ArrowRight className="w-5 h-5" />
        </a>

        {/* Mensaje de espera */}
        <div className="text-white/60 text-sm">
          <p>Si no se abre automáticamente en 8 segundos, haz clic en el botón anterior.</p>
        </div>

        {/* Información adicional */}
        <div className="bg-blue-500/10 backdrop-blur-md border border-blue-400/20 rounded-xl p-6 mt-8">
          <p className="text-base text-white/80">
            <strong>💡 Tip:</strong> Guarda este enlace en tus favoritos para acceder al protocolo cuando lo necesites.
          </p>
        </div>
      </div>
    </div>
  );
}
