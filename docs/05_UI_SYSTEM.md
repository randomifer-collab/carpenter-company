# 05. UI System - Carpenter Company

Este documento detalla las especificaciones del sistema de diseño visual (Design System) implementado en la aplicación utilizando Tailwind CSS v4.

---

## 1. Tipografía
La aplicación utiliza dos familias tipográficas principales importadas desde Google Fonts:

* **Fuente Sans (Principal):** `Montserrat`, system-ui, -apple-system, sans-serif.
  * **Uso:** Títulos, subtítulos, textos de tarjetas, botones y navegación.
  * **Pesos utilizados:** Light (300), Regular (400), Medium (500), Semibold (600), Bold (700), Extrabold (800).
* **Fuente Mono (Secundaria):** `JetBrains Mono`, monospace.
  * **Uso:** Números de estadísticas, folios de formularios, badges técnicos y coordenadas.
  * **Pesos utilizados:** Light (300), Regular (400), Medium (500), Bold (700).

---

## 2. Paleta de Colores
Los colores están definidos como variables de tema personalizadas en `src/index.css` bajo la directiva `@theme`:

| Nombre de Variable | Color Hexadecimal | Uso Principal |
| :--- | :--- | :--- |
| `--color-carp-blue` | `#6F9EB8` | Color secundario de marca, bordes suaves, badges e iconos. |
| `--color-corp-blue` | `#538AEE` | Color de destaque principal, botones primarios, enlaces activos. |
| `--color-core-black` | `#000000` | Títulos principales de alto contraste. |
| `--color-deep-navy` | `#213B54` | Fondos oscuros premium, textos de encabezados secundarios. |
| `--color-sage-green` | `#58DB98` | Indicadores de éxito, fletes gratis y barras de alta calificación. |
| `--color-warm-wood` | `#894753` | Indicadores de resistencia al calor y acentos cálidos. |
| `--color-light-gray-blue`| `#CACADE` | Fondos de secciones secundarias, bordes y divisores. |
| `--color-shade-gray` | `#34344F` | Texto de cuerpo principal (alta legibilidad). |
| `--color-gray-border` | `#CACACB` | Bordes de tarjetas y contenedores interactivos. |
| `--color-white` | `#FFFFFF` | Fondos de secciones principales y tarjetas. |

---

## 3. Espaciado (Spacing)
Se siguen los estándares de espaciado de Tailwind CSS v4 para mantener la consistencia:
* **Márgenes de Sección:** `py-24` (96px) en desktop para dar aire y elegancia; `py-16` (64px) en mobile.
* **Espaciado entre Elementos:** `space-y-6` (24px) o `space-y-8` (32px) para bloques de texto; `gap-8` (32px) para grids de tarjetas.

---

## 4. Radios de Curvatura (Radius)
* **Tarjetas y Contenedores:** `rounded-[14px]` (14px). Este radio específico de curvatura suave se aplica de forma consistente en todas las tarjetas, botones grandes, imágenes del portafolio y campos de entrada de formularios para mantener una identidad visual unificada y moderna.
* **Botones Pequeños y Badges:** `rounded-[14px]` o `rounded-full` para elementos circulares.

---

## 5. Sombras (Shadows)
* **Sombra de Tarjeta Estándar:** `shadow-sm` (sombra muy sutil para evitar sobrecargar el diseño claro).
* **Sombra de Hover / Enfoque:** `shadow-md` o `shadow-lg` al interactuar con tarjetas o botones.
* **Sombra de Elementos Flotantes:** `shadow-2xl` (ej. botón flotante de WhatsApp).

---

## 6. Componentes UI Estándar

### Botones Primarios
* **Estilo:** Fondo `#538AEE`, texto blanco, peso semibold, tracking ancho, radio de 14px.
* **Clases:** `bg-[#538AEE] hover:bg-[#538AEE]/90 text-white h-[56px] px-8 text-xs tracking-widest uppercase font-semibold rounded-[14px] transition-all`
* **Comportamiento Hover:** Elevación sutil (`hover:-translate-y-0.5`) y aumento de sombra.

### Botones Secundarios
* **Estilo:** Fondo transparente, borde `#6F9EB8/30`, texto `#213B54`, radio de 14px.
* **Clases:** `border border-[#6F9EB8]/30 hover:border-[#6F9EB8] text-[#213B54] hover:text-[#538AEE] h-[56px] px-6 text-xs tracking-widest uppercase font-semibold rounded-[14px] transition-all`

### Campos de Entrada (Inputs & Textareas)
* **Estilo:** Fondo blanco, borde `#CACACB`, texto `#34344F`, altura de 56px, radio de 14px.
* **Clases:** `w-full h-[56px] px-5 text-sm bg-white border border-[#CACACB] rounded-[14px] focus:outline-none focus:border-[#538AEE] focus:ring-1 focus:ring-[#538AEE] transition-all`
* **Comportamiento Enfoque:** El borde cambia a azul `#538AEE` con un anillo sutil de enfoque.

### Badges Informativos
* **Estilo:** Fondo `#6F9EB8` con 15% de opacidad, texto `#538AEE` o `#213B54`, peso semibold, tracking ancho, radio de 14px.
* **Clases:** `inline-flex items-center space-x-2 bg-[#6F9EB8]/15 px-3.5 py-1.5 rounded-[14px] text-xs font-semibold`

---

## 7. Animaciones y Transiciones
* **Transición Estándar:** `transition-all duration-300 ease-in-out` para cambios de color, bordes y sombras.
* **Animaciones de Entrada:** Desplazamiento vertical suave (`y: 20` a `y: 0`) combinado con desvanecimiento de opacidad (`opacity: 0` a `opacity: 1`) controlado por Framer Motion al entrar en el campo de visión.
* **Físicas de Resorte (Spring):** Utilizadas en elementos interactivos como el indicador de navegación del Header para un movimiento orgánico y premium: `stiffness: 380, damping: 30`.