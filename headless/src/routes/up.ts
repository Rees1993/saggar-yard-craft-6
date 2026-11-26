import { createFileRoute } from '@tanstack/react-router';

// Local readiness only: public /up is handled by Laravel's aggregate health check.
export const Route = createFileRoute('/up')({
    server: {
        handlers: {
            GET: () => new Response('OK', { headers: { 'Cache-Control': 'no-store' } }),
        },
    },
});
