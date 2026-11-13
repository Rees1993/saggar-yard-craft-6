/// <reference types="vite/client" />
import type { ReactNode } from 'react';
import { HeadContent, Outlet, Scripts, createRootRoute, useLocation } from '@tanstack/react-router';
import { Switcher } from '@ui/Switcher';
import appCss from '../../../resources/css/app.css?url';
import { showcaseFor, showcaseName } from '../showcase';

export const Route = createRootRoute({
    head: () => ({
        meta: [
            { charSet: 'utf-8' },
            { name: 'viewport', content: 'width=device-width, initial-scale=1' },
            { title: `${showcaseName} · Headless` },
        ],
        links: [{ rel: 'stylesheet', href: appCss }],
    }),
    component: RootComponent,
    notFoundComponent: NotFound,
});

function RootComponent() {
    return (
        <RootDocument>
            <Outlet />
        </RootDocument>
    );
}

// Phase 5: the splat route's loader will `throw notFound()` for unknown Craft URIs.
function NotFound() {
    const { pathname } = useLocation();

    return (
        <>
            <Switcher showcase={showcaseFor(pathname)} />
            <main className="wrap flex min-h-[80vh] max-w-3xl flex-col justify-center gap-6 py-16">
                <p className="text-eyebrow text-kiln uppercase">404</p>
                <h1 className="font-serif text-display text-balance">Page not found</h1>
                <p className="text-lg text-muted">
                    Nothing lives at <code className="rounded bg-surface px-1.5 py-0.5 text-ink">{pathname}</code>.
                </p>
            </main>
        </>
    );
}

function RootDocument({ children }: Readonly<{ children: ReactNode }>) {
    return (
        <html lang="en-GB">
            <head>
                <HeadContent />
            </head>
            <body className="bg-paper font-sans leading-normal text-ink antialiased">
                {children}
                <Scripts />
            </body>
        </html>
    );
}
