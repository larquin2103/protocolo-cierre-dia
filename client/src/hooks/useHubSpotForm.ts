import { useEffect } from 'react';

/**
 * Hook personalizado para manejar el formulario HubSpot
 * Detecta cuando se envía el formulario y redirige a la URL de WhatsApp
 */
export function useHubSpotForm(redirectUrl: string = 'https://bit.ly/3YMEHWF') {
  useEffect(() => {
    // Esperar a que HubSpot cargue el formulario
    const checkHubSpot = () => {
      if (window.hbspt) {
        // Detectar cuando el formulario se envía
        window.hbspt.forms.addEventListener('onFormSubmit', () => {
          // Esperar un poco para que HubSpot procese el envío
          setTimeout(() => {
            // Redirigir a la URL de WhatsApp
            window.location.href = redirectUrl;
          }, 1500);
        });
      } else {
        // Reintentar si HubSpot aún no está cargado
        setTimeout(checkHubSpot, 500);
      }
    };

    checkHubSpot();
  }, [redirectUrl]);
}

// Extender la interfaz Window para incluir hbspt
declare global {
  interface Window {
    hbspt?: {
      forms: {
        addEventListener: (event: string, callback: () => void) => void;
      };
    };
  }
}
