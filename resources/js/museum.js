import { mountContactDemo } from './contact-demo.js';

document.querySelectorAll('[data-demo-contact]').forEach(mountContactDemo);

const menu = document.querySelector('#mobile-menu');
const toggle = document.querySelector('[data-menu-toggle]');

if (menu instanceof HTMLDialogElement && toggle instanceof HTMLButtonElement) {
    toggle.hidden = false;
    toggle.closest('[data-menu-root]')?.setAttribute('data-menu-ready', '');
    toggle.addEventListener('click', () => {
        menu.showModal();
        toggle.setAttribute('aria-expanded', 'true');
    });
    menu.querySelector('[data-menu-close]')?.addEventListener('click', () => menu.close());
    menu.addEventListener('close', () => toggle.setAttribute('aria-expanded', 'false'));
    const desktop = matchMedia('(min-width: 768px)');
    desktop.addEventListener('change', () => {
        if (desktop.matches && menu.open) {
            menu.close();
        }
    });
}

const maps = document.querySelectorAll('[data-museum-map]');
if (maps.length) {
    const observer = new IntersectionObserver(async (entries) => {
        for (const entry of entries) {
            if (!entry.isIntersecting) {
                continue;
            }
            observer.unobserve(entry.target);
            try {
                const { mountMap } = await import('./museum-map.js');
                mountMap(entry.target.querySelector('[data-museum-map]'));
            } catch {
                // The address and directions link are always available.
            }
        }
    }, { rootMargin: '300px' });
    maps.forEach((map) => observer.observe(map.parentElement));
}
