# 14. Developer Guide - Carpenter Company

Este documento es la guía de referencia definitiva para solicitar modificaciones en el proyecto. Contiene más de 150 ejemplos prácticos de traducción de requerimientos de negocio a cambios técnicos precisos.

---

## 1. Ejemplos de Modificación de Secciones y Componentes

### Modificaciones en el Hero (HeroSection)
* **1. "Cambia el título del hero por 'Cocinas de Ensueño'"** -> Editar `src/components/HeroSection.tsx`, localizar el elemento `h1` y reemplazar el texto.
* **2. "Haz que el párrafo del hero sea más corto"** -> Editar `src/components/HeroSection.tsx`, localizar el elemento `p` y ajustar el texto descriptivo.
* **3. "Cambia la foto de fondo del hero"** -> Reemplazar el archivo en `src/assets/images/kitchen_hero_1782429963344.jpg` o cambiar la ruta en `src/components/HeroSection.tsx`.
* **4. "Cambia el color del texto del hero"** -> Editar `src/components/HeroSection.tsx` y ajustar las clases de color de Tailwind (ej. `text-white/90`).
* **5. "Añade un botón extra en el hero"** -> Editar `src/components/HeroSection.tsx`, duplicar el elemento `button` dentro del contenedor de botones y ajustar su texto y acción.
* **6. "Cambia el texto del botón principal del hero"** -> Editar `src/components/HeroSection.tsx` y cambiar el texto del primer botón.
* **7. "Cambia el texto del botón secundario del hero"** -> Editar `src/components/HeroSection.tsx` y cambiar el texto del segundo botón.
* **8. "Modifica el badge flotante del hero"** -> Editar `src/components/HeroSection.tsx` y ajustar el texto o icono del contenedor superior con Sparkles.
* **9. "Cambia el icono del badge del hero"** -> Editar `src/components/HeroSection.tsx`, importar un nuevo icono de Lucide y reemplazar `Sparkles`.
* **10. "Cambia los números de las estadísticas del hero"** -> Editar `src/components/HeroSection.tsx` y ajustar los valores numéricos en el grid inferior.
* **11. "Cambia las etiquetas de las estadísticas del hero"** -> Editar `src/components/HeroSection.tsx` y ajustar los textos descriptivos debajo de los números.
* **12. "Haz que las estadísticas del hero tengan 3 columnas en vez de 4"** -> Editar `src/components/HeroSection.tsx` y cambiar la clase `md:grid-cols-4` por `md:grid-cols-3`.
* **13. "Añade una animación de escala al hacer hover en los botones del hero"** -> Editar `src/components/HeroSection.tsx` y añadir clases de hover de Tailwind (ej. `hover:scale-105 transition-transform`).
* **14. "Cambia la opacidad del fondo oscuro del hero"** -> Editar `src/components/HeroSection.tsx` y ajustar la clase `opacity-85` en la imagen de fondo.
* **15. "Cambia el degradado del hero"** -> Editar `src/components/HeroSection.tsx` y ajustar las clases de degradado (ej. `from-charcoal via-charcoal/80 to-transparent`).

### Modificaciones en la Barra de Navegación (Header)
* **16. "Cambia el color de fondo del header al hacer scroll"** -> Editar `src/components/Header.tsx` y ajustar la clase `bg-white/85` en la condición `isScrolled`.
* **17. "Cambia la altura del header"** -> Editar `src/components/Header.tsx` y ajustar las clases de padding vertical (`py-2.5` y `py-5`).
* **18. "Añade un nuevo enlace de navegación en el header"** -> Editar `src/components/Header.tsx` y añadir un nuevo objeto al array `menuItems`.
* **19. "Cambia el texto de un enlace del header"** -> Editar `src/components/Header.tsx` y ajustar la propiedad `label` del objeto correspondiente en `menuItems`.
* **20. "Cambia el número de teléfono del header"** -> Editar `src/data.ts` y actualizar la variable `PHONE_NUMBER`.
* **21. "Cambia el icono de teléfono del header"** -> Editar `src/components/Header.tsx`, importar un nuevo icono de Lucide y reemplazar `Phone`.
* **22. "Cambia el color de la línea indicadora activa del header"** -> Editar `src/components/Header.tsx` y ajustar la clase `bg-[#538AEE]` en el elemento `motion.span`.
* **23. "Modifica la velocidad de transición del menú móvil"** -> Editar `src/components/Header.tsx` y ajustar la propiedad `duration` en la transición del cajón móvil.
* **24. "Cambia el icono de menú hamburguesa"** -> Editar `src/components/Header.tsx` y reemplazar `Menu` por otro icono de Lucide.
* **25. "Cambia el icono de cerrar del menú móvil"** -> Editar `src/components/Header.tsx` y reemplazar `X` por otro icono de Lucide.

### Modificaciones en el Logotipo (Logo)
* **26. "Cambia el texto principal del logo"** -> Editar `src/components/Logo.tsx` y reemplazar "CARPENTER".
* **27. "Cambia el subtítulo del logo"** -> Editar `src/components/Logo.tsx` y reemplazar "COMPANY".
* **28. "Cambia el grosor del borde del logo"** -> Editar `src/components/Logo.tsx` y ajustar la clase `border-[2.5px]`.
* **29. "Cambia el espaciado de letras del logo"** -> Editar `src/components/Logo.tsx` y ajustar las clases de tracking (ej. `tracking-[0.2em]`).
* **30. "Oculta el teléfono debajo del logo en el footer"** -> Editar `src/components/Footer.tsx` y pasar la prop `showPhone={false}` al componente `Logo`.

### Modificaciones en la Barra de Confianza (TrustBar)
* **31. "Cambia el título de la primera credencial"** -> Editar `src/components/TrustBar.tsx` y reemplazar "5 Años Garantía".
* **32. "Cambia el subtítulo de la primera credencial"** -> Editar `src/components/TrustBar.tsx` y reemplazar "Certificada por escrito".
* **33. "Cambia el icono de la primera credencial"** -> Editar `src/components/TrustBar.tsx`, importar un nuevo icono de Lucide y reemplazar `Award`.
* **34. "Cambia el color de fondo de los iconos de la barra de confianza"** -> Editar `src/components/TrustBar.tsx` y ajustar la clase `bg-brand-blue/10`.
* **35. "Cambia el color de los iconos de la barra de confianza"** -> Editar `src/components/TrustBar.tsx` y ajustar la clase `text-brand-blue`.
* **36. "Haz que la barra de confianza tenga fondo gris claro"** -> Editar `src/components/TrustBar.tsx` y cambiar la clase `bg-white` por `bg-soft-gray`.
* **37. "Añade una credencial extra en la barra de confianza"** -> Editar `src/components/TrustBar.tsx`, duplicar uno de los bloques de credencial y ajustar su contenido.
* **38. "Cambia el borde de la barra de confianza"** -> Editar `src/components/TrustBar.tsx` y ajustar la clase `border-y`.

### Modificaciones en el Slider Antes/Después (BeforeAfterSlider)
* **39. "Cambia el título de la sección del slider"** -> Editar `src/components/BeforeAfterSlider.tsx` y reemplazar "Visualice el Cambio Radial".
* **40. "Cambia el subtítulo de la sección del slider"** -> Editar `src/components/BeforeAfterSlider.tsx` y reemplazar el párrafo descriptivo.
* **41. "Cambia el texto del badge de ANTES"** -> Editar `src/components/BeforeAfterSlider.tsx` y reemplazar "ANTES".
* **42. "Cambia el texto del badge de DESPUÉS"** -> Editar `src/components/BeforeAfterSlider.tsx` y reemplazar "DESPUÉS (Carpenter Company)".
* **43. "Cambia el color de fondo del badge de DESPUÉS"** -> Editar `src/components/BeforeAfterSlider.tsx` y ajustar la clase `bg-[#538AEE]/95`.
* **44. "Cambia el color de fondo del badge de ANTES"** -> Editar `src/components/BeforeAfterSlider.tsx` y ajustar la clase `bg-[#000000]/90`.
* **45. "Cambia el icono del botón del divisor central"** -> Editar `src/components/BeforeAfterSlider.tsx`, importar un nuevo icono de Lucide y reemplazar `ArrowLeftRight`.
* **46. "Cambia el color del botón del divisor central"** -> Editar `src/components/BeforeAfterSlider.tsx` y ajustar la clase `bg-[#538AEE]`.
* **47. "Cambia el texto de ayuda inferior del slider"** -> Editar `src/components/BeforeAfterSlider.tsx` y reemplazar "Arrastre el círculo".
* **48. "Cambia la proporción de aspecto del slider en mobile"** -> Editar `src/components/BeforeAfterSlider.tsx` y ajustar la clase `aspect-[16/10]`.

### Modificaciones en la Sección de Servicios (ServicesSection)
* **49. "Cambia el título de la sección de servicios"** -> Editar `src/App.tsx`, localizar el encabezado de servicios y reemplazar el texto.
* **50. "Cambia el subtítulo de la sección de servicios"** -> Editar `src/App.tsx`, localizar el párrafo descriptivo de servicios y reemplazar el texto.
* **51. "Cambia el color de fondo del badge de servicios"** -> Editar `src/App.tsx` y ajustar la clase `bg-brand-blue/10` en el badge de servicios.
* **52. "Cambia el icono del badge de servicios"** -> Editar `src/App.tsx`, importar un nuevo icono de Lucide y reemplazar `Layers` en el badge de servicios.
* **53. "Cambia el título de un servicio específico"** -> Editar `src/data.ts` y actualizar la propiedad `title` del servicio correspondiente en `SERVICES`.
* **54. "Cambia la descripción de un servicio específico"** -> Editar `src/data.ts` y actualizar la propiedad `description` del servicio correspondiente en `SERVICES`.
* **55. "Cambia la foto de un servicio específico"** -> Editar `src/data.ts` y actualizar la propiedad `image` del servicio correspondiente en `SERVICES`.
* **56. "Añade una característica a un servicio específico"** -> Editar `src/data.ts` y añadir un nuevo elemento al array `features` del servicio correspondiente en `SERVICES`.
* **57. "Cambia el texto del botón de cotizar servicio"** -> Editar `src/App.tsx` y reemplazar "Cotizar Ahora" en el botón de la tarjeta de servicio.
* **58. "Cambia el icono del botón de cotizar servicio"** -> Editar `src/App.tsx` y ajustar el SVG dentro del botón de cotizar servicio.

### Modificaciones en la Sección 3D (Showcase3DSection)
* **59. "Cambia el título de la sección 3D"** -> Editar `src/components/Showcase3DSection.tsx` y reemplazar "Camine su Proyecto Antes de Fabricarlo".
* **60. "Cambia el subtítulo de la sección 3D"** -> Editar `src/components/Showcase3DSection.tsx` y reemplazar el párrafo descriptivo.
* **61. "Cambia el texto de la primera viñeta de la sección 3D"** -> Editar `src/components/Showcase3DSection.tsx` y reemplazar el texto del primer elemento de la lista.
* **62. "Cambia el texto de la segunda viñeta de la sección 3D"** -> Editar `src/components/Showcase3DSection.tsx` y reemplazar el texto del segundo elemento de la lista.
* **63. "Cambia el texto de la tercera viñeta de la sección 3D"** -> Editar `src/components/Showcase3DSection.tsx` y reemplazar el texto del tercer elemento de la lista.
* **64. "Cambia la foto de la sección 3D"** -> Editar `src/components/Showcase3DSection.tsx` y actualizar la ruta de la imagen en el elemento `img`.
* **65. "Cambia el texto del badge flotante de la sección 3D"** -> Editar `src/components/Showcase3DSection.tsx` y reemplazar "Simulación HD (Vista Showroom)".
* **66. "Cambia el color de fondo del badge flotante de la sección 3D"** -> Editar `src/components/Showcase3DSection.tsx` y ajustar la clase `bg-black/75`.
* **67. "Cambia el icono del badge flotante de la sección 3D"** -> Editar `src/components/Showcase3DSection.tsx`, importar un nuevo icono de Lucide y reemplazar `Eye`.
* **68. "Cambia el texto del botón de la sección 3D"** -> Editar `src/components/Showcase3DSection.tsx` y reemplazar "Solicitar Render Gratuito".

### Modificaciones en la Sección de Proceso (Timeline)
* **69. "Cambia el título de la sección de proceso"** -> Editar `src/components/Timeline.tsx` y reemplazar "Nuestra Ruta Hacia la Perfección".
* **70. "Cambia el subtítulo de la sección de proceso"** -> Editar `src/components/Timeline.tsx` y reemplazar el párrafo descriptivo.
* **71. "Cambia el título de un paso del proceso"** -> Editar `src/data.ts` y actualizar la propiedad `title` del paso correspondiente en `PROCESS_STEPS`.
* **72. "Cambia la descripción de un paso del proceso"** -> Editar `src/data.ts` y actualizar la propiedad `description` del paso correspondiente en `PROCESS_STEPS`.
* **73. "Cambia la duración de un paso del proceso"** -> Editar `src/data.ts` y actualizar la propiedad `duration` del paso correspondiente en `PROCESS_STEPS`.
* **74. "Añade un detalle a un paso del proceso"** -> Editar `src/data.ts` y añadir un nuevo elemento al array `details` del paso correspondiente en `PROCESS_STEPS`.
* **75. "Cambia el texto de la tarjeta de garantía inferior de proceso"** -> Editar `src/components/Timeline.tsx` y reemplazar el texto dentro del contenedor de garantía inferior.
* **76. "Cambia el icono de la tarjeta de garantía inferior de proceso"** -> Editar `src/components/Timeline.tsx`, importar un nuevo icono de Lucide y reemplazar `Award`.

### Modificaciones en la Galería de Proyectos (Gallery)
* **77. "Cambia el título de la sección de proyectos"** -> Editar `src/components/Gallery.tsx` y reemplazar "Nuestras Creaciones Finalizadas".
* **78. "Cambia el subtítulo de la sección de proyectos"** -> Editar `src/components/Gallery.tsx` y reemplazar el párrafo descriptivo.
* **79. "Cambia el nombre de un filtro de la galería"** -> Editar `src/components/Gallery.tsx` y ajustar la propiedad `label` del filtro correspondiente en el array `filters`.
* **80. "Cambia el título de un proyecto de la galería"** -> Editar `src/data.ts` y actualizar la propiedad `title` del proyecto correspondiente en `GALLERY_ITEMS`.
* **81. "Cambia la descripción de un proyecto de la galería"** -> Editar `src/data.ts` y actualizar la propiedad `description` del proyecto correspondiente en `GALLERY_ITEMS`.
* **82. "Cambia la foto de un proyecto de la galería"** -> Editar `src/data.ts` y actualizar la propiedad `image` del proyecto correspondiente en `GALLERY_ITEMS`.
* **83. "Cambia la categoría de un proyecto de la galería"** -> Editar `src/data.ts` y actualizar la propiedad `category` del proyecto correspondiente en `GALLERY_ITEMS`.
* **84. "Cambia el tamaño de una tarjeta de proyecto en el grid"** -> Editar `src/data.ts` y actualizar la propiedad `size` ('small', 'medium' o 'large') del proyecto correspondiente en `GALLERY_ITEMS`.
* **85. "Cambia el texto del botón de cotizar del lightbox"** -> Editar `src/components/Gallery.tsx` y reemplazar "Cotizar este Estilo" en el botón inferior del modal.
* **86. "Cambia las especificaciones técnicas del lightbox"** -> Editar `src/components/Gallery.tsx` y ajustar los textos de las filas de especificaciones (Garantía, Fabricación, Herraje).

### Modificaciones en el Comparador de Materiales (MaterialComparer)
* **87. "Cambia el título de la sección de materiales"** -> Editar `src/components/MaterialComparer.tsx` y reemplazar "Compara materiales para tu proyecto".
* **88. "Cambia el subtítulo de la sección de materiales"** -> Editar `src/components/MaterialComparer.tsx` y reemplazar el párrafo descriptivo.
* **89. "Cambia el nombre de un material"** -> Editar `src/components/MaterialComparer.tsx` y actualizar la propiedad `name` del material correspondiente en el array `MATERIALS`.
* **90. "Cambia la descripción de un material"** -> Editar `src/components/MaterialComparer.tsx` y actualizar la propiedad `description` del material correspondiente en el array `MATERIALS`.
* **91. "Cambia la foto de un material"** -> Editar `src/components/MaterialComparer.tsx` y actualizar la propiedad `imagePath` del material correspondiente en el array `MATERIALS`.
* **92. "Cambia la foto de respaldo de un material"** -> Editar `src/components/MaterialComparer.tsx` y actualizar la propiedad `fallbackImage` del material correspondiente en el array `MATERIALS`.
* **93. "Cambia el nivel de durabilidad de un material"** -> Editar `src/components/MaterialComparer.tsx` y actualizar la propiedad `durability` (valor de 0 a 10) del material correspondiente en `MATERIALS`.
* **94. "Cambia el nivel de resistencia a la humedad de un material"** -> Editar `src/components/MaterialComparer.tsx` y actualizar la propiedad `moistureResistance` (valor de 0 a 10) del material correspondiente en `MATERIALS`.
* **95. "Cambia el nivel de resistencia al calor de un material"** -> Editar `src/components/MaterialComparer.tsx` y actualizar la propiedad `heatResistance` (valor de 0 a 10) del material correspondiente en `MATERIALS`.
* **96. "Cambia el nivel de facilidad de limpieza de un material"** -> Editar `src/components/MaterialComparer.tsx` y actualizar la propiedad `cleanliness` (valor de 0 a 10) del material correspondiente en `MATERIALS`.
* **97. "Cambia el nivel de precio de un material"** -> Editar `src/components/MaterialComparer.tsx` y actualizar la propiedad `priceLevel` (valor de 1 a 5) del material correspondiente en `MATERIALS`.
* **98. "Cambia el mantenimiento recomendado de un material"** -> Editar `src/components/MaterialComparer.tsx` y actualizar la propiedad `maintenance` del material correspondiente en `MATERIALS`.
* **99. "Cambia la garantía de un material"** -> Editar `src/components/MaterialComparer.tsx` y actualizar la propiedad `guarantee` del material correspondiente en `MATERIALS`.
* **100. "Cambia la aplicación recomendada de un material"** -> Editar `src/components/MaterialComparer.tsx` y actualizar la propiedad `recommendedApplication` del material correspondiente en `MATERIALS`.
* **101. "Cambia el texto del botón de la sección de materiales"** -> Editar `src/components/MaterialComparer.tsx` y reemplazar "Solicitar recomendación de material".

### Modificaciones en el Carrusel de Marcas (BrandVelocityCarousel)
* **102. "Cambia el título de la sección de marcas"** -> Editar `src/components/BrandVelocityCarousel.tsx` y reemplazar "Trabajamos con marcas que elevan cada detalle".
* **103. "Cambia el subtítulo de la sección de marcas"** -> Editar `src/components/BrandVelocityCarousel.tsx` y reemplazar el párrafo descriptivo.
* **104. "Añade una nueva marca al carrusel"** -> Editar `src/components/BrandVelocityCarousel.tsx` y añadir un nuevo objeto al array `BRANDS`.
* **105. "Cambia el logo de una marca del carrusel"** -> Editar `src/components/BrandVelocityCarousel.tsx` y actualizar la propiedad `logo` de la marca correspondiente en `BRANDS`.
* **106. "Cambia el texto del botón de la sección de marcas"** -> Editar `src/components/BrandVelocityCarousel.tsx` y reemplazar "Conoce nuestros materiales".

### Modificaciones en la Sección de Beneficios (BenefitsSection)
* **107. "Cambia el título de la sección de beneficios"** -> Editar `src/components/BenefitsSection.tsx` y reemplazar "¿Por Qué Elegir Carpenter Company?".
* **108. "Cambia el subtítulo de la sección de beneficios"** -> Editar `src/components/BenefitsSection.tsx` y reemplazar el párrafo descriptivo.
* **109. "Cambia el título de un beneficio"** -> Editar `src/data.ts` y actualizar la propiedad `title` del beneficio correspondiente en `BENEFITS`.
* **110. "Cambia la descripción de un beneficio"** -> Editar `src/data.ts` y actualizar la propiedad `description` del beneficio correspondiente en `BENEFITS`.

### Modificaciones en la Calculadora (Calculator)
* **111. "Cambia el título de la sección de la calculadora"** -> Editar `src/components/Calculator.tsx` y reemplazar "Configure su Proyecto Ideal".
* **112. "Cambia el subtítulo de la sección de la calculadora"** -> Editar `src/components/Calculator.tsx` y reemplazar el párrafo descriptivo.
* **113. "Cambia el nombre de un tipo de proyecto en la calculadora"** -> Editar `src/data.ts` y actualizar la propiedad `text` del tipo de proyecto correspondiente en `CALCULATOR_COEFFICIENTS.projectType`.
* **114. "Cambia el precio base de un tipo de proyecto en la calculadora"** -> Editar `src/data.ts` y actualizar la propiedad `basePrice` del tipo de proyecto correspondiente en `CALCULATOR_COEFFICIENTS.projectType`.
* **115. "Cambia el tiempo de fabricación de un tipo de proyecto en la calculadora"** -> Editar `src/data.ts` y actualizar la propiedad `timeDays` del tipo de proyecto correspondiente en `CALCULATOR_COEFFICIENTS.projectType`.
* **116. "Cambia el multiplicador de tamaño en la calculadora"** -> Editar `src/data.ts` y actualizar la propiedad `multiplier` del tamaño correspondiente en `CALCULATOR_COEFFICIENTS.size`.
* **117. "Cambia el multiplicador de material en la calculadora"** -> Editar `src/data.ts` y actualizar la propiedad `multiplier` del material correspondiente en `CALCULATOR_COEFFICIENTS.material`.
* **118. "Cambia el precio plano de la encimera en la calculadora"** -> Editar `src/data.ts` y actualizar la propiedad `flatPrice` de la encimera correspondiente en `CALCULATOR_COEFFICIENTS.countertop`.
* **119. "Cambia el precio plano de un accesorio en la calculadora"** -> Editar `src/data.ts` y actualizar la propiedad `flatPrice` del accesorio correspondiente en `CALCULATOR_COEFFICIENTS.accessories`.
* **120. "Cambia el texto del botón de la calculadora"** -> Editar `src/components/Calculator.tsx` y reemplazar "Solicitar Cotización Cerrada".

### Modificaciones en la Sección de Equipo (Team)
* **121. "Cambia el título de la sección de equipo"** -> Editar `src/components/Team.tsx` y reemplazar "Maestría Humana y Precisión en Cada Detalle".
* **122. "Cambia el subtítulo de la sección de equipo"** -> Editar `src/components/Team.tsx` y reemplazar el párrafo descriptivo.
* **123. "Cambia el nombre de un miembro del equipo"** -> Editar `src/data.ts` y actualizar la propiedad `name` del miembro correspondiente en `TEAM_MEMBERS`.
* **124. "Cambia el rol de un miembro del equipo"** -> Editar `src/data.ts` y actualizar la propiedad `role` del miembro correspondiente en `TEAM_MEMBERS`.
* **125. "Cambia la especialidad de un miembro del equipo"** -> Editar `src/data.ts` y actualizar la propiedad `specialty` del miembro correspondiente en `TEAM_MEMBERS`.
* **126. "Cambia la experiencia de un miembro del equipo"** -> Editar `src/data.ts` y actualizar la propiedad `experience` del miembro correspondiente en `TEAM_MEMBERS`.
* **127. "Cambia la biografía de un miembro del equipo"** -> Editar `src/data.ts` y actualizar la propiedad `bio` del miembro correspondiente en `TEAM_MEMBERS`.
* **128. "Cambia la foto de un miembro del equipo"** -> Editar `src/data.ts` y actualizar la propiedad `image` del miembro correspondiente en `TEAM_MEMBERS`.
* **129. "Cambia el enlace de LinkedIn de un miembro del equipo"** -> Editar `src/data.ts` y actualizar la propiedad `socials.linkedin` del miembro correspondiente en `TEAM_MEMBERS`.
* **130. "Cambia el enlace de Instagram de un miembro del equipo"** -> Editar `src/data.ts` y actualizar la propiedad `socials.instagram` del miembro correspondiente en `TEAM_MEMBERS`.
* **131. "Cambia el texto de la tarjeta de compromiso inferior de equipo"** -> Editar `src/components/Team.tsx` y reemplazar el texto dentro del contenedor de compromiso inferior.
* **132. "Cambia el texto del botón de la tarjeta de compromiso inferior de equipo"** -> Editar `src/components/Team.tsx` y reemplazar "Hablar con un Experto".

### Modificaciones en la Sección de Testimonios (Testimonials)
* **133. "Cambia el título de la sección de testimonios"** -> Editar `src/App.tsx`, localizar el encabezado de testimonios y reemplazar el texto.
* **134. "Cambia el subtítulo de la sección de testimonios"** -> Editar `src/App.tsx`, localizar el párrafo descriptivo de testimonios y reemplazar el texto.
* **135. "Cambia el nombre de un cliente en los testimonios"** -> Editar `src/data.ts` y actualizar la propiedad `name` del testimonio correspondiente en `TESTIMONIALS`.
* **136. "Cambia el rol de un cliente en los testimonios"** -> Editar `src/data.ts` y actualizar la propiedad `role` del testimonio correspondiente en `TESTIMONIALS`.
* **137. "Cambia la ciudad de un cliente en los testimonios"** -> Editar `src/data.ts` y actualizar la propiedad `city` del testimonio correspondiente en `TESTIMONIALS`.
* **138. "Cambia el comentario de un cliente en los testimonios"** -> Editar `src/data.ts` y actualizar la propiedad `comment` del testimonio correspondiente en `TESTIMONIALS`.
* **139. "Cambia la foto de perfil de un cliente en los testimonios"** -> Editar `src/data.ts` y actualizar la propiedad `avatar` del testimonio correspondiente en `TESTIMONIALS`.
* **140. "Cambia la valoración de estrellas de un testimonio"** -> Editar `src/data.ts` y actualizar la propiedad `rating` (valor de 1 a 5) del testimonio correspondiente en `TESTIMONIALS`.

### Modificaciones en la Sección de Preguntas Frecuentes (FAQ)
* **141. "Cambia el título de la sección de preguntas"** -> Editar `src/components/FAQ.tsx` y reemplazar "Preguntas Frecuentes".
* **142. "Cambia el subtítulo de la sección de preguntas"** -> Editar `src/components/FAQ.tsx` y reemplazar el párrafo descriptivo.
* **143. "Cambia el texto de una pregunta frecuente"** -> Editar `src/data.ts` y actualizar la propiedad `question` de la pregunta correspondiente en `FAQS`.
* **144. "Cambia el texto de una respuesta frecuente"** -> Editar `src/data.ts` y actualizar la propiedad `answer` de la pregunta correspondiente en `FAQS`.

### Modificaciones en el Formulario de Contacto (ContactForm)
* **145. "Cambia el título de la columna de datos de contacto"** -> Editar `src/components/ContactForm.tsx` y reemplazar "Diseñemos Juntos Su Siguiente Espacio".
* **146. "Cambia la dirección de la oficina en el formulario"** -> Editar `src/components/ContactForm.tsx` y reemplazar el texto de la dirección en la columna izquierda.
* **147. "Cambia el correo electrónico de contacto"** -> Editar `src/components/ContactForm.tsx` y reemplazar "info@carpentercompany.com".
* **148. "Cambia el título del formulario de contacto"** -> Editar `src/components/ContactForm.tsx` y reemplazar "Solicitud de Presupuesto Formal".
* **149. "Cambia el subtítulo del formulario de contacto"** -> Editar `src/components/ContactForm.tsx` y reemplazar el párrafo descriptivo del formulario.
* **150. "Cambia el placeholder del campo Nombre"** -> Editar `src/components/ContactForm.tsx` y reemplazar "Ej. María Sánchez" en el atributo `placeholder` del input correspondiente.
* **151. "Cambia el placeholder del campo Teléfono"** -> Editar `src/components/ContactForm.tsx` y reemplazar "Ej. 829.342.9551" en el atributo `placeholder` del input correspondiente.
* **152. "Cambia el placeholder del campo Correo"** -> Editar `src/components/ContactForm.tsx` y reemplazar "Ej. maria@ejemplo.com" en el atributo `placeholder` del input correspondiente.
* **153. "Cambia el placeholder del campo Ciudad"** -> Editar `src/components/ContactForm.tsx` y reemplazar "Ej. Santo Domingo, Bella Vista" en el atributo `placeholder` del input correspondiente.
* **154. "Cambia el placeholder del campo Mensaje"** -> Editar `src/components/ContactForm.tsx` y reemplazar el texto del atributo `placeholder` del textarea correspondiente.
* **155. "Cambia el mensaje de éxito del formulario"** -> Editar `src/components/ContactForm.tsx` y reemplazar los textos dentro del contenedor de éxito animado.
* **156. "Cambia el texto del botón de enviar formulario"** -> Editar `src/components/ContactForm.tsx` y reemplazar "Enviar Solicitud".

### Modificaciones en el Mapa de Cobertura (CoverageMap)
* **157. "Cambia el título de la sección de cobertura"** -> Editar `src/components/CoverageMap.tsx` y reemplazar "Nuestras Áreas de Cobertura e Instalación".
* **158. "Cambia el subtítulo de la sección de cobertura"** -> Editar `src/components/CoverageMap.tsx` y reemplazar el párrafo descriptivo.
* **159. "Cambia el nombre de una zona de cobertura"** -> Editar `src/components/CoverageMap.tsx` y actualizar la propiedad `name` de la zona correspondiente en el array `COVERAGE_ZONES`.
* **160. "Cambia la descripción de una zona de cobertura"** -> Editar `src/components/CoverageMap.tsx` y actualizar la propiedad `description` de la zona correspondiente en el array `COVERAGE_ZONES`.
* **161. "Cambia el tiempo de entrega de una zona de cobertura"** -> Editar `src/components/CoverageMap.tsx` y actualizar la propiedad `deliveryTime` de la zona correspondiente en el array `COVERAGE_ZONES`.
* **162. "Cambia el costo de flete de una zona de cobertura"** -> Editar `src/components/CoverageMap.tsx` y actualizar la propiedad `freightCost` de la zona correspondiente en el array `COVERAGE_ZONES`.
* **163. "Añade un sector a una zona de cobertura"** -> Editar `src/components/CoverageMap.tsx` y añadir un nuevo elemento al array `sectors` de la zona correspondiente en `COVERAGE_ZONES`.
* **164. "Cambia el texto del botón de geolocalización del mapa"** -> Editar `src/components/CoverageMap.tsx` y reemplazar "Trazar Ruta Desde Mi Ubicación".
* **165. "Cambia las indicaciones de ruta paso a paso"** -> Editar `src/components/CoverageMap.tsx` y ajustar los textos dentro del array `routeSteps` en la función `calculateDistanceToBani` o `applyFallbackRoute`.

### Modificaciones en el Pie de Página (Footer)
* **166. "Cambia la descripción de la marca en el footer"** -> Editar `src/components/Footer.tsx` y reemplazar el párrafo descriptivo debajo del logo.
* **167. "Cambia el enlace de Instagram del footer"** -> Editar `src/components/Footer.tsx` y actualizar el atributo `href` del enlace de Instagram.
* **168. "Cambia el enlace de Facebook del footer"** -> Editar `src/components/Footer.tsx` y actualizar the atributo `href` del enlace de Facebook.
* **169. "Cambia los horarios de operación del footer"** -> Editar `src/components/Footer.tsx` y ajustar los textos de los horarios de Lunes a Sábado.
* **170. "Cambia el texto de copyright del footer"** -> Editar `src/components/Footer.tsx` y reemplazar el texto de copyright inferior.