import { MessageCircle } from 'lucide-react';

interface WhatsAppButtonProps {
  phoneNumber?: string;
  message?: string;
  url?: string;
}

/**
 * Componente de botón flotante de WhatsApp
 * Permite contactar directamente vía WhatsApp
 */
export function WhatsAppButton({
  phoneNumber = '34',
  message = 'Hola, quiero acceder al Protocolo de Cierre del Día',
  url = 'https://bit.ly/3YMEHWF',
}: WhatsAppButtonProps) {
  const handleClick = () => {
    // Si hay una URL, redirigir directamente
    if (url) {
      window.open(url, '_blank');
      return;
    }

    // Si no, crear el enlace de WhatsApp
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <button
      onClick={handleClick}
      className="fixed bottom-8 right-8 z-50 bg-green-500 hover:bg-green-600 text-white rounded-full p-4 shadow-2xl transition-all duration-300 hover:scale-110 animate-bounce"
      aria-label="Contactar por WhatsApp"
      title="Contactar por WhatsApp"
    >
      <MessageCircle className="w-6 h-6" />
    </button>
  );
}
