# 15. Architecture Diagram - Carpenter Company

Este diagrama ASCII detalla el flujo de datos, la jerarquía de componentes y la arquitectura de la aplicación.

```text
+-----------------------------------------------------------------------------------+
|                                     BROWSER                                       |
+-----------------------------------------------------------------------------------+
                                         │
                                         ▼ (Carga index.html)
+-----------------------------------------------------------------------------------+
|                                    main.tsx                                       |
|  - Inicializa Google Analytics 4 (initGA())                                       |
|  - Renderiza el componente App dentro de React.StrictMode                         |
+-----------------------------------------------------------------------------------+
                                         │
                                         ▼
+-----------------------------------------------------------------------------------+
|                                     App.tsx                                       |
|  - Gestiona el estado global de carga (loading)                                   |
|  - Gestiona el estado de mensajes pre-llenados de la calculadora                  |
|  - Renderiza la barra de progreso de lectura de la página                         |
+-----------------------------------------------------------------------------------+
       │                     │                                       │
       ├─► [Preloader]       ├─► [FloatingWhatsAppButton]            ├─► [Header]
       │                     │                                       │     │
       │                     │                                       │     ▼
       │                     │                                       │   [Logo]
       ▼                     ▼                                       ▼
+-----------------------------------------------------------------------------------+
|                                   MAIN CONTENT                                    |
+-----------------------------------------------------------------------------------+
|                                                                                   |
|  ├── [HeroSection] (Estadísticas, propuesta de valor y CTAs principales)          |
|  │                                                                                |
|  ├── [TrustBar] (Credenciales de confianza rápidas)                               |
|  │                                                                                |
|  ├── [BeforeAfterSlider] (Slider interactivo de comparación antes/después)        |
|  │                                                                                |
|  ├── [ServicesSection] (Grid de especialidades de carpintería)                    |
|  │                                                                                |
|  ├── [Showcase3DSection] (Promoción de renders fotorrealistas en 3D)              |
|  │                                                                                |
|  ├── [Timeline] (Línea de tiempo vertical de las 8 fases de trabajo)              |
|  │                                                                                |
|  ├── [Gallery] (Portafolio filtrable con visualizador Lightbox)                   |
|  │                                                                                |
|  ├── [MaterialComparer] (Panel comparativo interactivo de materiales)             |
|  │                                                                                |
|  ├── [BrandVelocityCarousel] (Marquesina infinita de marcas aliadas)              |
|  │   └── [ScrollVelocity] (Físicas de movimiento reactivas al scroll)             |
|  │                                                                                |
|  ├── [BenefitsSection] (Grid de ventajas comerciales de la empresa)               |
|  │                                                                                |
|  ├── [StatisticsSection] (Banner de cifras de impacto)                            |
|  │                                                                                |
|  ├── [CalculatorComponent] (Simulador de presupuestos y tiempos)                  |
|  │   └── (Pasa datos de cotización a App.tsx -> ContactForm)                      |
|  │                                                                                |
|  ├── [Team] (Perfiles de los especialistas internos de la empresa)                |
|  │                                                                                |
|  ├── [TestimonialsSection] (Grid de opiniones de clientes reales)                 |
|  │                                                                                |
|  ├── [FAQ] (Acordeón interactivo de preguntas frecuentes)                         |
|  │                                                                                |
|  ├── [FooterCTASection] (Llamado a la acción final de conversión)                 |
|  │                                                                                |
|  ├── [ContactForm] (Formulario de captura de leads con validación)                |
|  │                                                                                |
|  └── [CoverageMap] (Mapa SVG interactivo con geolocalizador GPS de fletes)        |
|                                                                                   |
+-----------------------------------------------------------------------------------+
                                         │
                                         ▼
+-----------------------------------------------------------------------------------+
|                                     Footer                                        |
|  - Enlaces de navegación secundaria, horarios de operación y redes sociales       |
|  - Renderiza el componente Logo (variante clara)                                  |
+-----------------------------------------------------------------------------------+
                                         │
                                         ▼
+-----------------------------------------------------------------------------------+
|                                  DATA & UTILS                                     |
|  - data.ts (Textos estáticos, testimonios, preguntas y coeficientes de cálculo)   |
|  - types.ts (Definiciones de interfaces de TypeScript)                            |
|  - lib/analytics.ts (Inicializador y helpers de Google Analytics 4)               |
+-----------------------------------------------------------------------------------+