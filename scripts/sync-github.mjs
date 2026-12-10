#!/usr/bin/env node
/**
 * Sincroniza fechas de actualización y últimos GitHub Releases (incluyendo APKs
 * e instaladores) para cada app declarada en src/content/apps/*.json.
 *
 * Uso:
 *   pnpm sync:github
 *   pnpm sync:github -- --dry-run
 *   GITHUB_TOKEN=ghp_... pnpm sync:github
 */

import fs from 'node:fs/promises';
import path from 'node:path';

const APPS_DIR = path.resolve(process.cwd(), 'src/content/apps');
const dryRun = process.argv.includes('--dry-run');
const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN || '';

function inferAssetTarget(filename) {
  const lower = filename.toLowerCase();
  if (lower.endsWith('.apk')) return 'Android (.apk)';
  if (lower.endsWith('.aab')) return 'Android (.aab)';
  if (lower.endsWith('.deb')) return 'Linux Debian/Ubuntu (.deb)';
  if (lower.endsWith('.rpm')) return 'Linux Fedora/RHEL (.rpm)';
  if (lower.endsWith('.appimage')) return 'Linux (.AppImage)';
  if (lower.endsWith('.dmg')) return 'macOS Apple Silicon (.dmg)';
  if (lower.endsWith('.app.tar.gz')) return 'macOS (.app.tar.gz)';
  if (lower.endsWith('.exe') || lower.endsWith('.msi')) return 'Windows x64 (.exe)';
  if (lower.includes('onnx') && lower.endsWith('.zip')) return 'Modelo ONNX (.zip)';
  if (lower.endsWith('.zip') || lower.endsWith('.tar.gz')) return 'Archivo comprimido';
  return 'Binario';
}

async function ghFetch(endpoint) {
  const headers = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'biblioteca-apps-sync/1.0',
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`https://api.github.com${endpoint}`, { headers });
  if (response.status === 404) return null;
  if (!response.ok) {
    throw new Error(`GitHub API ${response.status} en ${endpoint}`);
  }
  return response.json();
}

async function syncAppFile(filePath) {
  const raw = await fs.readFile(filePath, 'utf8');
  const app = JSON.parse(raw);

  if (!app.repo) {
    console.log(`- Saltado ${path.basename(filePath)} (sin campo repo)`);
    return;
  }

  const repoData = await ghFetch(`/repos/${app.repo}`);
  if (!repoData) {
    console.warn(`! No se encontró el repo ${app.repo}`);
    return;
  }

  let changed = false;

  if (repoData.pushed_at && repoData.pushed_at !== app.updatedAt) {
    app.updatedAt = repoData.pushed_at;
    changed = true;
  }

  if (repoData.homepage && !app.liveUrl) {
    app.liveUrl = repoData.homepage;
    changed = true;
  }

  const latestRelease = await ghFetch(`/repos/${app.repo}/releases/latest`);
  if (latestRelease && !latestRelease.draft) {
    const nextRelease = {
      tag: latestRelease.tag_name,
      name: latestRelease.name || latestRelease.tag_name,
      publishedAt: latestRelease.published_at,
      url: latestRelease.html_url,
      assets: (latestRelease.assets || []).map((asset) => ({
        name: asset.name,
        url: asset.browser_download_url,
        size: asset.size,
        target: inferAssetTarget(asset.name),
      })),
    };

    if (JSON.stringify(app.release) !== JSON.stringify(nextRelease)) {
      app.release = nextRelease;
      changed = true;
    }
  }

  if (changed) {
    if (!dryRun) {
      await fs.writeFile(filePath, `${JSON.stringify(app, null, 2)}\n`, 'utf8');
    }
    console.log(
      `${dryRun ? '[dry-run] ' : ''}Actualizado ${app.name} (${app.repo})${app.release ? ` -> ${app.release.tag}` : ''}`
    );
  } else {
    console.log(`Sin cambios: ${app.name} (${app.repo})`);
  }
}

async function main() {
  const entries = await fs.readdir(APPS_DIR);
  const jsonFiles = entries
    .filter((name) => name.endsWith('.json'))
    .sort()
    .map((name) => path.join(APPS_DIR, name));

  console.log(`Sincronizando ${jsonFiles.length} apps desde GitHub...`);
  for (const file of jsonFiles) {
    try {
      await syncAppFile(file);
    } catch (error) {
      console.error(`Error en ${path.basename(file)}:`, error.message);
    }
  }
}

main();
