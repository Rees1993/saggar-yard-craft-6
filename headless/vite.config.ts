import { defineConfig } from 'vite';
import { tanstackStart } from '@tanstack/react-start/plugin/vite';
import viteReact from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { nitro } from 'nitro/vite';
import { fileURLToPath, URL } from 'node:url';

// Runs inside DDEV as the `headless` web_extra_daemon; nginx proxies
// https://headless.saggar-yard-craft-6.ddev.site → 127.0.0.1:3000 (.ddev/nginx_full/headless.conf).
export default defineConfig({
    server: {
        host: '0.0.0.0',
        port: 3000,
        strictPort: true,
        allowedHosts: ['.ddev.site'],
        ws: { protocol: 'wss', host: 'headless.saggar-yard-craft-6.ddev.site', clientPort: 443 },
        // Shared code lives outside this package. Allow only those folders (not the whole repo).
        fs: {
            allow: [
                fileURLToPath(new URL('.', import.meta.url)),
                fileURLToPath(new URL('../resources/css', import.meta.url)),
                fileURLToPath(new URL('../resources/js/ui', import.meta.url)),
                fileURLToPath(new URL('../resources/js/museum-map.js', import.meta.url)),
                fileURLToPath(new URL('../resources/js/contact-demo.js', import.meta.url)),
                fileURLToPath(new URL('../node_modules/@fontsource-variable', import.meta.url)),
            ],
        },
    },
    resolve: {
        alias: {
            // Shared presentational components with the Inertia renderer.
            '@ui': fileURLToPath(new URL('../resources/js/ui', import.meta.url)),
        },
        // Shared components live outside this package — force a single React copy.
        dedupe: ['react', 'react-dom', 'leaflet'],
    },
    // Nitro builds the production Node server (.output/server/index.mjs) — see TanStack Start hosting docs.
    plugins: [tailwindcss(), tanstackStart(), nitro(), viteReact()],
});
