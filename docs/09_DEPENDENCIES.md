# 09. Dependencies - Carpenter Company

Este documento detalla las librerías externas utilizadas en el proyecto, su propósito, ubicación y el impacto de su modificación o eliminación.

---

## 1. React (v19.0.1) & React DOM
* **Qué Hace:** Biblioteca base para la construcción de la interfaz de usuario basada en componentes.
* **Dónde se Usa:** En todos los archivos `.tsx` del proyecto.
* **Componentes que Dependen de Ella:** Todos.
* **¿Puede Eliminarse?:** No (Es el núcleo del proyecto).
* **Impacto de Eliminación:** Crítico (La aplicación deja de funcionar por completo).

---

## 2. Vite (v6.2.3)
* **Qué Hace:** Entorno de desarrollo rápido y empaquetador de producción.
* **Dónde se Usa:** Configuración del proyecto (`vite.config.ts`, `package.json`).
* **Componentes que Dependen de Ella:** Ninguno directamente en código, pero es indispensable para compilar y servir la aplicación.
* **¿Puede Eliminarse?:** No.
* **Impacto de Eliminación:** Crítico (No se puede compilar ni ejecutar el proyecto).

---

## 3. Tailwind CSS (v4.1.14)
* **Qué Hace:** Framework de diseño de utilidad para aplicar estilos CSS directamente en las clases de HTML/JSX.
* **Dónde se Usa:** En todos los componentes visuales del proyecto mediante clases de utilidad.
* **Componentes que Dependen de Ella:** Todos.
* **¿Puede Eliminarse?:** No.
* **Impacto de Eliminación:** Crítico (La aplicación pierde por completo su diseño, estilos, responsive y consistencia visual).

---

## 4. Motion (by Framer) (v12.23.24)
* **Qué Hace:** Motor de animaciones físicas de alto rendimiento para React.
* **Dónde se Usa:** En transiciones de entrada, efectos de scroll, marquesinas de velocidad, acordeones de preguntas y modales.
* **Componentes que Dependen de Ella:** `Preloader`, `Header`, `HeroSection`, `BeforeAfterSlider`, `ServicesSection`, `Timeline`, `Gallery`, `MaterialComparer`, `BrandVelocityCarousel`, `ScrollVelocity`, `FAQ`, `ContactForm`, `CoverageMap`.
* **¿Puede Eliminarse?:** Sí, pero requiere reescribir todas las animaciones utilizando CSS estándar o transiciones de Tailwind.
* **Impacto de Eliminación:** Alto (Se pierde la fluidez visual premium y las micro-interacciones de alta gama características de la marca).

---

## 5. Lucide React (v0.546.0)
* **Qué Hace:** Set de iconos vectoriales minimalistas y consistentes.
* **Dónde se Usa:** En botones, barras de navegación, viñetas de listas, indicadores de tarjetas y formularios.
* **Componentes que Dependen de Ella:** `Header`, `HeroSection`, `TrustBar`, `BeforeAfterSlider`, `Showcase3DSection`, `Timeline`, `Gallery`, `MaterialComparer`, `BrandVelocityCarousel`, `BenefitsSection`, `CalculatorComponent`, `Team`, `FAQ`, `FooterCTASection`, `ContactForm`, `CoverageMap`, `Footer`.
* **¿Puede Eliminarse?:** Sí, pero requiere reemplazar cada icono por SVGs manuales o por otra librería de iconos.
* **Impacto de Eliminación:** Alto (Se rompe el renderizado de casi todos los componentes visuales debido a importaciones inexistentes).

---

## 6. Express (v4.21.2) & Dotenv (v17.2.3)
* **Qué Hace:** Servidor web mínimo y gestor de variables de entorno para entornos de producción o despliegues específicos.
* **Dónde se Usa:** Configuración de despliegue y scripts de servidor.
* **Componentes que Dependen de Ella:** Ninguno en el frontend de React.
* **¿Puede Eliminarse?:** Sí, si la aplicación se despliega como un sitio estático puro (ej. en Vercel, Netlify o GitHub Pages).
* **Impacto de Eliminación:** Bajo (No afecta el funcionamiento de la landing page en el navegador).