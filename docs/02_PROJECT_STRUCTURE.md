# 02. Project Structure - Carpenter Company

## 1. Árbol Completo del Proyecto

```text
carpenter-company/
├── .env.example
├── .gitignore
├── index.html
├── metadata.json
├── package.json
├── tsconfig.json
├── vite.config.ts
├── README.md
├── AI_RULES.md
├── PROJECT_MAP.md
├── docs/
│   ├── 01_PROJECT_OVERVIEW.md
│   ├── 02_PROJECT_STRUCTURE.md
│   ├── 03_COMPONENT_MAP.md
│   ├── 04_SECTION_MAP.md
│   ├── 05_UI_SYSTEM.md
│   ├── 06_COMPONENT_RELATIONSHIPS.md
│   ├── 07_COMMUNICATION_GUIDE.md
│   ├── 08_REFACTOR_HISTORY.md
│   ├── 09_DEPENDENCIES.md
│   ├── 10_GLOSSARY.md
│   ├── 11_MODIFICATION_GUIDE.md
│   ├── 12_QUICK_REFERENCE.md
│   ├── 13_FUTURE_SCALABILITY.md
│   ├── 14_DEVELOPER_GUIDE.md
│   └── 15_ARCHITECTURE_DIAGRAM.md
├── public/
│   └── logos/
│       ├── blum.svg
│       ├── bonuit.svg
│       ├── egger.svg
│       ├── fgv-feel.svg
│       ├── formica.svg
│       └── strafes.svg
└── src/
    ├── App.tsx
    ├── data.ts
    ├── index.css
    ├── main.tsx
    ├── types.ts
    ├── assets/
    │   └── images/
    │       ├── kitchen_before_1782429977272.jpg
    │       ├── kitchen_hero_1782429963344.jpg
    │       ├── team_member_alejandro_1782431256101.jpg
    │       ├── team_member_hector_1782431281447.jpg
    │       ├── team_member_mariana_1782431269210.jpg
    │       └── walk_in_closet_1782429991402.jpg
    ├── components/
    │   ├── BeforeAfterSlider.tsx
    │   ├── BrandVelocityCarousel.tsx
    │   ├── Calculator.tsx
    │   ├── ContactForm.tsx
    │   ├── CoverageMap.tsx
    │   ├── FAQ.tsx
    │   ├── Footer.tsx
    │   ├── Gallery.tsx
    │   ├── Header.tsx
    │   ├── Logo.tsx
    │   ├── MaterialComparer.tsx
    │   ├── Preloader.tsx
    │   ├── FloatingWhatsAppButton.tsx
    │   ├── HeroSection.tsx
    │   ├── TrustBar.tsx
    │   ├── Showcase3DSection.tsx
    │   ├── BenefitsSection.tsx
    │   ├── StatisticsSection.tsx
    │   ├── FooterCTASection.tsx
    │   ├── ScrollVelocity.tsx
    │   ├── ScrollVelocity.css
    │   ├── Team.tsx
    │   └── Timeline.tsx
    └── lib/
        └── analytics.ts
```

## 2. Explicación de Carpetas y Archivos Clave

### `/docs`
Contiene el manual oficial de desarrollo, mapas de componentes, guías de comunicación, diagramas de arquitectura y especificaciones del sistema de diseño.

### `/public`
Almacena recursos estáticos que se sirven directamente sin procesar por Vite, como los logotipos vectoriales de las marcas aliadas (`/logos/`).

### `/src`
Directorio raíz del código fuente de la aplicación.

### `/src/assets`
Contiene recursos multimedia locales procesados por el empaquetador, como imágenes de alta resolución de proyectos reales y retratos del equipo.

### `/src/components`
Almacena todos los componentes de React. Se divide lógicamente en:
* **Layouts:** `Header.tsx`, `Footer.tsx`, `Preloader.tsx`, `FloatingWhatsAppButton.tsx`.
* **Secciones:** `HeroSection.tsx`, `TrustBar.tsx`, `Showcase3DSection.tsx`, `BenefitsSection.tsx`, `StatisticsSection.tsx`, `FooterCTASection.tsx`.
* **Herramientas Interactivas:** `BeforeAfterSlider.tsx`, `Calculator.tsx`, `ContactForm.tsx`, `CoverageMap.tsx`, `FAQ.tsx`, `Gallery.tsx`, `MaterialComparer.tsx`, `Team.tsx`, `Timeline.tsx`.
* **Utilidades Visuales:** `Logo.tsx`, `ScrollVelocity.tsx`.

### `/src/lib`
Contiene configuraciones de librerías de terceros y utilidades globales, como el inicializador y los rastreadores de eventos de Google Analytics 4 (`analytics.ts`).

### `/src/data.ts`
Base de datos estática del proyecto. Contiene textos, coeficientes de cálculo, testimonios, preguntas frecuentes y especificaciones de materiales para evitar hardcodear información dentro de los componentes visuales.

### `/src/types.ts`
Definiciones de interfaces de TypeScript para garantizar un tipado estricto en toda la aplicación.

### `/src/index.css`
Punto de entrada de estilos globales. Configura las fuentes de Google Fonts (Montserrat y JetBrains Mono), importa Tailwind CSS v4 y define las variables de tema personalizadas de la marca.