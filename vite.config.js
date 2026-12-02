import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import inertia from '@inertiajs/vite';
import { fileURLToPath, URL } from 'node:url';

// Inside DDEV the dev server is exposed on https://<project>.ddev.site:5173 (see .ddev/config.yaml).
const ddevUrl = process.env.DDEV_PRIMARY_URL_WITHOUT_PORT;

export default defineConfig({
    plugins: [
        laravel({
            input: [
                'resources/css/app.css',
                'resources/js/museum.js',
                'resources/js/inertia/app.tsx',
            ],
            refresh: true,
            ssr: 'resources/js/inertia/app.tsx',
        }),
        inertia({ ssr: { entry: 'resources/js/inertia/app.tsx', host: '127.0.0.1' } }),
        react(),
        tailwindcss(),
    ],
    resolve: {
        alias: {
            '@ui': fileURLToPath(new URL('./resources/js/ui', import.meta.url)),
        },
    },
    server: {
        host: '0.0.0.0',
        port: 5173,
        strictPort: true,
        origin: ddevUrl ? `${ddevUrl}:5173` : undefined,
        // All renderer subdomains load assets from the one dev server.
        cors: { origin: /^https?:\/\/([a-z0-9-]+\.)*saggar-yard-craft-6\.ddev\.site(:\d+)?$/ },
        allowedHosts: ['.ddev.site'],
        watch: {
            ignored: ['**/storage/framework/views/**', '**/headless/**'],
        },
    },
});
