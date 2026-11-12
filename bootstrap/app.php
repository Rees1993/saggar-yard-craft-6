<?php

use App\Support\Showcase;
use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;
use Illuminate\Http\Request;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware): void {
        // GraphQL is token-authenticated, so the /api alias (routes/web.php) skips CSRF like Craft's own endpoint.
        $middleware->preventRequestForgery(except: ['api']);

        // Only answer for the showcase hosts (no-op when APP_ENV=local). Stops Host-header
        // poisoning of redirects/CP asset URLs in production.
        $middleware->trustHosts(at: fn (): array => Showcase::hosts(), subdomains: false);

        // Production: set TRUSTED_PROXIES (a real env var, not just .env — config:cache stops .env
        // loading) to the load balancer/CDN CIDRs, comma-separated. Empty = trust no proxies.
        $middleware->trustProxies(
            at: array_values(array_filter(explode(',', (string) env('TRUSTED_PROXIES')))),
            headers: Request::HEADER_X_FORWARDED_FOR
                | Request::HEADER_X_FORWARDED_HOST
                | Request::HEADER_X_FORWARDED_PORT
                | Request::HEADER_X_FORWARDED_PROTO,
        );
    })
    ->withExceptions(function (Exceptions $exceptions): void {
        $exceptions->shouldRenderJsonWhen(
            fn (Request $request) => $request->is('api', 'api/*', 'actions/graphql/*') || $request->expectsJson(),
        );
    })->create();
