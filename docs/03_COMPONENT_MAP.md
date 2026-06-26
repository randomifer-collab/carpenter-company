# 03. Component Map - Carpenter Company

Este documento detalla de forma exhaustiva cada componente de React en la aplicación.

---

## 1. Preloader
* **Ruta:** `src/components/Preloader.tsx`
* **Responsabilidad:** Mostrar una pantalla de carga elegante con el logotipo animado mientras la aplicación inicializa sus recursos.
* **Descripción:** Utiliza Framer Motion para desvanecer la pantalla de carga una vez que el estado `loading` cambia a `false`.
* **Nivel de Importancia:** Alto (Primera impresión visual).
* **Componente Padre:** `App`
* **Componentes Hijos:** Ninguno.
* **Props:**
  * `loading: boolean` (Controla la visibilidad del preloader).
* **Estado Interno:** Ninguno.
* **Dependencias:** `motion/react`
* **Reutilizable:** Sí.
* **Dónde se utiliza:** `src/App.tsx`
* **Quién puede modificarlo:** Diseñador UI / Desarrollador Frontend.
* **Impacto de modificación:** Bajo (Solo afecta la pantalla de carga inicial).
* **Complejidad:** Baja.

---

## 2. FloatingWhatsAppButton
* **Ruta:** `src/components/FloatingWhatsAppButton.tsx`
* **Responsabilidad:** Proveer un acceso directo flotante y persistente para chatear con un asesor por WhatsApp.
* **Descripción:** Botón circular verde con un anillo pulsante de atención y un tooltip descriptivo al hacer hover.
* **Nivel de Importancia:** Crítico (Principal canal de conversión rápida).
* **Componente Padre:** `App`
* **Componentes Hijos:** Ninguno.
* **Props:** Ninguna.
* **Estado Interno:** Ninguno.
* **Dependencias:** `motion/react`, `src/data.ts` (`WHATSAPP_LINK`), `src/lib/analytics.ts` (`trackCTA`).
* **Reutilizable:** Sí.
* **Dónde se utiliza:** `src/App.tsx`
* **Quién puede modificarlo:** Desarrollador Frontend.
* **Impacto de modificación:** Medio (Afecta la conversión directa).
* **Complejidad:** Baja.

---

## 3. Header
* **Ruta:** `src/components/Header.tsx`
* **Responsabilidad:** Barra de navegación superior fija con comportamiento inteligente al hacer scroll y menú móvil colapsable.
* **Descripción:** Cambia de fondo transparente a translúcido con desenfoque al hacer scroll. Resalta la sección activa mediante un indicador de línea animado.
* **Nivel de Importancia:** Crítico (Navegación global).
* **Componente Padre:** `App`
* **Componentes Hijos:** `Logo`
* **Props:**
  * `onQuoteClick: () => void` (Función para hacer scroll al formulario de contacto).
* **Estado Interno:**
  * `isScrolled: boolean` (Detecta si el usuario ha bajado en la página).
  * `mobileMenuOpen: boolean` (Controla la apertura del menú móvil).
  * `activeSection: string` (Almacena el ID de la sección visible en pantalla).
* **Dependencias:** `motion/react`, `lucide-react`, `src/data.ts` (`PHONE_NUMBER`).
* **Reutilizable:** No (Específico de la landing page).
* **Dónde se utiliza:** `src/App.tsx`
* **Quién puede modificarlo:** Desarrollador Frontend.
* **Impacto de modificación:** Alto (Puede romper la navegación y el responsive).
* **Complejidad:** Media-Alta.

---

## 4. HeroSection
* **Ruta:** `src/components/HeroSection.tsx`
* **Responsabilidad:** Presentar la propuesta de valor principal de la marca con un fondo de impacto y estadísticas clave.
* **Descripción:** Sección de pantalla completa con imagen de fondo de cocina de lujo, textos animados, botones de acción y un grid de estadísticas de confianza.
* **Nivel de Importancia:** Crítico (Retención del usuario).
* **Componente Padre:** `App`
* **Componentes Hijos:** Ninguno.
* **Props:**
  * `onQuoteClick: () => void` (Función para activar el scroll al formulario).
* **Estado Interno:** Ninguno.
* **Dependencias:** `motion/react`, `lucide-react`, `src/lib/analytics.ts` (`trackCTA`).
* **Reutilizable:** No.
* **Dónde se utiliza:** `src/App.tsx`
* **Quién puede modificarlo:** Diseñador UI / Redactor de Contenidos.
* **Impacto de modificación:** Alto (Afecta la primera sección visible).
* **Complejidad:** Media.

---

## 5. TrustBar
* **Ruta:** `src/components/TrustBar.tsx`
* **Responsabilidad:** Mostrar credenciales de confianza rápidas justo debajo del Hero.
* **Descripción:** Fila horizontal con 5 iconos y textos cortos que destacan la garantía, renders 3D gratis, materiales premium, instaladores propios y trato exclusivo.
* **Nivel de Importancia:** Alto (Establece credibilidad).
* **Componente Padre:** `App`
* **Componentes Hijos:** Ninguno.
* **Props:** Ninguna.
* **Estado Interno:** Ninguno.
* **Dependencias:** `lucide-react`.
* **Reutilizable:** Sí.
* **Dónde se utiliza:** `src/App.tsx`
* **Quién puede modificarlo:** Diseñador UI.
* **Impacto de modificación:** Bajo.
* **Complejidad:** Baja.

---

## 6. BeforeAfterSlider
* **Ruta:** `src/components/BeforeAfterSlider.tsx`
* **Responsabilidad:** Permitir al usuario comparar visualmente una cocina antigua con una remodelada mediante un control deslizante.
* **Descripción:** Superpone dos imágenes utilizando una máscara de recorte (`clipPath`) controlada por la posición del cursor o arrastre táctil.
* **Nivel de Importancia:** Alto (Demostración interactiva de calidad).
* **Componente Padre:** `App`
* **Componentes Hijos:** Ninguno.
* **Props:**
  * `beforeImage: string` (Ruta de la imagen del antes).
  * `afterImage: string` (Ruta de la imagen del después).
* **Estado Interno:**
  * `sliderPosition: number` (Porcentaje de 0 a 100 que define la posición del divisor).
  * `isDragging: boolean` (Detecta si el usuario está arrastrando el control).
* **Estado de Referencia:** `containerRef` (Referencia al contenedor para calcular coordenadas).
* **Dependencias:** `motion/react`, `lucide-react`.
* **Reutilizable:** Sí.
* **Dónde se utiliza:** `src/App.tsx`
* **Quién puede modificarlo:** Desarrollador Frontend.
* **Impacto de modificación:** Medio (Puede romper la interactividad táctil).
* **Complejidad:** Media-Alta.

---

## 7. Showcase3DSection
* **Ruta:** `src/components/Showcase3DSection.tsx`
* **Responsabilidad:** Promocionar el servicio de modelado fotorrealista en 3D (renders) sin costo.
* **Descripción:** Sección de dos columnas que explica los beneficios de ver el proyecto en 3D antes de fabricarlo, acompañada de una imagen de renderizado de alta definición.
* **Nivel de Importancia:** Alto (Diferenciador comercial).
* **Componente Padre:** `App`
* **Componentes Hijos:** Ninguno.
* **Props:**
  * `onQuoteClick: () => void` (Función para activar el scroll al formulario).
* **Estado Interno:** Ninguno.
* **Dependencias:** `lucide-react`, `src/lib/analytics.ts` (`trackCTA`).
* **Reutilizable:** No.
* **Dónde se utiliza:** `src/App.tsx`
* **Quién puede modificarlo:** Redactor de Contenidos.
* **Impacto de modificación:** Medio.
* **Complejidad:** Baja.

---

## 8. Timeline
* **Ruta:** `src/components/Timeline.tsx`
* **Responsabilidad:** Explicar de forma secuencial las 8 fases del proceso de trabajo de la empresa.
* **Descripción:** Línea de tiempo vertical interactiva que alterna tarjetas a izquierda y derecha en desktop, mostrando duraciones y listas de verificación detalladas.
* **Nivel de Importancia:** Alto (Transparencia de procesos).
* **Componente Padre:** `App`
* **Componentes Hijos:** Ninguno.
* **Props:** Ninguna.
* **Estado Interno:** Ninguno.
* **Dependencias:** `motion/react`, `lucide-react`, `src/data.ts` (`PROCESS_STEPS`).
* **Reutilizable:** Sí.
* **Dónde se utiliza:** `src/App.tsx`
* **Quién puede modificarlo:** Desarrollador Frontend.
* **Impacto de modificación:** Medio.
* **Complejidad:** Media.

---

## 9. Gallery
* **Ruta:** `src/components/Gallery.tsx`
* **Responsabilidad:** Mostrar el portafolio de proyectos finalizados con filtros de categoría y visualizador de pantalla completa (Lightbox).
* **Descripción:** Grid masonry responsivo con animaciones de entrada fluidas al cambiar de filtro. El Lightbox permite navegar entre imágenes con botones laterales y teclado.
* **Nivel de Importancia:** Crítico (Prueba social y portafolio).
* **Componente Padre:** `App`
* **Componentes Hijos:** Ninguno.
* **Props:** Ninguna.
* **Estado Interno:**
  * `activeFilter: string` (Filtro de categoría seleccionado).
  * `lightboxIndex: number | null` (Índice de la imagen abierta en el Lightbox).
* **Dependencias:** `motion/react`, `lucide-react`, `src/data.ts` (`GALLERY_ITEMS`).
* **Reutilizable:** Sí.
* **Dónde se utiliza:** `src/App.tsx`
* **Quién puede modificarlo:** Desarrollador Frontend.
* **Impacto de modificación:** Alto (Afecta la visualización del portafolio).
* **Complejidad:** Alta.

---

## 10. MaterialComparer
* **Ruta:** `src/components/MaterialComparer.tsx`
* **Responsabilidad:** Permitir al usuario comparar técnicamente las propiedades de hasta 3 materiales de construcción.
* **Descripción:** Grid de tarjetas de materiales con imágenes reales. Al seleccionar materiales, se despliega un panel comparativo con barras de progreso que miden durabilidad, resistencia a la humedad, calor y facilidad de limpieza.
* **Nivel de Importancia:** Crítico (Educación del cliente y conversión).
* **Componente Padre:** `App`
* **Componentes Hijos:** Ninguno.
* **Props:** Ninguna.
* **Estado Interno:**
  * `selectedMaterials: Material[]` (Lista de materiales seleccionados para comparar).
  * `hoveredCardId: string | null` (ID de la tarjeta sobre la que se hace hover para atenuar las demás).
* **Dependencias:** `motion/react`, `lucide-react`, `src/lib/analytics.ts` (`trackCTA`, `trackEvent`).
* **Reutilizable:** Sí.
* **Dónde se utiliza:** `src/App.tsx`
* **Quién puede modificarlo:** Desarrollador Frontend.
* **Impacto de modificación:** Alto (Lógica de comparación compleja).
* **Complejidad:** Alta.

---

## 11. BrandVelocityCarousel
* **Ruta:** `src/components/BrandVelocityCarousel.tsx`
* **Responsabilidad:** Mostrar un carrusel infinito de logotipos de marcas aliadas de herrajes y materiales.
* **Descripción:** Utiliza un componente de velocidad de scroll para desplazar los logotipos de forma continua y fluida. Al hacer scroll vertical, la velocidad del carrusel aumenta de forma elegante.
* **Nivel de Importancia:** Alto (Respaldo de marcas internacionales).
* **Componente Padre:** `App`
* **Componentes Hijos:** `ScrollVelocity`
* **Props:** Ninguna.
* **Estado Interno:** Ninguno.
* **Dependencias:** `lucide-react`, `src/lib/analytics.ts` (`trackCTA`).
* **Reutilizable:** Sí.
* **Dónde se utiliza:** `src/App.tsx`
* **Quién puede modificarlo:** Desarrollador Frontend.
* **Impacto de modificación:** Medio.
* **Complejidad:** Media.

---

## 12. BenefitsSection
* **Ruta:** `src/components/BenefitsSection.tsx`
* **Responsabilidad:** Listar los 6 beneficios estructurales y comerciales de elegir a la empresa.
* **Descripción:** Grid de tarjetas limpias con iconos minimalistas y descripciones detalladas sobre plusvalía, organización y garantías.
* **Nivel de Importancia:** Alto (Argumentación de ventas).
* **Componente Padre:** `App`
* **Componentes Hijos:** Ninguno.
* **Props:** Ninguna.
* **Estado Interno:** Ninguno.
* **Dependencias:** `motion/react`, `lucide-react`, `src/data.ts` (`BENEFITS`).
* **Reutilizable:** Sí.
* **Dónde se utiliza:** `src/App.tsx`
* **Quién puede modificarlo:** Diseñador UI.
* **Impacto de modificación:** Bajo.
* **Complejidad:** Baja.

---

## 13. StatisticsSection
* **Ruta:** `src/components/StatisticsSection.tsx`
* **Responsabilidad:** Mostrar cifras de impacto de la empresa en un formato visualmente imponente.
* **Descripción:** Banner oscuro con 4 columnas que destacan los proyectos entregados, años de experiencia, personalización y satisfacción del cliente.
* **Nivel de Importancia:** Medio.
* **Componente Padre:** `App`
* **Componentes Hijos:** Ninguno.
* **Props:** Ninguna.
* **Estado Interno:** Ninguno.
* **Dependencias:** `src/data.ts` (`STATISTICS`).
* **Reutilizable:** Sí.
* **Dónde se utiliza:** `src/App.tsx`
* **Quién puede modificarlo:** Redactor de Contenidos.
* **Impacto de modificación:** Bajo.
* **Complejidad:** Baja.

---

## 14. Calculator
* **Ruta:** `src/components/Calculator.tsx`
* **Responsabilidad:** Permitir al usuario simular el presupuesto y tiempo estimado de su proyecto modular.
* **Descripción:** Formulario interactivo de 6 pasos (tipo de proyecto, tamaño, material, encimera, color y accesorios). Calcula dinámicamente el precio estimado y permite enviar los detalles directamente al formulario de contacto.
* **Nivel de Importancia:** Crítico (Generación de leads calificados).
* **Componente Padre:** `App`
* **Componentes Hijos:** Ninguno.
* **Props:**
  * `onQuoteRequested: (details: string) => void` (Función para pasar los detalles calculados al formulario de contacto).
* **Estado Interno:**
  * `selections: CalculatorState` (Objeto con todas las opciones seleccionadas por el usuario).
* **Dependencias:** `motion/react`, `lucide-react`, `src/data.ts` (`CALCULATOR_COEFFICIENTS`), `src/lib/analytics.ts` (`trackCTA`).
* **Reutilizable:** Sí.
* **Dónde se utiliza:** `src/App.tsx`
* **Quién puede modificarlo:** Desarrollador Frontend (Lógica matemática de precios).
* **Impacto de modificación:** Alto (Afecta la estimación de precios y la generación de leads).
* **Complejidad:** Alta.

---

## 15. Team
* **Ruta:** `src/components/Team.tsx`
* **Responsabilidad:** Presentar a los directores y especialistas internos de la empresa.
* **Descripción:** Grid de tarjetas de perfil con retratos en escala de grises que se colorean al hacer hover, acompañados de biografías, especialidades y enlaces de contacto.
* **Nivel de Importancia:** Alto (Humanización de la marca).
* **Componente Padre:** `App`
* **Componentes Hijos:** Ninguno.
* **Props:** Ninguna.
* **Estado Interno:** Ninguno.
* **Dependencias:** `motion/react`, `lucide-react`, `src/data.ts` (`TEAM_MEMBERS`).
* **Reutilizable:** Sí.
* **Dónde se utiliza:** `src/App.tsx`
* **Quién puede modificarlo:** Redactor de Contenidos.
* **Impacto de modificación:** Bajo.
* **Complejidad:** Baja.

---

## 16. FAQ
* **Ruta:** `src/components/FAQ.tsx`
* **Responsabilidad:** Resolver las dudas más comunes de los clientes potenciales.
* **Descripción:** Acordeón interactivo con animaciones de apertura y cierre suaves controladas por Framer Motion.
* **Nivel de Importancia:** Alto (Reducción de fricción de compra).
* **Componente Padre:** `App`
* **Componentes Hijos:** Ninguno.
* **Props:** Ninguna.
* **Estado Interno:**
  * `openId: string | null` (ID de la pregunta abierta actualmente).
* **Dependencias:** `motion/react`, `lucide-react`, `src/data.ts` (`FAQS`).
* **Reutilizable:** Sí.
* **Dónde se utiliza:** `src/App.tsx`
* **Quién puede modificarlo:** Redactor de Contenidos.
* **Impacto de modificación:** Bajo.
* **Complejidad:** Baja.

---

## 17. FooterCTASection
* **Ruta:** `src/components/FooterCTASection.tsx`
* **Responsabilidad:** Activar un último llamado a la acción antes del pie de página.
* **Descripción:** Banner de pantalla ancha con imagen de fondo oscurecida, textos persuasivos y botones para cotizar o chatear por WhatsApp.
* **Nivel de Importancia:** Alto (Conversión final).
* **Componente Padre:** `App`
* **Componentes Hijos:** Ninguno.
* **Props:**
  * `onQuoteClick: () => void` (Función para activar el scroll al formulario).
* **Estado Interno:** Ninguno.
* **Dependencias:** `src/data.ts` (`WHATSAPP_LINK`), `src/lib/analytics.ts` (`trackCTA`).
* **Reutilizable:** No.
* **Dónde se utiliza:** `src/App.tsx`
* **Quién puede modificarlo:** Redactor de Contenidos.
* **Impacto de modificación:** Medio.
* **Complejidad:** Baja.

---

## 18. ContactForm
* **Ruta:** `src/components/ContactForm.tsx`
* **Responsabilidad:** Capturar los datos de contacto y especificaciones del proyecto del cliente.
* **Descripción:** Formulario con validación de campos en tiempo real. Soporta la recepción de mensajes pre-llenados desde la calculadora de presupuestos. Muestra una pantalla de éxito animada con un número de folio aleatorio al enviar.
* **Nivel de Importancia:** Crítico (Captura de leads final).
* **Componente Padre:** `App`
* **Componentes Hijos:** Ninguno.
* **Props:**
  * `prefilledMessage?: string` (Mensaje pre-llenado opcional proveniente de la calculadora).
  * `clearPrefilledMessage?: () => void` (Función para limpiar el mensaje pre-llenado tras el envío).
* **Estado Interno:**
  * `formData: { nombre, telefono, correo, ciudad, mensaje }` (Estado de los campos del formulario).
  * `errors: Record<string, string>` (Errores de validación de campos).
  * `isSubmitting: boolean` (Controla el estado de carga durante el envío).
  * `submitSuccess: boolean` (Controla la visualización de la pantalla de éxito).
* **Dependencias:** `motion/react`, `lucide-react`, `src/data.ts` (`PHONE_NUMBER`, `WHATSAPP_LINK`), `src/lib/analytics.ts` (`trackEvent`).
* **Reutilizable:** Sí.
* **Dónde se utiliza:** `src/App.tsx`
* **Quién puede modificarlo:** Desarrollador Frontend.
* **Impacto de modificación:** Crítico (Cualquier error aquí detiene la captura de leads).
* **Complejidad:** Media-Alta.

---

## 19. CoverageMap
* **Ruta:** `src/components/CoverageMap.tsx`
* **Responsabilidad:** Mostrar las zonas de cobertura de instalación y calcular rutas de flete interactivas.
* **Descripción:** Mapa SVG interactivo de la República Dominicana con hotspots interactivos. Incluye un geolocalizador que calcula la distancia por carretera (fórmula Haversine) desde la ubicación del usuario hasta el taller central en Baní, trazando una ruta animada en el mapa.
* **Nivel de Importancia:** Alto (Logística y transparencia).
* **Componente Padre:** `App`
* **Componentes Hijos:** Ninguno.
* **Props:** Ninguna.
* **Estado Interno:**
  * `selectedZone: Zone` (Zona de cobertura seleccionada para mostrar detalles).
  * `hoveredZone: Zone | null` (Zona sobre la que se hace hover para mostrar tooltip).
  * `activePin: string | null` (ID del pin activo en el mapa).
  * `showRoute: boolean` (Controla si se muestra la ruta trazada).
  * `geoState: 'idle' | 'loading' | 'success' | 'fallback'` (Estado de la geolocalización).
  * `userCoords: { lat, lng } | null` (Coordenadas GPS del usuario).
  * `routeInfo: { distance, time, originName, routeSteps, svgStartPoint } | null` (Información de la ruta calculada).
* **Dependencias:** `motion/react`, `lucide-react`, `src/lib/analytics.ts` (`trackCTA`, `trackEvent`).
* **Reutilizable:** Sí.
* **Dónde se utiliza:** `src/App.tsx`
* **Quién puede modificarlo:** Desarrollador Frontend (Lógica matemática de geolocalización y SVG).
* **Impacto de modificación:** Alto (Lógica de geolocalización y renderizado SVG compleja).
* **Complejidad:** Alta.

---

## 20. Footer
* **Ruta:** `src/components/Footer.tsx`
* **Responsabilidad:** Pie de página con enlaces de navegación, horarios de operación, redes sociales y créditos de diseño.
* **Descripción:** Diseño oscuro de tres columnas con scroll suave hacia arriba y enlaces directos a secciones específicas de la página.
* **Nivel de Importancia:** Alto (Cierre de página y navegación secundaria).
* **Componente Padre:** `App`
* **Componentes Hijos:** `Logo`
* **Props:** Ninguna.
* **Estado Interno:** Ninguno.
* **Dependencias:** `motion/react`, `lucide-react`, `src/data.ts` (`PHONE_NUMBER`, `WHATSAPP_LINK`).
* **Reutilizable:** No.
* **Dónde se utiliza:** `src/App.tsx`
* **Quién puede modificarlo:** Desarrollador Frontend.
* **Impacto de modificación:** Medio.
* **Complejidad:** Baja.

---

## 21. Logo
* **Ruta:** `src/components/Logo.tsx`
* **Responsabilidad:** Renderizar la identidad visual corporativa de la marca de forma consistente.
* **Descripción:** Logotipo tipográfico enmarcado con espaciado de letras extremo y número de teléfono integrado opcional. Soporta variantes clara (light) y oscura.
* **Nivel de Importancia:** Alto (Consistencia de marca).
* **Componente Padre:** `Header`, `Footer`
* **Componentes Hijos:** Ninguno.
* **Props:**
  * `className?: string` (Clases de estilo adicionales).
  * `showPhone?: boolean` (Controla si se muestra el teléfono debajo del logo).
  * `light?: boolean` (Activa la variante de color blanco para fondos oscuros).
* **Estado Interno:** Ninguno.
* **Dependencias:** Ninguna.
* **Reutilizable:** Sí.
* **Dónde se utiliza:** `src/components/Header.tsx`, `src/components/Footer.tsx`
* **Quién puede modificarlo:** Diseñador UI.
* **Impacto de modificación:** Medio (Afecta la visualización de la marca).
* **Complejidad:** Baja.

---

## 22. ScrollVelocity
* **Ruta:** `src/components/ScrollVelocity.tsx`
* **Responsabilidad:** Crear un efecto de marquesina infinita de alta velocidad que reacciona al scroll del usuario.
* **Descripción:** Utiliza hooks avanzados de Framer Motion (`useScroll`, `useVelocity`, `useSpring`, `useAnimationFrame`) para desplazar elementos de forma continua y acelerar el movimiento de forma proporcional a la velocidad de scroll vertical del navegador.
* **Nivel de Importancia:** Medio (Efecto visual premium).
* **Componente Padre:** `BrandVelocityCarousel`
* **Componentes Hijos:** Ninguno.
* **Props:**
  * `texts: React.ReactNode[]` (Elementos a desplazar en la marquesina).
  * `velocity?: number` (Velocidad base de desplazamiento).
  * `damping?: number` (Amortiguación física del movimiento).
  * `stiffness?: number` (Rigidez física del movimiento).
  * `numCopies?: number` (Número de copias del elemento para asegurar el bucle infinito).
  * `velocityMapping?: { input: number[], output: number[] }` (Mapeo de velocidad de scroll a velocidad de marquesina).
  * `className?: string`
  * `parallaxClassName?: string`
  * `scrollerClassName?: string`
* **Estado Interno:** Lógica matemática de desplazamiento continuo basada en fotogramas de animación (`useAnimationFrame`).
* **Dependencias:** `motion/react`, `src/components/ScrollVelocity.css`.
* **Reutilizable:** Sí.
* **Dónde se utiliza:** `src/components/BrandVelocityCarousel.tsx`
* **Quién puede modificarlo:** Desarrollador Frontend (Lógica matemática de físicas).
* **Impacto de modificación:** Alto (Puede causar parpadeos visuales o caídas de rendimiento si se altera la lógica de animación).
* **Complejidad:** Alta.