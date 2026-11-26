// Inertia (React) renderer entry — inertia.* host only. Root view: resources/views/_inertia/app.blade.php.
import { createInertiaApp, router } from '@inertiajs/react';
import { setupNavigationAccessibility } from './navigation-accessibility';

if (typeof document !== 'undefined') {
    const cleanup = setupNavigationAccessibility(router);
    if (import.meta.hot) import.meta.hot.dispose(cleanup);
}
createInertiaApp({
    pages: './pages',
    title: (title) => title,
});
