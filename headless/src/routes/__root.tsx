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
            <main className="placeholder">
                <p className="eyebrow">404</p>
                <h1 className="display">Page not found</h1>
                <p className="lede">
                    Nothing lives at <code>{pathname}</code>.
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
            <body>
                {children}
                <Scripts />
            </body>
        </html>
    );
}
