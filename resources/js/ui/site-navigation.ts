/** Only public page URLs should enter the site's Inertia component resolver. */
export function isSitePageLink(href: string, homeUrl: string, nativePathPrefixes: readonly string[]): boolean {
    try {
        const base = new URL(homeUrl);
        const url = new URL(href, base);
        if (href.startsWith('#') || !['http:', 'https:'].includes(url.protocol) || url.origin !== base.origin) return false;
        const path = decodeURIComponent(url.pathname).replace(/^\/+|\/+$/g, '');
        if (nativePathPrefixes.some(prefix => path === prefix || path.startsWith(`${prefix}/`))) return false;
        // Known public files can live outside storage/build; a dot alone is a valid page slug.
        return !/\.(?:avif|bmp|css|csv|docx?|eot|gif|gz|ico|jpe?g|js|json|m4a|mov|mp3|mp4|ogg|otf|pdf|png|pptx?|rar|rss|svg|tar|tgz|tiff?|txt|wav|webm|webp|woff2?|xlsx?|xml|zip)$/i.test(path);
    } catch {
        // An unusable editorial URL should not crash the whole server-rendered page.
        return false;
    }
}
