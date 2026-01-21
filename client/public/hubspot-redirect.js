/**
 * Script para manejar la redirección del formulario HubSpot
 * Se ejecuta después de que el formulario se carga
 */

(function() {
  // Esperar a que el DOM esté listo
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initHubSpotRedirect);
  } else {
    initHubSpotRedirect();
  }

  function initHubSpotRedirect() {
    // Esperar a que HubSpot cargue
    let attempts = 0;
    const maxAttempts = 50;
    
    const checkHubSpot = setInterval(function() {
      attempts++;
      
      if (window.hbspt && window.hbspt.forms) {
        clearInterval(checkHubSpot);
        setupFormRedirect();
      } else if (attempts >= maxAttempts) {
        clearInterval(checkHubSpot);
        console.log('HubSpot no se cargó, usando fallback');
        setupFormFallback();
      }
    }, 200);
  }

  function setupFormRedirect() {
    try {
      // Escuchar el evento de envío del formulario
      window.hbspt.forms.addEventListener('onFormSubmit', function(data) {
        console.log('Formulario enviado:', data);
        // Redirigir a WhatsApp después de 1 segundo
        setTimeout(function() {
          window.location.href = 'https://bit.ly/3YMEHWF';
        }, 1000);
      });
      console.log('Listener de HubSpot configurado correctamente');
    } catch (error) {
      console.error('Error configurando listener:', error);
      setupFormFallback();
    }
  }

  function setupFormFallback() {
    // Fallback: monitorear cambios en el DOM para detectar el envío
    const observer = new MutationObserver(function(mutations) {
      // Buscar mensajes de éxito o cambios en el formulario
      const successMessage = document.querySelector('[data-form-id] .submitted-message');
      const formContainer = document.querySelector('[data-form-id]');
      
      if (successMessage || (formContainer && formContainer.classList.contains('submitted'))) {
        observer.disconnect();
        setTimeout(function() {
          window.location.href = 'https://bit.ly/3YMEHWF';
        }, 1500);
      }
    });

    const config = {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['class']
    };

    const formContainer = document.querySelector('[data-form-id]');
    if (formContainer) {
      observer.observe(formContainer, config);
    }
  }
})();
