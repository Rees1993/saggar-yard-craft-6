// Renderer list for the switcher — mirrors config/showcase.php via VITE_* env vars (headless/.env).
import type { Renderer, ShowcaseData } from '@ui/types';

const env = import.meta.env;

export const renderers: Renderer[] = [
    { key: 'twig', label: 'Twig', url: env.VITE_TWIG_URL, stack: 'Craft routing → Twig templates' },
    { key: 'blade', label: 'Blade', url: env.VITE_BLADE_URL, stack: 'Laravel routes → Blade components' },
    { key: 'inertia', label: 'Inertia', url: env.VITE_INERTIA_URL, stack: 'Laravel routes → Inertia v3 → React' },
    { key: 'headless', label: 'Headless', url: env.VITE_HEADLESS_URL, stack: 'GraphQL → TanStack Start (React SSR)' },
];

export const showcaseName: string = env.VITE_SHOWCASE_NAME ?? 'The Saggar Yard';

export function showcaseFor(path: string): ShowcaseData {
    return { name: showcaseName, current: 'headless', path, renderers };
}
