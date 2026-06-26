# Carpenter Company | Architectural Project Map

This document describes the component structure of the **Carpenter Company** premium residential carpentry and modular kitchen landing page. The codebase is organized to separate layouts, section components, interactive calculators, databases, and general UI primitives.

## Component Tree Structure

```text
App (Entry Layout & Scroll Progress)
├── Preloader (Splash screen animation)
├── FloatingWhatsAppButton (Global sticky contact shortcut)
├── Header (Primary sticky navigation, logo, and quote activator)
└── main (Body Segment Container)
    ├── HeroSection (Main greeting slide, parallax background, and stats)
    ├── TrustBar (Trust indicator strip with credentials & badges)
    ├── BeforeAfterSlider (Interactive slide comparisons)
    ├── ServicesSection (Showcases solutions e.g. Kitchens, Closets, TV units)
    ├── Showcase3DSection (Promotes 3D design and render capabilities)
    ├── Timeline (Workflow representation list)
    ├── Gallery (Filterable masonry image viewer & Lightbox Modal)
    ├── MaterialComparer (Interactive material profile & comparative matrix)
    ├── BrandVelocityCarousel (Seamless infinite brand marquee with ScrollVelocity)
    ├── BenefitsSection (Bento-style grids of company advantages)
    ├── StatisticsSection (Foil statistics banner)
    ├── Calculator (Estimates budgets & durations)
    ├── Team (Our internal master carpenters & designers)
    ├── Testimonials (Grid representation of user opinions)
    ├── FAQ (Accordion question toggles)
    ├── FooterCTASection (Conversion push banner prior to form submission)
    ├── ContactForm (Submission feedback with validation)
    └── CoverageMap (Interactive GPS flete routing mapping)
```

---

## Complete Components Directory

### Layout & Navigation Elements

| Component Name | File Path | Single Responsibility | Children Used / Features |
| :--- | :--- | :--- | :--- |
| **Preloader** | `src/components/Preloader.tsx` | Animates first load logo splash scene. | `motion/react` |
| **FloatingWhatsAppButton** | `src/components/FloatingWhatsAppButton.tsx` | Provides direct access to phone agents with pulsing effects. | `motion/react` |
| **Header** | `src/components/Header.tsx` | Provides responsive top navigations with scroll effects. | `Logo` |
| **Footer** | `src/components/Footer.tsx` | Discharges brand descriptions, operating hours, and sitemap. | `Logo` |

### Landing Page Sections

| Component Name | File Path | Single Responsibility | Key Content / Icons Used |
| :--- | :--- | :--- | :--- |
| **HeroSection** | `src/components/HeroSection.tsx` | Hooks visual attention, holds initial buttons and brand numbers. | `Sparkles`, `motion` |
| **TrustBar** | `src/components/TrustBar.tsx` | Affirms 5 key factors including guarantees, materials, and support. | `Award`, `Palette`, `Layers`, `Wrench` |
| **Showcase3DSection** | `src/components/Showcase3DSection.tsx` | Markets walk-in-closet modeling and render opportunities. | `Smartphone`, `Check`, `Eye` |
| **BenefitsSection** | `src/components/BenefitsSection.tsx` | Summarizes highlights regarding organization and plusvalía. | `Award`, `BENEFITS` data |
| **StatisticsSection** | `src/components/StatisticsSection.tsx` | Displays high-impact project stats on a charcoal background. | `STATISTICS` data |
| **FooterCTASection** | `src/components/FooterCTASection.tsx` | Activates final commitment before presenting contact inputs. | `WHATSAPP_LINK` data |

### Interactive UI Elements & Forms

| Component Name | File Path | Single Responsibility | Interactive State / Logic |
| :--- | :--- | :--- | :--- |
| **BeforeAfterSlider** | `src/components/BeforeAfterSlider.tsx` | Sliding comparison slider between old and new state. | Mouse/Touch drag percentage state |
| **BrandVelocityCarousel** | `src/components/BrandVelocityCarousel.tsx` | Continuous infinite marquee of allied supply brands. | `ScrollVelocity` component |
| **Calculator** | `src/components/Calculator.tsx` | Multi-step interactive estimator for kitchen budgets & time. | `CalculatorState` state hook |
| **ContactForm** | `src/components/ContactForm.tsx` | Submits formal specifications, processes feedback, handles errors. | Field validators, prefilled calculator values |
| **CoverageMap** | `src/components/CoverageMap.tsx` | Custom SVG map for logistics calculations & Geolocation. | Haversine GPS routing formulas, coordinates |
| **FAQ** | `src/components/FAQ.tsx` | Opens and closes answer panels to clear common doubts. | Accordion open IDs toggler |
| **Gallery** | `src/components/Gallery.tsx` | Masonry image gallery filter and responsive lightbox modal. | Filter state, index tracking |
| **Logo** | `src/components/Logo.tsx` | Standardizes corporate typography, border structures, and contact. | Raw SVG layout |
| **MaterialComparer** | `src/components/MaterialComparer.tsx` | Texture profiles and side-by-side spec comparison table. | Comparer matrix state, custom texture vectors |
| **ScrollVelocity** | `src/components/ScrollVelocity.tsx` | High performance multi-text physics velocity marquee ticker. | Animation frames hook, scroll tracking |
| **Team** | `src/components/Team.tsx` | Profiles in-house architects, builders, and inspectors. | `TEAM_MEMBERS` data |
| **Timeline** | `src/components/Timeline.tsx` | Diagrams sequential phases from initial lasers to delivery. | `PROCESS_STEPS` data |