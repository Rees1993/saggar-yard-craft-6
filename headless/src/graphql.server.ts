import '@tanstack/react-start/server-only';
import { print } from 'graphql';
import type { TypedDocumentNode } from '@graphql-typed-document-node/core';

export type Preview = { token: string; marker?: string };

/** Read only Craft's native URL credentials; never accept an upstream URL or schema. */
export function previewFromUrl(url: URL): Preview | undefined {
    const token = url.searchParams.get('token');
    if (!token || !/^[A-Za-z0-9_-]{32}$/.test(token)) return undefined;
    const marker = url.searchParams.get('x-craft-live-preview') ?? url.searchParams.get('x-craft-preview');
    return { token, ...(marker && marker.length <= 4096 ? { marker } : {}) };
}

/** Fixed upstream, read-only documents, server-held credentials, bounded request time. */
export async function graphql<TResult, TVariables>(document: TypedDocumentNode<TResult, TVariables>, variables: TVariables, preview?: Preview): Promise<TResult> {
    if (!process.env.GRAPHQL_URL || !process.env.GRAPHQL_TOKEN) throw new Error('GraphQL is not configured.');
    const response = await fetch(process.env.GRAPHQL_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${process.env.GRAPHQL_TOKEN}`, ...(preview ? { 'X-Craft-Token': preview.token, ...(preview.marker ? { 'X-Craft-Preview-Token': preview.marker } : {}) } : {}) },
        body: JSON.stringify({ query: print(document), variables }),
        signal: AbortSignal.timeout(10000),
        cache: 'no-store',
        redirect: 'error',
    });
    const result = await response.json() as { data?: TResult; errors?: unknown[] };
    if (!response.ok || result.errors?.length || !result.data) throw new Error('Museum content is temporarily unavailable.');
    return result.data;
}
