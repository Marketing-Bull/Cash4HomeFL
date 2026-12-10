import type { MetadataRoute } from 'next';

// Web app manifest: gives Android and "add to home screen" the C4 icon instead of a screenshot.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Cash4HomeFL',
    short_name: 'Cash4HomeFL',
    description: 'Cash home buyers for Palm Beach, Broward and Martin counties, Florida.',
    start_url: '/',
    display: 'browser',
    background_color: '#FFFFFF',
    theme_color: '#377B56',
    icons: [
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: '/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  };
}
