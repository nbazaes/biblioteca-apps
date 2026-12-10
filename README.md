# Biblioteca de Apps (`nbazaes.app`)

Catálogo público estilo App Store personal construido con **Astro + Tailwind CSS v4** para reunir aplicaciones web, Android, escritorio y herramientas CLI de [github.com/nbazaes](https://github.com/nbazaes), con descargas directas desde **GitHub Releases**.

## Comandos principales

```bash
pnpm dev           # Servidor de desarrollo local (http://localhost:4321)
pnpm build         # Compilación estática en dist/
pnpm preview       # Previsualizar el build de producción
pnpm sync:github   # Sincroniza fechas de push y últimos releases/APKs desde GitHub
```

## Cómo agregar o editar una app

Cada aplicación vive como un archivo JSON validado por esquema en `src/content/apps/<slug>.json`.

1. Crea o edita un archivo JSON en `src/content/apps/` (por ejemplo `mi-app.json`).
2. Ejecuta `pnpm sync:github` para rellenar automáticamente `updatedAt` y `release` (tag, notas y binarios descargables) desde la API de GitHub.
3. Ejecuta `pnpm build` para generar el sitio estático y las fichas `/apps/<slug>`.

## Sincronización con GitHub Releases

El script [`scripts/sync-github.mjs`](./scripts/sync-github.mjs) consulta la API pública de GitHub para cada app que defina el campo `repo` y actualiza sus fechas y últimos binarios sin sobrescribir tu descripción curada.

Si necesitas mayor cuota de peticiones, puedes pasar un token:

```bash
GITHUB_TOKEN=ghp_... pnpm sync:github
```

También soporta modo simulación sin modificar archivos:

```bash
pnpm sync:github -- --dry-run
```
