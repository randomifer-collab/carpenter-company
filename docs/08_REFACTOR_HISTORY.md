# 08. Refactor History - Carpenter Company

Este documento detalla el historial de refactorización arquitectónica realizado para convertir la aplicación monolítica original en un sistema modular de alta gama.

## 1. Estado Inicial (Monolito)
Originalmente, la aplicación concentraba casi la totalidad de su código JSX, lógica de estado y animaciones dentro de un único archivo gigante: `src/App.tsx`. Esto generaba múltiples problemas:
* **Dificultad de Mantenimiento:** Buscar y editar una sección específica requería navegar por miles de líneas de código.
* **Riesgo de Regresiones:** Modificar la lógica de una sección (ej. la calculadora) podía romper accidentalmente el renderizado de otra sección debido al acoplamiento de variables.
* **Bajo Rendimiento de Compilación:** Vite debía procesar el archivo completo ante cualquier cambio menor.

## 2. Acciones de Refactorización Realizadas

### Extracción de Layouts Globales
* **Preloader:** Se aisló en `src/components/Preloader.tsx` junto con su lógica de desvanecimiento y animación de barra de progreso.
* **FloatingWhatsAppButton:** Se extrajo a `src/components/FloatingWhatsAppButton.tsx` para mantener el botón flotante de conversión aislado de la estructura de la página.
* **Header & Footer:** Se modularizaron de forma independiente, extrayendo también el componente común `Logo.tsx` para evitar duplicación de código de marca.

### Extracción de Secciones de Contenido
Se crearon componentes independientes para cada sección temática de la landing page:
* `HeroSection.tsx` (Sección de bienvenida y estadísticas iniciales).
* `TrustBar.tsx` (Barra de credenciales de confianza).
* `Showcase3DSection.tsx` (Sección promocional de renders 3D).
* `BenefitsSection.tsx` (Grid de beneficios de la empresa).
* `StatisticsSection.tsx` (Banner de cifras de impacto).
* `FooterCTASection.tsx` (Llamado a la acción final).

### Preservación de Herramientas Interactivas Complejas
Se mantuvieron intactos los componentes interactivos avanzados que ya estaban modularizados, asegurando que sus importaciones y exportaciones lógicas funcionen perfectamente con la nueva estructura de `App.tsx`:
* `BeforeAfterSlider.tsx`
* `Calculator.tsx`
* `ContactForm.tsx`
* `CoverageMap.tsx`
* `FAQ.tsx`
* `Gallery.tsx`
* `MaterialComparer.tsx`
* `Team.tsx`
* `Timeline.tsx`
* `BrandVelocityCarousel.tsx`

## 3. Arquitectura Elegida
Se optó por una arquitectura de **Componentes de Presentación y Contenedores**:
* **Contenedor (`src/App.tsx`):** Coordina el estado global (carga, mensajes pre-llenados de la calculadora) y monta secuencialmente las secciones.
* **Presentación (`src/components/`):** Componentes autocontenidos que reciben datos y funciones por props, garantizando que cada uno sea fácil de probar, modificar y reutilizar.

## 4. Mejoras Futuras Recomendadas
* **Lazy Loading de Componentes:** Implementar `React.lazy` para cargar componentes pesados (como el mapa de cobertura `CoverageMap` o el comparador de materiales `MaterialComparer`) solo cuando el usuario haga scroll cerca de ellos, reduciendo el tamaño del bundle inicial.
* **Estructura de Carpetas por Dominio:** Si el proyecto crece con más páginas, se recomienda agrupar los componentes en subcarpetas dentro de `src/components/` (ej. `/ui/`, `/sections/`, `/layout/`).