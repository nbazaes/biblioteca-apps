---
version: beta
name: nbazaes-app-dark-purple
description: |
  A dark-only, terminal-native app library system for nbazaes.app rendered entirely in Berkeley Mono (with JetBrains Mono / IBM Plex Mono fallback). Built around a deep violet-obsidian canvas (`#100d16`), lavender-white ink (`#f5f2fa`), and a single disciplined violet accent (`#b98aff`) with no competing rainbow colors. Interactive elements use 4px radius with clear hover, focus, active, and disabled states; structural containers stay sharp (0px) with 1px translucent violet hairlines. The top TUI panel is a working quick-filter search bar paired with direct release downloads, leading straight into a 2-column board grid of large app tiles (`#1a1526`) with real app favicons.

colors:
  primary: "#b98aff"
  primary-hover: "#c9a4ff"
  on-primary: "#100d16"
  ink: "#f5f2fa"
  ink-deep: "#9f67f6"
  charcoal: "#2a223b"
  body: "#c8c1d8"
  mute: "#9489ae"
  stone: "#73688d"
  ash: "#564d6e"
  canvas: "#100d16"
  surface-soft: "#161220"
  surface-card: "#1a1526"
  surface-hover: "#211b30"
  surface-elevated: "#262038"
  surface-dark: "#15111f"
  surface-dark-elevated: "#211b30"
  hairline: "rgba(218, 204, 255, 0.13)"
  hairline-strong: "rgba(218, 204, 255, 0.30)"
  on-dark: "#f5f2fa"
  on-dark-mute: "#9489ae"
  accent: "#c084fc"
  accent-subtle: "rgba(185, 138, 255, 0.12)"

typography:
  display-xl:
    fontFamily: Berkeley Mono
    fontSize: 36px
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
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0
  button-md:
    fontFamily: Berkeley Mono
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.6
    letterSpacing: 0
  caption-md:
    fontFamily: Berkeley Mono
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.6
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
  section: 80px
---

## Overview

`nbazaes.app` es una biblioteca pública de aplicaciones en **modo oscuro morado** y tipografía 100% monoespaciada (`Berkeley Mono`, con fallback a `JetBrains Mono` e `IBM Plex Mono`).

Decisiones clave tras el refinamiento visual:
- **Paleta disciplinada:** se elimina la mezcla multicolor (verde/ámbar/violeta) y los bordes decorativos laterales. El acento violeta (`#b98aff`) se reserva para acciones primarias, pestaña activa, foco y etiquetas de versión.
- **TUI funcional, no decorativo:** el panel superior `NBAZAES` integra un buscador real (`nbazaes.app $`) sincronizado con el tablero y atajos de teclado (`/` para buscar, `1–4` para filtrar plataforma, `0` para mostrar todas), además de enlaces directos a los últimos binarios con su formato real (`[apk]`, `[deb]`, `[zip]`) en lugar de marcadores `[ok]` simulados.
- **Tablero de tiles grandes:** grid de 2 columnas (`repeat(2, minmax(0, 1fr))`) sobre `#1a1526` con logos reales de `52×52`, distinción de estado/artefacto real (`sastre.bazaes.cl`, peso del APK o repo) y estados de hover/focus planos sin elevación artificial.
- **Copy directo:** sin banners promocionales `Live`, sin guiones largos repetitivos (`—`) ni marcadores `[+]` decorativos en todos los títulos.
