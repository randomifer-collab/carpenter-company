# 01. Project Overview - Carpenter Company

## 1. Objetivo del Proyecto
**Carpenter Company** es una landing page residencial premium de alta gama diseñada para capturar leads calificados interesados en el diseño, fabricación e instalación de cocinas modulares, armarios, vestidores (walk-in closets) y remodelaciones residenciales de lujo en la República Dominicana. El sitio web combina una estética visual sofisticada con herramientas interactivas de alta conversión (calculadora de presupuestos, comparador de materiales, mapa de cobertura con geolocalización y slider antes/después).

## 2. Tecnologías Utilizadas
* **React 19 & TypeScript:** Base del framework para una interfaz reactiva, modular y tipada de forma estricta.
* **Vite:** Entorno de desarrollo rápido y empaquetador de producción optimizado.
* **Tailwind CSS v4:** Framework de diseño de utilidad para un control preciso de la consistencia visual y responsive.
* **Motion (by Framer):** Motor de animaciones físicas de alto rendimiento para transiciones fluidas y micro-interacciones premium.
* **Lucide React:** Set de iconos vectoriales consistentes y minimalistas.
* **Google Analytics 4 (GA4):** Sistema de analíticas integrado para medir conversiones y clics en CTAs.

## 3. Arquitectura General
El proyecto sigue una arquitectura de **Single Page Application (SPA)** modularizada. El punto de entrada principal es `src/App.tsx`, el cual coordina el estado global de carga (Preloader), el progreso de lectura de la página y monta de forma secuencial las secciones interactivas y componentes de diseño ubicados en `src/components/`.

## 4. Filosofía del Proyecto
* **Consistencia Visual:** Cada píxel debe reflejar lujo, orden y precisión arquitectónica.
* **Interactividad de Alto Impacto:** Herramientas que aportan valor real al usuario (estimaciones de costos, comparativas técnicas) para incentivar la conversión.
* **Rendimiento Excepcional:** Carga rápida, animaciones fluidas a 60fps y optimización de recursos multimedia.
* **Mantenibilidad:** Código limpio, modular, tipado y libre de dependencias innecesarias.

## 5. Convenciones de Desarrollo
* **Nombres de Componentes:** PascalCase (ej. `HeroSection`, `MaterialComparer`).
* **Nombres de Archivos:** Deben coincidir exactamente con el nombre del componente.
* **Responsabilidad Única:** Cada componente debe resolver una sola tarea visual o lógica.
* **Estilos:** Uso exclusivo de clases de utilidad de Tailwind CSS v4. No se permiten archivos CSS externos adicionales excepto para animaciones complejas específicas (ej. `ScrollVelocity.css`).

## 6. Principios de Diseño Utilizados
* **Espaciado Generoso:** Uso de márgenes amplios para dar "aire" y elegancia a la lectura.
* **Contraste de Color Controlado:** Paleta sobria basada en azul marino profundo, azul carpenter, blanco y gris claro.
* **Tipografía Jerárquica:** Uso de Montserrat con variaciones de peso (Light, Medium, Bold, Extrabold) para guiar la vista.
* **Micro-interacciones Físicas:** Transiciones suaves con amortiguación (damping) y rigidez (stiffness) calibradas para simular movimientos mecánicos de alta gama.

## 7. Sistema de Componentes
El sistema está dividido en:
1. **Layouts:** Componentes globales de estructura (`Header`, `Footer`, `Preloader`, `FloatingWhatsAppButton`).
2. **Secciones:** Bloques de contenido temático (`HeroSection`, `TrustBar`, `Showcase3DSection`, `BenefitsSection`, `StatisticsSection`, `FooterCTASection`).
3. **Herramientas Interactivas:** Componentes con lógica de estado compleja (`BeforeAfterSlider`, `CalculatorComponent`, `Gallery`, `Timeline`, `FAQ`, `ContactForm`, `Team`, `CoverageMap`, `MaterialComparer`, `BrandVelocityCarousel`).

## 8. Estado Actual del Proyecto
El proyecto se encuentra 100% funcional, optimizado y modularizado. Se han extraído todas las secciones monolíticas de `App.tsx` hacia componentes independientes en `src/components/`, facilitando la edición aislada de cada sección sin riesgo de regresiones lógicas o de diseño.

## 9. Próximos Pasos Recomendados
* **Optimización de Imágenes:** Implementar formatos modernos de imagen (WebP/AVIF) para las texturas y fotos del portafolio.
* **Pruebas A/B:** Experimentar con diferentes textos en los CTAs principales para optimizar la tasa de conversión.
* **Integración de API:** Conectar el formulario de contacto directamente con un CRM o sistema de correo automatizado.