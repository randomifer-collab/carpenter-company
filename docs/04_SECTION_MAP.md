# 04. Section Map - Carpenter Company

Este documento detalla el propósito, comportamiento y especificaciones técnicas de cada sección de la landing page.

---

## 1. PrimaryNavbar (Header)
* **Propósito:** Proveer navegación global fluida, acceso telefónico rápido y un botón destacado para solicitar cotizaciones.
* **Componentes Internos:** `Logo`
* **Dependencias:** `lucide-react`, `motion/react`.
* **Comportamiento:**
  * **Scroll Reactivo:** Al bajar más de 20px, la barra se vuelve translúcida con desenfoque de fondo (`backdrop-blur-md`) y reduce su altura para maximizar el espacio de lectura.
  * **Indicador Activo:** Una línea azul se desplaza suavemente debajo del botón de navegación correspondiente a la sección visible en pantalla.
  * **Menú Móvil:** Un cajón colapsable que se despliega desde arriba con animaciones de entrada escalonadas para cada enlace.
* **CTA:** Botón "Solicitar Cotización" que desplaza al usuario suavemente hasta el formulario de contacto.
* **Animaciones:** Transición de opacidad y desplazamiento vertical en la entrada inicial. Desplazamiento de resorte (`spring`) en la línea indicadora activa.
* **Responsive:** En desktop muestra el menú completo y datos de contacto. En mobile colapsa en un botón de hamburguesa y un acceso directo de llamada telefónica.

---

## 2. HeroSection
* **Propósito:** Capturar la atención del usuario de forma inmediata con una propuesta de valor clara y un diseño visual imponente.
* **Componentes Internos:** Ninguno.
* **Dependencias:** `lucide-react`, `motion/react`, `src/lib/analytics.ts`.
* **Comportamiento:** Imagen de fondo fija con un degradado oscuro hacia la izquierda para garantizar la legibilidad perfecta de los textos blancos.
* **CTA:** 
  * "Solicitar Cotización" (Desplaza al formulario de contacto).
  * "Ver Proyectos" (Desplaza a la galería de proyectos).
* **Animaciones:** Entrada secuencial con retraso (`delay`) de los elementos: primero el badge flotante, luego el título principal con desplazamiento hacia arriba, seguido del párrafo descriptivo, los botones y finalmente las estadísticas.
* **Responsive:** Adaptación de textos de tamaño gigante (`text-7xl` en desktop) a tamaños legibles en mobile (`text-4xl`). El grid de estadísticas pasa de 4 columnas en desktop a 2 columnas en mobile.

---

## 3. TrustBar
* **Propósito:** Validar la credibilidad de la empresa inmediatamente después del primer impacto visual.
* **Componentes Internos:** Ninguno.
* **Dependencias:** `lucide-react`.
* **Comportamiento:** Fila estática de lectura rápida con iconos minimalistas y textos descriptivos cortos.
* **CTA:** Ninguno.
* **Animaciones:** Ninguna (Carga estática instantánea para evitar distracciones).
* **Responsive:** Grid de 5 columnas en desktop, 3 columnas en tablet y 2 columnas en mobile (con el último elemento expandido a ancho completo).

---

## 4. BeforeAfterSection
* **Propósito:** Demostrar de forma interactiva y lúdica la calidad de las remodelaciones de la empresa.
* **Componentes Internos:** `BeforeAfterSlider`
* **Dependencias:** `lucide-react`, `motion/react`.
* **Comportamiento:** El usuario puede arrastrar un divisor vertical para revelar la cocina antigua (izquierda) o la cocina moderna diseñada por la empresa (derecha).
* **CTA:** Ninguno (Sección puramente interactiva y demostrativa).
* **Animaciones:** Efecto de pulso en el icono del divisor central para invitar al arrastre.
* **Responsive:** Mantiene una proporción de aspecto controlada (`aspect-[16/9]` en desktop, `aspect-[16/10]` en mobile) para evitar que las imágenes se deformen o recorten de forma inadecuada.

---

## 5. ServicesSection
* **Propósito:** Detallar las especialidades de diseño y fabricación de la empresa.
* **Componentes Internos:** Tarjetas de servicio individuales.
* **Dependencias:** `lucide-react`, `motion/react`, `src/data.ts`.
* **Comportamiento:** Grid de tarjetas. Cada tarjeta muestra una foto del servicio, número de índice, título, descripción y una lista de características clave.
* **CTA:** Enlace "Cotizar Ahora" en cada tarjeta que pre-llena el formulario de contacto con el nombre del servicio seleccionado y desplaza al usuario hasta él.
* **Animaciones:** Entrada suave con desplazamiento hacia arriba al entrar en el campo de visión (`whileInView`) con retrasos escalonados. Zoom ligero en la imagen al hacer hover sobre la tarjeta.
* **Responsive:** Grid de 4 columnas en desktop, 2 columnas en tablet y 1 columna en mobile.

---

## 6. Showcase3DSection
* **Propósito:** Destacar la capacidad tecnológica de la empresa para diseñar renders fotorrealistas en 3D.
* **Componentes Internos:** Ninguno.
* **Dependencias:** `lucide-react`, `src/lib/analytics.ts`.
* **Comportamiento:** Diseño de dos columnas: textos explicativos con viñetas de verificación a la izquierda, e imagen de renderizado de alta definición a la derecha con un badge flotante de simulación.
* **CTA:** Botón "Solicitar Render Gratuito" que desplaza al formulario de contacto.
* **Animaciones:** Ninguna (Sección estática de alta legibilidad).
* **Responsive:** Dos columnas en desktop, colapsa a una sola columna en mobile (imagen debajo del texto).

---

## 7. ProcessTimeline
* **Propósito:** Explicar de forma clara y transparente los pasos lógicos desde el primer contacto hasta la entrega final.
* **Componentes Internos:** `Timeline`
* **Dependencias:** `lucide-react`, `motion/react`, `src/data.ts`.
* **Comportamiento:** Tarjetas de pasos alineadas a lo largo de una línea vertical central. Cada tarjeta muestra el número de paso, duración estimada, título, descripción y lista de tareas técnicas.
* **CTA:** Ninguno.
* **Animaciones:** Entrada con desplazamiento hacia arriba al entrar en el campo de visión.
* **Responsive:** En desktop, las tarjetas se alternan a izquierda y derecha de la línea central. En mobile, la línea se desplaza hacia la izquierda y todas las tarjetas se alinean a la derecha para una lectura vertical cómoda.

---

## 8. GallerySection
* **Propósito:** Mostrar el portafolio de proyectos reales finalizados de forma interactiva.
* **Componentes Internos:** `Gallery`
* **Dependencias:** `lucide-react`, `motion/react`, `src/data.ts`.
* **Comportamiento:**
  * **Filtros:** Botones superiores para filtrar proyectos por categoría (Cocinas, Closets, Luxury, etc.) con reordenamiento animado del grid.
  * **Lightbox:** Al hacer clic en un proyecto, se abre un visualizador de pantalla completa con navegación lateral, detalles técnicos del proyecto y un botón directo para cotizar ese estilo por WhatsApp.
* **CTA:** Botón "Cotizar este Estilo" dentro del Lightbox que abre WhatsApp con un mensaje pre-redactado sobre el proyecto específico.
* **Animaciones:** Reordenamiento de grid fluido mediante `layout` de Framer Motion. Entrada y salida del Lightbox con escala y opacidad.
* **Responsive:** Grid responsivo que soporta tarjetas de tamaño doble (`large`) de forma armoniosa. En mobile colapsa a una sola columna.

---

## 9. MaterialComparison
* **Propósito:** Educar al cliente sobre las propiedades técnicas de los materiales y facilitar la toma de decisiones.
* **Componentes Internos:** `MaterialComparer`
* **Dependencias:** `lucide-react`, `motion/react`, `src/lib/analytics.ts`.
* **Comportamiento:** El usuario puede hacer clic en las tarjetas de materiales para agregarlas o quitarlas del panel comparativo inferior (máximo 3 materiales simultáneos). El panel muestra barras de progreso comparativas en tiempo real.
* **CTA:** Botón "Solicitar recomendación de material" que desplaza al formulario de contacto.
* **Animaciones:** Atenuación suave de las tarjetas no seleccionadas al hacer hover sobre una de ellas. Entrada y salida animada de los materiales en el panel comparativo.
* **Responsive:** Grid de 3 columnas en desktop, 2 columnas en tablet y 1 columna en mobile. El panel comparativo adapta sus columnas de la misma forma.

---

## 10. BrandCarousel
* **Propósito:** Respaldar la calidad de los proyectos mediante la exhibición de marcas de herrajes y materiales de prestigio internacional.
* **Componentes Internos:** `BrandVelocityCarousel`, `ScrollVelocity`
* **Dependencias:** `lucide-react`, `motion/react`, `src/lib/analytics.ts`.
* **Comportamiento:** Marquesina infinita de logotipos que se desplaza de forma continua. La velocidad de desplazamiento reacciona dinámicamente al scroll vertical del usuario.
* **CTA:** Botón "Conoce nuestros materiales" que desplaza a la sección de materiales.
* **Animaciones:** Desplazamiento continuo de alta eficiencia mediante fotogramas de animación. Aceleración suave basada en físicas de resorte.
* **Responsive:** Máscaras de degradado lateral para un desvanecimiento suave de los logotipos en los bordes de la pantalla en cualquier resolución.

---

## 11. BenefitsSection
* **Propósito:** Argumentar comercialmente por qué elegir a la empresa frente a carpinterías tradicionales.
* **Componentes Internos:** Tarjetas de beneficios.
* **Dependencias:** `lucide-react`, `motion/react`, `src/data.ts`.
* **Comportamiento:** Grid estático de tarjetas con iconos y descripciones detalladas.
* **CTA:** Ninguno.
* **Animaciones:** Entrada suave al entrar en el campo de visión con retrasos escalonados.
* **Responsive:** Grid de 3 columnas en desktop, 2 columnas en tablet y 1 columna en mobile.

---

## 12. StatisticsSection
* **Propósito:** Mostrar la escala y el éxito de la empresa mediante números clave.
* **Componentes Internos:** Columnas de estadísticas.
* **Dependencias:** `src/data.ts`.
* **Comportamiento:** Fila estática de lectura rápida sobre fondo oscuro.
* **CTA:** Ninguno.
* **Animaciones:** Ninguna.
* **Responsive:** 4 columnas en desktop, colapsa a 2 columnas en mobile.

---

## 13. KitchenCalculator
* **Propósito:** Capturar leads altamente calificados mediante una herramienta interactiva de estimación de presupuestos.
* **Componentes Internos:** `CalculatorComponent`
* **Dependencias:** `lucide-react`, `motion/react`, `src/data.ts`, `src/lib/analytics.ts`.
* **Comportamiento:** Formulario interactivo donde el usuario selecciona opciones de diseño. El panel derecho calcula dinámicamente el precio estimado, tiempo de fabricación y nivel de lujo del proyecto.
* **CTA:** Botón "Solicitar Cotización Cerrada" que pasa todos los detalles seleccionados al formulario de contacto y desplaza al usuario hasta él.
* **Animaciones:** Efecto de escala suave en los botones de opción al hacer clic.
* **Responsive:** En desktop se muestra en dos columnas (opciones a la izquierda, resumen y precio a la derecha). En mobile colapsa a una sola columna (resumen y precio debajo de las opciones).

---

## 14. TestimonialsSection
* **Propósito:** Generar confianza mediante la opinión de clientes reales, arquitectos e interioristas.
* **Componentes Internos:** Tarjetas de testimonios.
* **Dependencias:** `src/data.ts`.
* **Comportamiento:** Grid estático de tarjetas con valoraciones de estrellas, comentarios, fotos de perfil y cargos de los clientes.
* **CTA:** Ninguno.
* **Animaciones:** Ninguna.
* **Responsive:** 3 columnas en desktop, colapsa a una sola columna en mobile.

---

## 15. FAQSection
* **Propósito:** Resolver dudas técnicas y comerciales recurrentes para acelerar la decisión de compra.
* **Componentes Internos:** `FAQ`
* **Dependencias:** `lucide-react`, `motion/react`, `src/data.ts`.
* **Comportamiento:** Lista de preguntas y respuestas tipo acordeón. Solo una pregunta puede estar abierta a la vez.
* **CTA:** Ninguno.
* **Animaciones:** Apertura y cierre suave de las respuestas mediante transición de altura y opacidad controlada por Framer Motion.
* **Responsive:** Ancho máximo controlado (`max-w-3xl`) para garantizar una lectura cómoda en cualquier pantalla.

---

## 16. ContactSection
* **Propósito:** Capturar los datos finales de los clientes potenciales interesados en cotizar.
* **Componentes Internos:** `ContactForm`
* **Dependencias:** `lucide-react`, `motion/react`, `src/data.ts`, `src/lib/analytics.ts`.
* **Comportamiento:** Formulario de contacto con validación de campos. Al enviar con éxito, oculta el formulario y muestra una pantalla de confirmación con un número de folio único.
* **CTA:** Botón "Enviar Solicitud" para procesar el formulario.
* **Animaciones:** Transición de desvanecimiento entre el formulario y la pantalla de éxito. Efecto de rebote en el icono de éxito.
* **Responsive:** Dos columnas en desktop (datos de contacto a la izquierda, formulario a la derecha). Una sola columna en mobile.

---

## 17. CoverageMap
* **Propósito:** Informar sobre las zonas de instalación y calcular rutas logísticas interactivas.
* **Componentes Internos:** `CoverageMap`
* **Dependencias:** `lucide-react`, `motion/react`, `src/lib/analytics.ts`.
* **Comportamiento:** Mapa SVG interactivo de la República Dominicana. Al hacer clic en "Trazar Ruta Desde Mi Ubicación", solicita permisos de GPS, calcula la distancia por carretera hasta el taller en Baní y traza una línea de ruta animada con indicaciones paso a paso.
* **CTA:** Botón "Trazar Ruta Desde Mi Ubicación".
* **Animaciones:** Efecto de flujo continuo en la línea de ruta SVG mediante animación de desfase de trazo (`stroke-dashoffset`). Pulsación en los pines de ubicación.
* **Responsive:** El mapa SVG se escala de forma fluida manteniendo su relación de aspecto. En mobile, los detalles de la zona seleccionada se muestran debajo del mapa.