# 06. Component Relationships - Carpenter Company

Este documento presenta el árbol visual completo de relaciones y anidamiento de componentes de la aplicación.

## Árbol de Componentes Completo

```text
App (src/App.tsx)
│
├── Preloader (src/components/Preloader.tsx)
│
├── FloatingWhatsAppButton (src/components/FloatingWhatsAppButton.tsx)
│
├── Header (src/components/Header.tsx)
│   └── Logo (src/components/Logo.tsx)
│
├── main (Contenedor de Contenido)
│   │
│   ├── HeroSection (src/components/HeroSection.tsx)
│   │
│   ├── TrustBar (src/components/TrustBar.tsx)
│   │
│   ├── BeforeAfterSlider (src/components/BeforeAfterSlider.tsx)
│   │
│   ├── ServicesSection (Renderizado directo en App.tsx)
│   │
│   ├── Showcase3DSection (src/components/Showcase3DSection.tsx)
│   │
│   ├── Timeline (src/components/Timeline.tsx)
│   │
│   ├── Gallery (src/components/Gallery.tsx)
│   │
│   ├── MaterialComparer (src/components/MaterialComparer.tsx)
│   │
│   ├── BrandVelocityCarousel (src/components/BrandVelocityCarousel.tsx)
│   │   └── ScrollVelocity (src/components/ScrollVelocity.tsx)
│   │
│   ├── BenefitsSection (src/components/BenefitsSection.tsx)
│   │
│   ├── StatisticsSection (src/components/StatisticsSection.tsx)
│   │
│   ├── CalculatorComponent (src/components/Calculator.tsx)
│   │
│   ├── Team (src/components/Team.tsx)
│   │
│   ├── TestimonialsSection (Renderizado directo en App.tsx)
│   │
│   ├── FAQ (src/components/FAQ.tsx)
│   │
│   ├── FooterCTASection (src/components/FooterCTASection.tsx)
│   │
│   ├── ContactForm (src/components/ContactForm.tsx)
│   │
│   └── CoverageMap (src/components/CoverageMap.tsx)
│
└── Footer (src/components/Footer.tsx)
    └── Logo (src/components/Logo.tsx)
```

## Flujos de Datos y Eventos Clave

### 1. Flujo de Cotización desde la Calculadora
```text
[CalculatorComponent] 
       │
       ▼ (Usuario hace clic en "Solicitar Cotización Cerrada")
Fires: onQuoteRequested(detailsString)
       │
       ▼ (Capturado en App.tsx)
State: setCalculatorMessage(detailsString)
       │
       ▼ (Pasado como Prop a ContactForm)
[ContactForm prefilledMessage={calculatorMessage}]
       │
       ▼ (Efecto de sincronización en ContactForm)
Sincroniza el campo "mensaje" del formulario con los detalles técnicos calculados.
Desplaza suavemente la pantalla del usuario hasta la sección de contacto.
```

### 2. Flujo de Inicialización de Google Analytics 4
```text
[main.tsx]
       │
       ▼ (Llamada a initGA())
[analytics.ts] (Inyecta dinámicamente el script de GA4 con el ID de medición)
       │
       ▼ (Durante la navegación del usuario)
[Componentes Visuales] (Llaman a trackCTA() o trackEvent() al hacer clic en botones o enviar formularios)