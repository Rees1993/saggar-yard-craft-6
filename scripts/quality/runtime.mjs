/** Vite may import these from inline/virtual modules instead of script src tags. */
export function hasDevelopmentAssets(resourceUrls) {
    return resourceUrls.some(value => {
        const url = new URL(value, 'https://audit.invalid');
        return url.port === '5173' || ['/@vite/client', '/@react-refresh'].includes(url.pathname);
    });
}

export function assertBuiltAssets(resourceUrls) {
    if (!Array.isArray(resourceUrls) || resourceUrls.length === 0
        || resourceUrls.some(value => typeof value !== 'string' || !value.trim())) {
        throw new Error('Missing network resource evidence; cannot confirm built assets.');
    }
    if (hasDevelopmentAssets(resourceUrls)) {
        throw new Error('Development assets detected; use built assets before comparing renderers.');
    }
}
