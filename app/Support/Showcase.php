<?php

namespace App\Support;

use CraftCms\Cms\Cms;
use Illuminate\Http\Request;
use RuntimeException;

/**
 * Helpers for the multi-renderer showcase (see config/showcase.php).
 */
class Showcase
{
    /**
     * Route constraint for renderer catch-alls: any path except those Craft or Laravel must keep
     * on every host (CP, actions, GraphQL, health check, well-known URIs, static asset prefixes).
     */
    public static function reservedPaths(): string
    {
        $alternation = implode('|', array_map(fn (string $s): string => preg_quote($s, '#'), self::nativePathPrefixes()));

        return "(?!(?:$alternation)(?:/|$)).*";
    }

    /** @return list<string> Paths served outside the public renderer applications. */
    public static function nativePathPrefixes(): array
    {
        $config = Cms::config();

        return array_values(array_filter([
            trim((string) $config->cpTrigger, '/'),
            trim((string) $config->actionTrigger, '/'),
            'api',
            'up',
            '.well-known',
            'storage',
            'build',
            'vendor',
            'cpresources',
        ], fn (string $segment): bool => $segment !== ''));
    }

    /**
     * @return array<string, array{key: string, label: string, url: string, stack: string}>
     */
    public static function renderers(): array
    {
        return collect(config('showcase.renderers'))
            ->map(fn (array $renderer, string $key): array => [
                'key' => $key,
                'label' => $renderer['label'],
                'url' => rtrim((string) $renderer['url'], '/'),
                'stack' => $renderer['stack'],
            ])
            ->all();
    }

    /**
     * The hostname for a renderer (or 'landing'). Throws rather than returning '' — an empty
     * Route::domain() matches every host and would let one renderer swallow the whole app.
     */
    public static function host(string $renderer): string
    {
        $url = $renderer === 'landing'
            ? config('showcase.landing_url')
            : config("showcase.renderers.$renderer.url");

        $host = parse_url((string) $url, PHP_URL_HOST);

        if (! is_string($host) || $host === '') {
            throw new RuntimeException("Showcase [$renderer] URL is missing or has no scheme/host (got ".var_export($url, true).'). Check the *_URL values in .env.');
        }

        return $host;
    }

    /**
     * @return list<string>
     */
    public static function hosts(): array
    {
        return array_values(array_unique([
            self::host('landing'),
            ...array_map(self::host(...), array_keys(config('showcase.renderers'))),
        ]));
    }

    /**
     * The same path on another renderer, e.g. url('blade', 'exhibitions/foo').
     */
    public static function url(string $renderer, string $path = ''): string
    {
        $base = $renderer === 'landing'
            ? rtrim((string) config('showcase.landing_url'), '/')
            : rtrim((string) config("showcase.renderers.$renderer.url"), '/');
        $path = trim($path, '/');

        return $path === '' ? $base.'/' : "$base/$path";
    }

    /**
     * Which renderer is serving this request (null for the landing page / control panel).
     */
    public static function current(?Request $request = null): ?string
    {
        $host = ($request ?? request())->getHost();

        foreach (array_keys(config('showcase.renderers')) as $key) {
            if (strcasecmp(self::host($key), $host) === 0) {
                return $key;
            }
        }

        return null;
    }

    /**
     * Data for the renderer switcher, shared by every renderer. `path` keeps the query string
     * so e.g. /search?q=… survives switching renderer.
     *
     * @return array{name: string, current: ?string, path: string, renderers: array<int, array<string, string>>, imageTransforms: list<array{width: int, format: string, quality: int}>}
     */
    public static function switcher(?Request $request = null): array
    {
        $request ??= request();
        $query = $request->getQueryString();

        return [
            'name' => (string) config('showcase.name'),
            'current' => self::current($request),
            'path' => '/'.ltrim($request->getPathInfo(), '/').($query ? "?$query" : ''),
            'renderers' => array_values(self::renderers()),
            'imageTransforms' => self::imageTransforms(),
        ];
    }

    /**
     * The responsive image transforms every renderer requests (config/showcase.php `images`),
     * for eager-loading with `withTransforms()` and for GraphQL `@transform` arguments.
     *
     * @return list<array{width: int, format: string, quality: int}>
     */
    public static function imageTransforms(): array
    {
        $spec = config('showcase.images');

        return array_map(fn (int $width): array => [
            'width' => $width,
            'format' => $spec['format'],
            'quality' => $spec['quality'],
        ], $spec['widths']);
    }
}
