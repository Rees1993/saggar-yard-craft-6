import { createRouter } from '@tanstack/react-router';
import { routeTree } from './routeTree.gen';

export function getRouter() {
    return createRouter({
        routeTree,
        scrollRestoration: true,
        // Keep raw GET-form text intact instead of interpreting it as JSON.
        parseSearch: search => Object.fromEntries(new URLSearchParams(search)),
        stringifySearch: search => {
            const params = new URLSearchParams(Object.entries(search).filter(([,value])=>value!==undefined).map(([key,value])=>[key,String(value)]));
            return params.size ? `?${params}` : '';
        },
    });
}
