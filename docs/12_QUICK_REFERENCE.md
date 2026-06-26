# 12. Quick Reference - Carpenter Company

Este documento es una hoja de referencia rápida de una sola página para consulta diaria durante el desarrollo.

---

## 1. Paleta de Colores de Marca (Tailwind v4)
* **Highlight Primario:** `bg-[#538AEE]` / `text-[#538AEE]` (Azul Corporativo)
* **Highlight Secundario:** `bg-[#6F9EB8]` / `text-[#6F9EB8]` (Azul Carpenter)
* **Fondo Oscuro:** `bg-[#213B54]` (Azul Marino Profundo)
* **Fondo Claro:** `bg-[#FFFFFF]` (Blanco) / `bg-[#CACADE]/10` (Gris Azulado Claro)
* **Texto de Cuerpo:** `text-[#34344F]` (Gris Carbón)
* **Éxito / Flete Gratis:** `text-[#58DB98]` / `bg-[#58DB98]` (Verde Sabio)

## 2. Tipografía Estándar
* **Textos Generales:** `font-sans` (Montserrat)
* **Números y Datos Técnicos:** `font-mono` (JetBrains Mono)

## 3. Radios y Sombras Consistentes
* **Radio de Tarjetas y Botones:** `rounded-[14px]`
* **Sombra Estándar:** `shadow-sm`
* **Sombra de Interacción:** `shadow-md` o `shadow-lg`

## 4. Atajos de Navegación por ID (Scroll Suave)
* **Inicio:** `#inicio`
* **Servicios:** `#servicios`
* **Proyectos:** `#proyectos`
* **Proceso:** `#proceso`
* **Calculadora:** `#calculadora`
* **Equipo:** `#equipo`
* **Contacto:** `#contacto`
* **Cobertura:** `#cobertura`

## 5. Canales de Conversión Críticos
* **WhatsApp Flotante:** Abre `WHATSAPP_LINK` con mensaje pre-redactado.
* **Formulario de Contacto:** Captura leads y soporta mensajes pre-llenados desde la calculadora.
* **Calculadora de Presupuestos:** Estimador dinámico que transfiere datos al formulario de contacto.
* **Mapa de Cobertura:** Geolocalizador interactivo que calcula distancias y fletes en tiempo real.

## 6. Regla de Oro de Desarrollo
> **"No inventar estilos, colores ni tipografías fuera de la marca. Mantener la modularidad de los componentes y registrar cada clic en CTAs utilizando `trackCTA` de `src/lib/analytics.ts`."**