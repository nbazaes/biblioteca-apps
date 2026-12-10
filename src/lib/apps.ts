import type { CollectionEntry } from 'astro:content';

export type AppEntry = CollectionEntry<'apps'>;
export type PlatformKey = AppEntry['data']['platform'];
export type StatusKey = AppEntry['data']['status'];

export const PLATFORM_LABELS: Record<PlatformKey, string> = {
  web: 'Web',
  android: 'Android',
  desktop: 'Desktop',
  cli: 'CLI y scripts',
};

export const TARGET_LABELS: Record<string, string> = {
  web: 'Web',
  android: 'Android',
  linux: 'Linux',
  macos: 'macOS',
  windows: 'Windows',
  cli: 'CLI',
};

export const STATUS_LABELS: Record<StatusKey, string> = {
  produccion: 'Producción',
  beta: 'Beta',
  alpha: 'Alpha',
  'en-desarrollo': 'En desarrollo',
};

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(1).replace('.', ',')} KB`;
  const mb = kb / 1024;
  return `${mb.toFixed(1).replace('.', ',')} MB`;
}

export function formatDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat('es-CL', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(date);
}

export interface PrimaryAction {
  label: string;
  href: string;
  kind: 'live' | 'download' | 'repo';
  external: boolean;
}

export function getPrimaryAction(app: AppEntry['data']): PrimaryAction {
  if (app.liveUrl) {
    return {
      label: 'Abrir app',
      href: app.liveUrl,
      kind: 'live',
      external: true,
    };
  }

  const firstAsset = app.release?.assets?.[0];
  if (firstAsset) {
    const isApk = firstAsset.name.toLowerCase().endsWith('.apk');
    return {
      label: isApk ? 'Descargar APK' : 'Descargar release',
      href: firstAsset.url,
      kind: 'download',
      external: true,
    };
  }

  return {
    label: 'Ver repositorio',
    href: app.repoUrl,
    kind: 'repo',
    external: true,
  };
}

export function sortApps(entries: AppEntry[]): AppEntry[] {
  return [...entries].sort((a, b) => {
    if (a.data.featured !== b.data.featured) {
      return a.data.featured ? -1 : 1;
    }
    return new Date(b.data.updatedAt).getTime() - new Date(a.data.updatedAt).getTime();
  });
}
