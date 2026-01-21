import { useEffect } from 'react';

interface HubSpotFormProps {
  portalId: string;
  formId: string;
  redirectUrl?: string;
}

/**
 * Componente para incrustar el formulario de HubSpot
 * Con soporte para redirección post-envío
 */
export function HubSpotForm({
  portalId,
  formId,
  redirectUrl = 'https://bit.ly/3YMEHWF',
}: HubSpotFormProps) {
  useEffect(() => {
    // Cargar el script de HubSpot
    const script = document.createElement('script');
    script.src = 'https://js-na2.hsforms.net/forms/embed/244032023.js';
    script.async = true;
    script.defer = true;
    document.body.appendChild(script);

    // Esperar a que HubSpot cargue y configurar el evento de envío
    const handleFormSubmit = () => {
      if (window.hbspt) {
        window.hbspt.forms.addEventListener('onFormSubmit', () => {
          // Redirigir después de que se envíe el formulario
          setTimeout(() => {
            window.location.href = redirectUrl;
          }, 1500);
        });
      }
    };

    // Intentar configurar el listener
    const timer = setInterval(() => {
      if (window.hbspt) {
        handleFormSubmit();
        clearInterval(timer);
      }
    }, 100);

    return () => {
      clearInterval(timer);
      document.body.removeChild(script);
    };
  }, [redirectUrl]);

  return (
    <div
      className="hs-form-frame"
      data-region="na2"
      data-form-id={formId}
      data-portal-id={portalId}
    />
  );
}

// Extender la interfaz Window
declare global {
  interface Window {
    hbspt?: {
      forms: {
        addEventListener: (event: string, callback: () => void) => void;
      };
    };
  }
}
