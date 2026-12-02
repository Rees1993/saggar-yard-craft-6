<?php

namespace App\Http\Middleware;

use App\Support\Showcase;
use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class CachePublicShowcasePages
{
    public function handle(Request $request, Closure $next): Response
    {
        $response = $next($request);

        if (! in_array(Showcase::current($request), ['twig', 'blade'], true)) {
            return $response;
        }

        $pathPrefixes = [...Showcase::nativePathPrefixes(), 'search', 'contact'];
        $excludedPaths = [...$pathPrefixes, ...array_map(fn (string $path): string => $path.'/*', $pathPrefixes)];

        if (! in_array($request->method(), ['GET', 'HEAD'], true)
            || $request->getQueryString() !== null
            || $request->headers->has('Cookie')
            || $request->headers->has('Authorization')
            || $request->headers->has('X-Craft-Token')
            || $request->headers->has('X-Craft-Preview-Token')
            || $request->is(...$excludedPaths)
            || $response->getStatusCode() !== 200
            || ! str_starts_with((string) $response->headers->get('Content-Type'), 'text/html')
            || $response->headers->has('Set-Cookie')
            || $response->headers->get('Cache-Control') !== 'no-cache, private'
            || array_intersect(['cookie', '*'], array_map(strtolower(...), $response->getVary()))) {
            return $response;
        }

        // Replace Symfony's default for these anonymous HTML responses only.
        $response->setCache(['public' => true, 'max_age' => 0, 's_maxage' => 900]);

        return $response;
    }
}
