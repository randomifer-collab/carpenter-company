# 07. Communication Guide - Carpenter Company

Este documento es la guía oficial de traducción de lenguaje coloquial a componentes técnicos del proyecto. Utiliza esta guía para identificar exactamente qué archivos modificar según las instrucciones del usuario.

---

## Tabla de Traducción Rápida (100+ Ejemplos)

| Si el usuario dice... | Significa que debes modificar... | Archivo(s) a editar |
| :--- | :--- | :--- |
| 1. "Haz el hero más alto" | HeroSection (Contenedor principal) | `src/components/HeroSection.tsx` |
| 2. "Cambia el título principal" | HeroSection (Encabezado h1) | `src/components/HeroSection.tsx` |
| 3. "Modifica el subtítulo del inicio" | HeroSection (Párrafo descriptivo) | `src/components/HeroSection.tsx` |
| 4. "Cambia la foto de fondo del inicio" | HeroSection (Imagen de fondo) | `src/components/HeroSection.tsx` |
| 5. "Cambia los botones del hero" | HeroSection (Botones de acción) | `src/components/HeroSection.tsx` |
| 6. "Modifica las estadísticas del hero" | HeroSection (Grid de números inferior) | `src/components/HeroSection.tsx` |
| 7. "Cambia el badge flotante del hero" | HeroSection (Badge superior con Sparkles) | `src/components/HeroSection.tsx` |
| 8. "Cambia el logo de la barra superior" | Header -> Logo | `src/components/Logo.tsx` |
| 9. "Modifica el menú de navegación" | Header (Enlaces de navegación) | `src/components/Header.tsx` |
| 10. "Cambia el botón de cotizar del header" | Header (Botón de acción derecho) | `src/components/Header.tsx` |
| 11. "Cambia el teléfono del header" | Header (Enlace telefónico) | `src/components/Header.tsx` |
| 12. "Modifica el menú móvil" | Header (Drawer colapsable) | `src/components/Header.tsx` |
| 13. "Cambia el preloader" | Preloader (Pantalla de carga) | `src/components/Preloader.tsx` |
| 14. "Cambia la barra de confianza" | TrustBar (Sección de credenciales) | `src/components/TrustBar.tsx` |
| 15. "Modifica los iconos de la barra de confianza" | TrustBar (Iconos de Lucide) | `src/components/TrustBar.tsx` |
| 16. "Cambia los textos de la barra de confianza" | TrustBar (Textos descriptivos) | `src/components/TrustBar.tsx` |
| 17. "Cambia el slider antes/después" | BeforeAfterSlider (Contenedor) | `src/components/BeforeAfterSlider.tsx` |
| 18. "Cambia la foto del antes" | BeforeAfterSlider (Imagen izquierda) | `src/components/BeforeAfterSlider.tsx` |
| 19. "Cambia la foto del después" | BeforeAfterSlider (Imagen derecha) | `src/components/BeforeAfterSlider.tsx` |
| 20. "Modifica el tirador del slider" | BeforeAfterSlider (Divisor central) | `src/components/BeforeAfterSlider.tsx` |
| 21. "Cambia el texto flotante del slider" | BeforeAfterSlider (Badges de ANTES/DESPUÉS) | `src/components/BeforeAfterSlider.tsx` |
| 22. "Cambia la sección de servicios" | App.tsx (Sección de servicios) | `src/App.tsx` |
| 23. "Modifica las tarjetas de servicios" | App.tsx (Grid de servicios) | `src/App.tsx` |
| 24. "Cambia las fotos de los servicios" | App.tsx -> data.ts | `src/data.ts` |
| 25. "Cambia las descripciones de servicios" | App.tsx -> data.ts | `src/data.ts` |
| 26. "Cambia el título de servicios" | App.tsx (Encabezado de servicios) | `src/App.tsx` |
| 27. "Modifica el botón de cotizar servicio" | App.tsx (Enlace de cotización rápida) | `src/App.tsx` |
| 28. "Cambia la sección de renders 3D" | Showcase3DSection (Contenedor) | `src/components/Showcase3DSection.tsx` |
| 29. "Cambia el título de la sección 3D" | Showcase3DSection (Encabezado h2) | `src/components/Showcase3DSection.tsx` |
| 30. "Modifica el texto de la sección 3D" | Showcase3DSection (Párrafo) | `src/components/Showcase3DSection.tsx` |
| 31. "Cambia la lista de la sección 3D" | Showcase3DSection (Lista de viñetas) | `src/components/Showcase3DSection.tsx` |
| 32. "Cambia la foto de la sección 3D" | Showcase3DSection (Imagen derecha) | `src/components/Showcase3DSection.tsx` |
| 33. "Cambia el botón de la sección 3D" | Showcase3DSection (Botón de acción) | `src/components/Showcase3DSection.tsx` |
| 34. "Cambia la sección de proceso" | Timeline (Contenedor principal) | `src/components/Timeline.tsx` |
| 35. "Modifica los pasos del proceso" | Timeline -> data.ts | `src/data.ts` |
| 36. "Cambia las duraciones del proceso" | Timeline -> data.ts | `src/data.ts` |
| 37. "Cambia el título de proceso" | Timeline (Encabezado h2) | `src/components/Timeline.tsx` |
| 38. "Modifica las tarjetas de proceso" | Timeline (Tarjetas de pasos) | `src/components/Timeline.tsx` |
| 39. "Cambia la sección de proyectos" | Gallery (Contenedor principal) | `src/components/Gallery.tsx` |
| 40. "Modifica los filtros de la galería" | Gallery (Botones de categoría) | `src/components/Gallery.tsx` |
| 41. "Cambia las fotos de la galería" | Gallery -> data.ts | `src/data.ts` |
| 42. "Modifica el lightbox de la galería" | Gallery (Modal de pantalla completa) | `src/components/Gallery.tsx` |
| 43. "Cambia el botón de cotizar del lightbox" | Gallery (Botón de WhatsApp del modal) | `src/components/Gallery.tsx` |
| 44. "Cambia la sección de materiales" | MaterialComparer (Contenedor) | `src/components/MaterialComparer.tsx` |
| 45. "Modifica las tarjetas de materiales" | MaterialComparer (Grid de tarjetas) | `src/components/MaterialComparer.tsx` |
| 46. "Cambia las fotos de materiales" | MaterialComparer (Imágenes de tarjetas) | `src/components/MaterialComparer.tsx` |
| 47. "Modifica el panel comparativo" | MaterialComparer (Panel inferior) | `src/components/MaterialComparer.tsx` |
| 48. "Cambia las barras de comparación" | MaterialComparer (Barras de progreso) | `src/components/MaterialComparer.tsx` |
| 49. "Cambia el botón de la sección materiales"| MaterialComparer (Botón de acción inferior) | `src/components/MaterialComparer.tsx` |
| 50. "Cambia el carrusel de marcas" | BrandVelocityCarousel (Contenedor) | `src/components/BrandVelocityCarousel.tsx` |
| 51. "Modifica la velocidad del carrusel" | BrandVelocityCarousel -> ScrollVelocity | `src/components/ScrollVelocity.tsx` |
| 52. "Cambia los logos del carrusel" | BrandVelocityCarousel (Logotipos) | `src/components/BrandVelocityCarousel.tsx` |
| 53. "Cambia el botón del carrusel" | BrandVelocityCarousel (Botón inferior) | `src/components/BrandVelocityCarousel.tsx` |
| 54. "Cambia la sección de beneficios" | BenefitsSection (Contenedor) | `src/components/BenefitsSection.tsx` |
| 55. "Modifica las tarjetas de beneficios" | BenefitsSection (Grid de tarjetas) | `src/components/BenefitsSection.tsx` |
| 56. "Cambia los textos de beneficios" | BenefitsSection -> data.ts | `src/data.ts` |
| 57. "Cambia la sección de estadísticas" | StatisticsSection (Contenedor) | `src/components/StatisticsSection.tsx` |
| 58. "Modifica los números de estadísticas" | StatisticsSection -> data.ts | `src/data.ts` |
| 59. "Cambia la calculadora" | CalculatorComponent (Contenedor) | `src/components/Calculator.tsx` |
| 60. "Modifica los pasos de la calculadora" | CalculatorComponent (Formulario izquierdo) | `src/components/Calculator.tsx` |
| 61. "Cambia los precios de la calculadora" | CalculatorComponent -> data.ts | `src/data.ts` |
| 62. "Modifica el resumen de la calculadora" | CalculatorComponent (Tarjeta derecha) | `src/components/Calculator.tsx` |
| 63. "Cambia el botón de la calculadora" | CalculatorComponent (Botón de cotizar) | `src/components/Calculator.tsx` |
| 64. "Cambia la sección de equipo" | Team (Contenedor principal) | `src/components/Team.tsx` |
| 65. "Modifica las tarjetas de equipo" | Team (Grid de perfiles) | `src/components/Team.tsx` |
| 66. "Cambia las fotos del equipo" | Team (Imágenes de perfiles) | `src/components/Team.tsx` |
| 67. "Cambia las biografías del equipo" | Team -> data.ts | `src/data.ts` |
| 68. "Cambia la sección de testimonios" | App.tsx (Sección de testimonios) | `src/App.tsx` |
| 69. "Modifica las tarjetas de testimonios" | App.tsx (Grid de testimonios) | `src/App.tsx` |
| 70. "Cambia los textos de testimonios" | App.tsx -> data.ts | `src/data.ts` |
| 71. "Cambia las fotos de testimonios" | App.tsx -> data.ts | `src/data.ts` |
| 72. "Cambia la sección de preguntas" | FAQ (Contenedor principal) | `src/components/FAQ.tsx` |
| 73. "Modifica las preguntas frecuentes" | FAQ -> data.ts | `src/data.ts` |
| 74. "Cambia el acordeón de preguntas" | FAQ (Lógica de apertura/cierre) | `src/components/FAQ.tsx` |
| 75. "Cambia el banner final de cotización" | FooterCTASection (Contenedor) | `src/components/FooterCTASection.tsx` |
| 76. "Modifica el título del banner final" | FooterCTASection (Encabezado h2) | `src/components/FooterCTASection.tsx` |
| 77. "Cambia los botones del banner final" | FooterCTASection (Botones de acción) | `src/components/FooterCTASection.tsx` |
| 78. "Cambia el formulario de contacto" | ContactForm (Contenedor derecho) | `src/components/ContactForm.tsx` |
| 79. "Modifica los campos del formulario" | ContactForm (Inputs de texto) | `src/components/ContactForm.tsx` |
| 80. "Cambia las validaciones del formulario" | ContactForm (Lógica de errores) | `src/components/ContactForm.tsx` |
| 81. "Modifica la pantalla de éxito" | ContactForm (Mensaje de confirmación) | `src/components/ContactForm.tsx` |
| 82. "Cambia los datos de contacto de la izq"| ContactForm (Columna de datos izquierda) | `src/components/ContactForm.tsx` |
| 83. "Cambia el mapa de cobertura" | CoverageMap (Contenedor principal) | `src/components/CoverageMap.tsx` |
| 84. "Modifica el mapa SVG" | CoverageMap (Gráfico vectorial SVG) | `src/components/CoverageMap.tsx` |
| 85. "Cambia el geolocalizador del mapa" | CoverageMap (Lógica de GPS y flete) | `src/components/CoverageMap.tsx` |
| 86. "Modifica las zonas de cobertura" | CoverageMap (Zonas y sectores) | `src/components/CoverageMap.tsx` |
| 87. "Cambia el botón de trazar ruta" | CoverageMap (Botón de geolocalización) | `src/components/CoverageMap.tsx` |
| 88. "Cambia el pie de página" | Footer (Contenedor principal) | `src/components/Footer.tsx` |
| 89. "Modifica los enlaces del footer" | Footer (Columnas de enlaces) | `src/components/Footer.tsx` |
| 90. "Cambia los horarios del footer" | Footer (Columna de horarios) | `src/components/Footer.tsx` |
| 91. "Cambia las redes sociales del footer" | Footer (Iconos de redes sociales) | `src/components/Footer.tsx` |
| 92. "Modifica el botón de subir del footer" | Footer (Botón de flecha hacia arriba) | `src/components/Footer.tsx` |
| 93. "Cambia el botón flotante de WhatsApp" | FloatingWhatsAppButton | `src/components/FloatingWhatsAppButton.tsx` |
| 94. "Cambia el color azul carpenter" | index.css (Variable `--color-carp-blue`) | `src/index.css` |
| 95. "Cambia el color azul corporativo" | index.css (Variable `--color-corp-blue`) | `src/index.css` |
| 96. "Cambia la tipografía de la web" | index.css (Importación de Google Fonts) | `src/index.css` |
| 97. "Modifica los radios de las tarjetas" | index.css (Clase `rounded-[14px]`) | `src/index.css` |
| 98. "Cambia el ID de Google Analytics" | analytics.ts (Variable `MEASUREMENT_ID`) | `src/lib/analytics.ts` |
| 99. "Modifica el enlace de WhatsApp global" | data.ts (Variable `WHATSAPP_LINK`) | `src/data.ts` |
| 100. "Cambia el teléfono global" | data.ts (Variable `PHONE_NUMBER`) | `src/data.ts` |