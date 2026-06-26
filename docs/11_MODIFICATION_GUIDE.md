# 11. Modification Guide - Carpenter Company

Este documento sirve como guía de seguridad para realizar modificaciones en los componentes del proyecto sin romper la consistencia visual o la lógica de la aplicación.

---

## 1. Componentes de Alta Sensibilidad (Modificar con Extremo Cuidado)

### `CoverageMap.tsx`
* **Qué se puede modificar:** Textos de las zonas, sectores atendidos, colores de los estados de geolocalización.
* **Qué NO se debe tocar sin conocimientos avanzados:** Las coordenadas de los trazados de los caminos SVG, la fórmula matemática de Haversine para el cálculo de distancias, la lógica de geolocalización del navegador.
* **Componentes que romperías si lo eliminas:** Ninguno (Sección independiente), pero dejarías la landing sin mapa de cobertura.

### `Calculator.tsx`
* **Qué se puede modificar:** Textos de las opciones, iconos de los pasos, colores de los botones de opción.
* **Qué NO se debe tocar sin conocimientos avanzados:** La lógica de cálculo de precios dentro del hook `useMemo`, los nombres de las claves del estado `selections` (deben coincidir exactamente con los coeficientes de `data.ts`).
* **Componentes que romperías si lo eliminas:** Afectaría la prop `prefilledMessage` de `ContactForm` si no se limpia correctamente en `App.tsx`.

### `ScrollVelocity.tsx`
* **Qué se puede modificar:** El número de copias (`numCopies`), la amortiguación (`damping`) y rigidez (`stiffness`) de las físicas de resorte.
* **Qué NO se debe tocar sin conocimientos avanzados:** La lógica de actualización de fotogramas dentro de `useAnimationFrame`, la función de envoltura matemática `wrap`.
* **Componentes que romperías si lo eliminas:** `BrandVelocityCarousel.tsx`.

---

## 2. Componentes de Sensibilidad Media (Modificaciones Seguras con Guía)

### `ContactForm.tsx`
* **Qué se puede modificar:** Textos de los placeholders, etiquetas de los campos, mensajes de error de validación, diseño de la pantalla de éxito.
* **Qué es delicado:** El efecto `useEffect` que sincroniza el mensaje pre-llenado de la calculadora, la lógica de validación de expresiones regulares para el correo electrónico.
* **Componentes que dependen de él:** `Calculator.tsx` (a través de la prop de mensaje pre-llenado).

### `Gallery.tsx`
* **Qué se puede modificar:** El diseño de las tarjetas del grid, los nombres de los filtros superiores, los textos del modal Lightbox.
* **Qué es delicado:** La lógica de índices del Lightbox (`lightboxIndex`) para la navegación anterior/siguiente, las animaciones de reordenamiento de Framer Motion.

---

## 3. Componentes de Baja Sensibilidad (Modificaciones 100% Seguras)

### `TrustBar.tsx`
* **Qué se puede modificar:** Iconos de Lucide, títulos, subtítulos, espaciados y colores de fondo.
* **Riesgo de rotura:** Nulo.

### `FAQ.tsx`
* **Qué se puede modificar:** Estilos del acordeón, iconos de flecha, colores de fondo.
* **Riesgo de rotura:** Muy bajo (La lógica de apertura se basa en un simple estado de ID).

### `Logo.tsx`
* **Qué se puede modificar:** Colores de las variantes, espaciado de letras (`tracking`), número de teléfono visible.
* **Riesgo de rotura:** Bajo (Utilizado de forma consistente en Header y Footer).