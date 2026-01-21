import { useEffect, useRef } from 'react';

interface HubSpotFormProps {
  portalId: string;
  formId: string;
  redirectUrl?: string;
}

/**
 * Componente para incrustar el formulario de HubSpot
 * Con soporte para redirección post-envío a WhatsApp
 */
export function HubSpotForm({
  portalId,
  formId,
  redirectUrl = 'https://bit.ly/3YMEHWF',
}: HubSpotFormProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Cargar el script de HubSpot si no está cargado
    if (!window.hbspt) {
      const script = document.createElement('script');
      script.src = 'https://js-na2.hsforms.net/forms/embed/244032023.js';
      script.async = true;
      script.defer = true;
      script.onload = () => {
        setupFormListener();
      };
      document.body.appendChild(script);
    } else {
      setupFormListener();
    }

    function setupFormListener() {
      // Esperar a que HubSpot esté disponible
      const checkInterval = setInterval(() => {
        if (window.hbspt && window.hbspt.forms) {
          window.hbspt.forms.addEventListener('onFormSubmit', () => {
            // Mostrar mensaje de éxito
            console.log('Formulario enviado, redirigiendo...');
            
            // Redirigir después de un pequeño delay
            setTimeout(() => {
              window.location.href = redirectUrl;
            }, 1500);
          });
          clearInterval(checkInterval);
        }
      }, 100);

      // Limpiar el intervalo después de 10 segundos si no se encuentra hbspt
      setTimeout(() => {
        clearInterval(checkInterval);
      }, 10000);
    }
  }, [redirectUrl]);

  return (
    <div ref={containerRef}>
      <div
        className="hs-form-frame"
        data-region="na2"
        data-form-id={formId}
        data-portal-id={portalId}
      />
    </div>
  );
}

// Extender la interfaz Window
declare global {
  interface Window {
    hbspt?: {
      forms: {
        addEventListener: (event: string, callback: () => void) => void;
        create: (options: any) => void;
      };
    };
  }
}
