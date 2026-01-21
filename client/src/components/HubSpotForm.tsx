import { useEffect } from 'react';

interface HubSpotFormProps {
  portalId: string;
  formId: string;
}

/**
 * Componente para incrustar el formulario de HubSpot
 * La redirección se maneja vía script externo (hubspot-redirect.js)
 */
export function HubSpotForm({
  portalId,
  formId,
}: HubSpotFormProps) {
  useEffect(() => {
    // El script hubspot-redirect.js se encarga de la redirección
    // Este componente solo renderiza el iframe del formulario
    
    // Asegurar que HubSpot se carga
    if (!window.hbspt) {
      const script = document.createElement('script');
      script.src = 'https://js-na2.hsforms.net/forms/embed/244032023.js';
      script.async = true;
      script.defer = true;
      document.body.appendChild(script);
    }
  }, []);

  return (
    <div>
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
        addEventListener: (event: string, callback: (data: any) => void) => void;
        create: (options: any) => void;
      };
    };
  }
}
