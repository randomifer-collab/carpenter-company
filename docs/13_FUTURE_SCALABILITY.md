# 13. Future Scalability - Carpenter Company

Este documento establece las directrices arquitectónicas para garantizar que la aplicación pueda crecer, escalar y evolucionar de forma ordenada y sin perder rendimiento.

## 1. Estructura de Carpetas Recomendada para Crecimiento
Si el proyecto pasa de ser una landing page de una sola página a una aplicación web multi-página con panel de administración o catálogo de productos, se recomienda reestructurar `src/components/` de la siguiente forma:

```text
src/components/
├── ui/                  # Componentes atómicos y primitivos de interfaz
│   ├── Button.tsx
│   ├── Input.tsx
│   ├── Badge.tsx
│   └── Logo.tsx
├── layout/              # Componentes de estructura global
│   ├── Header.tsx
│   ├── Footer.tsx
│   └── Preloader.tsx
├── sections/            # Secciones completas de páginas
│   ├── HeroSection.tsx
│   ├── TrustBar.tsx
│   └── Showcase3DSection.tsx
└── tools/               # Herramientas interactivas complejas
    ├── Calculator.tsx
    ├── MaterialComparer.tsx
    └── CoverageMap.tsx
```

## 2. Gestión de Estado Global
Actualmente, el estado se gestiona mediante props simples y callbacks en `App.tsx`. Si la complejidad aumenta (ej. un carrito de compras de módulos o un configurador de materiales en 3D avanzado), se recomienda implementar:
* **React Context API:** Para estados globales de nivel medio (ej. preferencias de usuario, estado de autenticación simple).
* **Zustand:** Para un estado global de alto rendimiento, ligero y fácil de integrar sin boilerplate excesivo.

## 3. Optimización de Rendimiento a Escala
* **Code Splitting (División de Código):** Utilizar `React.lazy` y `Suspense` para cargar componentes pesados solo cuando sean necesarios.
* **Optimización de Imágenes:** Implementar un servicio de optimización de imágenes (como Cloudinary o procesamiento en compilación) para servir imágenes en formato WebP/AVIF con tamaños adaptados al dispositivo del usuario.
* **Memoización:** Utilizar `React.memo`, `useCallback` y `useMemo` en componentes con cálculos complejos (como la calculadora o el mapa de cobertura) para evitar renderizados innecesarios.

## 4. Convenciones Arquitectónicas Inquebrantables
* **TypeScript Estricto:** Mantener la prohibición del tipo `any`. Definir interfaces claras en `src/types.ts` para cada nueva estructura de datos.
* **Consistencia de Estilos:** No escribir CSS nativo en archivos separados. Toda la consistencia visual debe resolverse mediante clases de utilidad de Tailwind CSS v4 y variables de tema centralizadas.
* **Rastreo de Eventos:** Cada nuevo botón de conversión o interacción clave debe incluir llamadas de analíticas utilizando los helpers de `src/lib/analytics.ts`.