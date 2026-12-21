import type { MetadataRoute } from 'next';

// Web app manifest: favicon set B (M monogram, cream on burgundy), approved by Roee 2026-12-21.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Meroz in Italia',
    short_name: 'Meroz',
    description: 'Trip planning in Tuscany and Italy, by Roy Meroz',
    start_url: '/he',
    display: 'standalone',
    background_color: '#F5EFE0',
    theme_color: '#7A2D35',
    icons: [
      { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: '/icons/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  };
}
