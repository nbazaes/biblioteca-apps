import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://nbazaes.app',
  output: 'static',
  vite: {
    plugins: [tailwindcss()],
  },
});
