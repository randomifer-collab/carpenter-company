# Carpenter Company | AI Development Rules

Welcome to the development guidelines for **Carpenter Company**, a premium residential carpentry and modular kitchen landing page. Follow these rules to keep the codebase clean, fast, modular, and visually exceptional.

## 1. Tech Stack Overview
* **React 19 & TypeScript:** Strict typing for props, state, and API payloads. No `any` types.
* **Vite:** High-performance local development server and bundler.
* **Tailwind CSS v4:** Utility-first CSS using standard premium color tokens (Deep Navy, Sage Green, Warm Wood, Alabaster, and Slate).
* **Motion (by Framer):** Smooth, premium micro-animations with tuned damping and stiffness (no cheap/abrupt transitions).
* **Lucide React:** Consistent iconography for all interface controls and indicators.
* **Google Analytics 4 (GA4):** Pre-configured safe event logging using custom helpers (`trackCTA` and `trackEvent` in `src/lib/analytics.ts`).

## 2. Library Selection & Rules of Engagement

### Styling & Layout
* **Rule:** Do not install external CSS component libraries (like Bootstrap, Material-UI, or custom CSS packages) unless explicitly requested. Always utilize **Tailwind CSS** utilities.
* **Responsive Design:** Every single layout must be responsive. Use standard breakpoints (`sm:`, `md:`, `lg:`, `xl:`) to ensure optimal viewing on mobile viewports, tablets, and wide monitors.

### Animation Guideline
* **Rule:** Use **Motion** (`motion/react`) instead of standard raw CSS keyframe animations where possible.
* **Tuning:** Use low stiffness and high damping to simulate heavy, premium, high-end luxurious kinetic motions (e.g., sliding cabinet doors, fading glassmorphic overlays).

### Icons
* **Rule:** Always use **Lucide React** for UI icons. Do not install FontAwesome, Heroicons, or Material Icons. Keep icon usage clean and purposeful.

### Analytics & CTAs
* **Rule:** Every button, floating WhatsApp trigger, and form submit action must invoke either `trackCTA` or `trackEvent` from `src/lib/analytics.ts`.
* **Signature:** `trackCTA(ctaName: string, section: string, additionalContext?: Record<string, any>)`

## 3. UI and Code Quality Standard
* **Color Palette Consistency:** Use the custom Tailwind theme colors:
  * Primary highlight: `--color-corp-blue` (`#538AEE`)
  * Secondary brand: `--color-carp-blue` (`#6F9EB8`)
  * Main text & headers: `--color-deep-navy` (`#213B54`)
  * Backgrounds: `--color-white` (`#FFFFFF`) / `--color-light-gray-blue` (`#CACADE`)
* **File Structure:** 
  * Page views in `src/pages/`
  * Reusable UI cards, maps, and interactive tools in `src/components/`
  * Global types in `src/types.ts`
  * Hardcoded structured data in `src/data.ts`