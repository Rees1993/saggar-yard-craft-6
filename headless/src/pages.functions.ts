import { createServerFn } from '@tanstack/react-start';
import { setResponseHeader, setResponseStatus } from '@tanstack/react-start/server';
import { resolvePage } from './pages.server';
import type { PageResult } from './page-types';
import { showcaseName } from './showcase';

export const loadPage = createServerFn({ method: 'GET' })
    .validator((input: unknown) => {
        if (!input || typeof input !== 'object' || !('url' in input) || typeof input.url !== 'string' || input.url.length > 4096 || !input.url.startsWith('/') || input.url.startsWith('//')) throw new Error('Invalid page request.');
        return { url: input.url };
    })
    .handler(async ({ data }): Promise<PageResult> => {
        setResponseHeader('Cache-Control', 'no-cache, private');
        try { return await resolvePage(data.url); }
        catch (error) {
            console.error('Headless page resolution failed:', error instanceof Error ? error.message : 'Unknown failure');
            // Never serialize GraphQL responses, credentials or upstream diagnostics.
            setResponseStatus(503);
            return { kind: 'unavailable', status: 503, name: showcaseName };
        }
    });
