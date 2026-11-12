/// <reference types="vite/client" />

// Public values (inlined into the client bundle) — mirror config/showcase.php.
interface ImportMetaEnv {
    readonly VITE_SHOWCASE_NAME: string;
    readonly VITE_TWIG_URL: string;
    readonly VITE_BLADE_URL: string;
    readonly VITE_INERTIA_URL: string;
    readonly VITE_HEADLESS_URL: string;
}

interface ImportMeta {
    readonly env: ImportMetaEnv;
}

// Server-only values — read via process.env inside createServerFn handlers, never in client code.
declare namespace NodeJS {
    interface ProcessEnv {
        readonly GRAPHQL_URL?: string;
        readonly GRAPHQL_HOST?: string;
        readonly GRAPHQL_TOKEN?: string;
    }
}
