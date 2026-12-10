---
version: alpha
name: nbazaes-app-dark-purple
description: |
  A dark-only, terminal-native app library system for nbazaes.app rendered entirely in Berkeley Mono (with JetBrains Mono / IBM Plex Mono fallback). Built around a deep violet-obsidian canvas (`#110e17`), lavender-white ink (`#f7f4fc`), luminous violet primary actions (`#b98aff`), 4px-radius rectangles for interactive elements, and bracketed `[+]`/`[-]`/`[x]` ASCII markers. Features a centered block-pixel ASCII hero TUI mockup (`NBAZAES`) and a 2-column board grid of large hairline-bordered app tiles (`#1e192b`) with real app favicons.

colors:
  primary: "#b98aff"
  on-primary: "#110e17"
  ink: "#f7f4fc"
  ink-deep: "#9f67f6"
  charcoal: "#2e2642"
  body: "#cdc6dc"
  mute: "#9a8fb3"
  stone: "#766b91"
  ash: "#5a5073"
  canvas: "#110e17"
  surface-soft: "#181422"
  surface-card: "#1e192b"
  surface-elevated: "#29223a"
  surface-dark: "#191424"
  surface-dark-elevated: "#261f38"
  hairline: "rgba(214, 196, 255, 0.14)"
  hairline-strong: "rgba(214, 196, 255, 0.34)"
  on-dark: "#f7f4fc"
  on-dark-mute: "#9a8fb3"
  accent: "#c084fc"
  accent-hover: "#a855f7"
  accent-active: "#9333ea"
  warning: "#fbbf24"
  warning-hover: "#d97706"
  warning-active: "#b45309"
  danger: "#f87171"
  danger-hover: "#ef4444"
  danger-active: "#dc2626"
  success: "#4ade80"

typography:
  display-xl:
    fontFamily: Berkeley Mono
    fontSize: 38px
    fontWeight: 700
    lineHeight: 1.5
    letterSpacing: 0
  heading-md:
    fontFamily: Berkeley Mono
    fontSize: 16px
    fontWeight: 700
    lineHeight: 1.5
    letterSpacing: 0
  body-md:
    fontFamily: Berkeley Mono
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0
  body-strong:
    fontFamily: Berkeley Mono
    fontSize: 16px
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: 0
  button-md:
    fontFamily: Berkeley Mono
    fontSize: 16px
    fontWeight: 500
    lineHeight: 2
    letterSpacing: 0
  caption-md:
    fontFamily: Berkeley Mono
    fontSize: 14px
    fontWeight: 400
    lineHeight: 2
    letterSpacing: 0

rounded:
  none: 0px
  sm: 4px
  full: 9999px

spacing:
  xxs: 1px
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 24px
  xxl: 32px
  section: 96px

components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button-md}"
    rounded: "{rounded.sm}"
    padding: 4px 20px
    height: 36px
  button-primary-active:
    backgroundColor: "{colors.ink-deep}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button-md}"
    rounded: "{rounded.sm}"
  button-secondary:
    backgroundColor: "{colors.surface-soft}"
    textColor: "{colors.ink}"
    typography: "{typography.button-md}"
    rounded: "{rounded.sm}"
    padding: 4px 20px
  button-tab:
    backgroundColor: "transparent"
    textColor: "{colors.mute}"
    typography: "{typography.button-md}"
    rounded: "{rounded.none}"
    padding: 8px 16px
  button-tab-active:
    backgroundColor: "transparent"
    textColor: "{colors.primary}"
    typography: "{typography.button-md}"
    rounded: "{rounded.none}"
  badge-news:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.caption-md}"
    rounded: "{rounded.sm}"
    padding: 2px 8px
  text-input:
    backgroundColor: "{colors.surface-soft}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    rounded: "{rounded.sm}"
    padding: 8px 12px
    height: 40px
  text-input-focused:
    backgroundColor: "{colors.surface-card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
  install-snippet:
    backgroundColor: "{colors.surface-card}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    rounded: "{rounded.sm}"
    padding: 12px 16px
  hero-tui-mockup:
    backgroundColor: "{colors.surface-dark}"
    textColor: "{colors.on-dark}"
    typography: "{typography.body-md}"
    rounded: "{rounded.none}"
    padding: 56px 32px 32px
  tui-prompt-row:
    backgroundColor: "{colors.surface-dark-elevated}"
    textColor: "{colors.on-dark}"
    typography: "{typography.body-md}"
    rounded: "{rounded.sm}"
    padding: 8px 12px
  app-tile:
    backgroundColor: "{colors.surface-card}"
    textColor: "{colors.body}"
    typography: "{typography.body-md}"
    rounded: "{rounded.none}"
    padding: 24px
  primary-nav:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body-strong}"
    rounded: "{rounded.none}"
    height: 56px
  footer-section:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.body}"
    typography: "{typography.caption-md}"
    rounded: "{rounded.none}"
    padding: 32px 0px
---

## Overview

`nbazaes.app` adapta la estructura terminal-native de OpenCode a una interfaz **exclusivamente en modo oscuro** construida alrededor de una paleta morada profunda. Todo el texto del sitio se renderiza en tipografía monoespaciada (`Berkeley Mono`, con fallback a `JetBrains Mono` e `IBM Plex Mono`), sin sombras ni gradientes, con contenedores rectos (`0px`) y elementos interactivos de `4px` de radio.

El catálogo se presenta como un **tablero en grid de 2 columnas** con tiles grandes (`{component.app-tile}` sobre `{colors.surface-card}` `#1e192b` con borde hairline violeta translúcido), cada uno acompañado del favicon real de la aplicación en un marco de `52×52` (`4px` de radio).

## Colors

### Brand & Accent
- **Primary Violet** (`{colors.primary}` — `#b98aff`): CTA principal, pestaña activa, foco de inputs y badge `Live`. Ofrece contraste AAA (~8.5:1) con `{colors.on-primary}` (`#110e17`).
- **Ink Deep** (`{colors.ink-deep}` — `#9f67f6`): estado activo/presionado del botón principal.
- **TUI Accent** (`{colors.accent}` — `#c084fc`): borde izquierdo de la barra de prompt TUI y etiquetas de versión dentro del mockup.

### Surfaces (Dark Purple Ladder)
- **Canvas** (`{colors.canvas}` — `#110e17`): fondo único del documento, barra superior y pie de página.
- **Surface Soft** (`{colors.surface-soft}` — `#181422`): botones secundarios e inputs en reposo.
- **Surface Dark** (`{colors.surface-dark}` — `#191424`): contenedor del `hero-tui-mockup`.
- **Surface Card** (`{colors.surface-card}` — `#1e192b`): tiles del tablero de apps e `install-snippet`.
- **Surface Dark Elevated** (`{colors.surface-dark-elevated}` — `#261f38`): fila de prompt dentro del hero TUI.
- **Surface Elevated** (`{colors.surface-elevated}` — `#29223a`): marco de íconos/favicons y estado activo de botones secundarios.
- **Hairline** (`{colors.hairline}` — `rgba(214, 196, 255, 0.14)`): divisores de `1px` en secciones, tiles y tablas.
- **Hairline Strong** (`{colors.hairline-strong}` — `rgba(214, 196, 255, 0.34)`): borde de botones secundarios y regla inferior de pestañas.

### Text
- **Ink** (`{colors.ink}` — `#f7f4fc`): títulos, navegación y texto destacado.
- **Body** (`{colors.body}` — `#cdc6dc`): descripciones y párrafos principales.
- **Mute** (`{colors.mute}` — `#9a8fb3`): metadatos, stack, marcadores `[+]` y enlaces de pie de página.
- **Stone** (`{colors.stone}` — `#766b91`): estado secundario y placeholders.
- **Ash** (`{colors.ash}` — `#5a5073`): estados deshabilitados.

### Semantic (Hero TUI)
- **Success** (`{colors.success}` — `#4ade80`): prefijos `[ok]` y contador de apps en el TUI.
- **Warning** (`{colors.warning}` — `#fbbf24`): contador de binarios descargables en el TUI.
- **Danger** (`{colors.danger}` — `#f87171`): estados de error.

## Typography & Layout

- **Fuente única:** `Berkeley Mono` (`JetBrains Mono` / `IBM Plex Mono` como respaldo de métricas equivalentes en pesos `400`, `500` y `700`).
- **Contenedor:** `1080px` para el tablero y tablas; `1120px` para el `hero-tui-mockup`.
- **Ritmo vertical:** `96px` entre secciones en escritorio (`64px` en tablet, `48px` en móvil).
- **Tablero de apps:** 2 columnas (`repeat(2, minmax(0, 1fr))`) con gap de `24px`, colapsando a 1 columna bajo `850px`.
