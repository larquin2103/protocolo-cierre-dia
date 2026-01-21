# Estrategia de Diseño: Landing Page "Protocolo de Cierre del Día"

## Filosofía de Diseño Elegida

**Minimalismo Cálido con Profundidad Emocional**

Este enfoque combina la claridad y el espacio del minimalismo con elementos de calidez y humanidad que transmiten seguridad, descanso y acompañamiento. No es frío ni corporativo; es íntimo y reflexivo.

## Principios de Diseño

1. **Respiración Visual**: Espacios amplios entre secciones, tipografía generosa, márgenes cómodos. El usuario no se siente abrumado.
2. **Jerarquía Clara**: El H1 es la promesa emocional. Cada sección tiene un propósito claro y una jerarquía visual que guía el ojo.
3. **Calidez sin Agresividad**: Colores tierra, tonos cálidos, luz suave. Nada grita; todo invita.
4. **Autenticidad**: Las palabras y las imágenes hablan de descanso real, no de perfección. Las personas se ven reales, no retocadas.

## Paleta de Colores

| Color | Valor OKLCH | Uso |
| :--- | :--- | :--- |
| **Fondo Principal** | `oklch(0.98 0.001 286)` | Blanco cálido, casi imperceptible tono beige |
| **Texto Principal** | `oklch(0.25 0.015 65)` | Gris muy oscuro, casi negro pero suave |
| **Acento Primario** | `oklch(0.65 0.12 45)` | Dorado/Tierra cálida (para botones y énfasis) |
| **Acento Secundario** | `oklch(0.55 0.08 220)` | Azul suave y profundo (para detalles) |
| **Fondo Secciones** | `oklch(0.95 0.001 286)` | Gris muy claro, casi blanco |
| **Bordes/Divisores** | `oklch(0.90 0.002 286)` | Gris muy suave para separar sin romper |

**Razonamiento**: Los colores tierra (dorado/beige) evocan calidez y descanso. El azul suave añade profundidad sin frialdad. Todo está en tonos bajos de saturación para mantener la calma.

## Sistema Tipográfico

| Elemento | Fuente | Peso | Tamaño | Uso |
| :--- | :--- | :--- | :--- | :--- |
| **H1 (Headline)** | Playfair Display | 700 | 3.5rem (móvil: 2rem) | Promesa emocional, impacto |
| **H2 (Subtítulos)** | Playfair Display | 600 | 2rem (móvil: 1.5rem) | Secciones principales |
| **Body** | Inter | 400 | 1.125rem (móvil: 1rem) | Texto principal, legibilidad |
| **Énfasis** | Inter | 600 | 1.125rem | Palabras clave dentro del texto |
| **CTA (Botones)** | Inter | 600 | 1rem | Llamadas a la acción |

**Razonamiento**: Playfair Display es elegante y editorial, perfecta para el H1 emocional. Inter es limpia y accesible para el cuerpo. La combinación crea contraste sin ser discordante.

## Elementos Visuales Distintivos

1. **Divisores Sutiles**: Líneas muy finas en color `oklch(0.90 0.002 286)` entre secciones, no bordes agresivos.
2. **Espacios Negativos Generosos**: Mínimo 4rem entre secciones en desktop, 2rem en móvil.
3. **Imágenes con Overlay Suave**: Las imágenes tienen un overlay de gradiente muy sutil (blanco con 10% opacidad) para garantizar legibilidad del texto.
4. **Botones con Micro-interacciones**: Hover suave con cambio de color y sombra sutil. Sin bordes, solo relleno.
5. **Tarjetas de Testimonio**: Fondo ligeramente diferente (`oklch(0.95 0.001 286)`), sin bordes, solo sombra muy suave.

## Estructura de Secciones

| Sección | Altura | Contenido | Imagen |
| :--- | :--- | :--- | :--- |
| **Hero** | 100vh | H1 + H2 + CTA primario | Imagen de fondo (mujer en cama, luz cálida) |
| **Identificación** | Auto | Puntos de identificación | Sin imagen |
| **Reencuadre** | Auto | Texto de reencuadre | Sin imagen |
| **Propuesta de Valor** | Auto | Beneficios del protocolo | Icono o pequeña imagen |
| **Formulario** | Auto | Formulario HubSpot | Sin imagen |
| **Testimonios** | Auto | Carrusel de testimonios | Sin imagen |
| **Carrusel de Imágenes** | Auto | 5 imágenes con overlay de texto | Imágenes profesionales |
| **Autoridad** | Auto | Texto de autoridad | Sin imagen |
| **Social Proof** | Auto | CTA a Facebook | Icono de Facebook |
| **CTA Final** | Auto | Botón final + copy | Sin imagen |

## Animaciones y Micro-interacciones

1. **Scroll Suave**: Fade-in de elementos al scroll (opacidad 0 → 1, muy suave).
2. **Hover en Botones**: Cambio de color suave (200ms), sombra sutil que crece.
3. **Hover en Testimonios**: Elevación muy sutil (2px), sin cambio de color.
4. **Carrusel**: Transiciones suaves entre imágenes (300ms), botones de navegación discretos.
5. **Formulario**: Focus suave en inputs, sin bordes agresivos, solo color de acento.

## Principios de Accesibilidad

1. Contraste mínimo WCAG AA en todo el texto.
2. Todos los botones tienen focus ring visible.
3. Imágenes tienen alt text descriptivo.
4. Formulario tiene labels asociadas correctamente.
5. Navegación por teclado completamente funcional.

## Conclusión

Este diseño busca transmitir **calma, claridad y acompañamiento**. No es agresivo, no vende; invita. La tipografía elegante y los espacios generosos crean una experiencia que refleja el mensaje: *"Cierra el día sin forzar el sueño"*.
