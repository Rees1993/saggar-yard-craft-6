import type { router } from '@inertiajs/react';

/** Register once at the application boundary, outside pages that remount on visits. */
export function setupNavigationAccessibility(navigation: Pick<typeof router, 'on'>) {
    const announcement = document.createElement('div');
    announcement.className = 'sr-only';
    announcement.setAttribute('role', 'status');
    announcement.setAttribute('aria-atomic', 'true');
    document.body.append(announcement);
    let previousUrl = new URL(window.location.href);
    let editableId: string | null = null;
    let frame = 0;

    const stopBefore = navigation.on('before', () => {
        const active = document.activeElement;
        editableId = active instanceof HTMLElement && active.matches('input, textarea, select, [contenteditable="true"]') ? active.id : null;
    });
    const stopNavigate = navigation.on('navigate', ({ detail }) => {
        const url = new URL(detail.page.url, window.location.origin);
        const samePath = url.pathname === previousUrl.pathname;
        previousUrl = url;
        cancelAnimationFrame(frame);
        if (detail.type === 'initial' || Object.keys(detail.page.props.errors ?? {}).length) return;
        announcement.textContent = '';

        // React commits before navigate. Read the rendered heading: Head updates are debounced.
        frame = requestAnimationFrame(() => {
            announcement.textContent = document.querySelector('[aria-label="Search results"] h2')?.textContent ?? document.querySelector('main h1')?.textContent ?? document.title;
            if (url.hash) return;
            const active = document.activeElement;
            if (detail.type === 'history' && active instanceof HTMLElement && active !== document.body) return;
            const input = detail.type === 'visit' && samePath && editableId ? document.getElementById(editableId) : null;
            (input ?? document.getElementById('main'))?.focus({ preventScroll: true });
            editableId = null;
        });
    });

    return () => {
        stopBefore();
        stopNavigate();
        cancelAnimationFrame(frame);
        announcement.remove();
    };
}
