<?php

use App\Http\Middleware\CachePublicShowcasePages;
use App\Support\BladeErrorPages;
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
        $middleware->append(CachePublicShowcasePages::class);

        // GraphQL is token-authenticated, so the /api alias (routes/web.php) skips CSRF like Craft's own endpoint.
        $middleware->preventRequestForgery(except: ['api']);

        // Only answer for the showcase hosts (no-op when APP_ENV=local). Stops Host-header
        // poisoning of redirects/CP asset URLs in production.
        $middleware->trustHosts(at: function (): array {
            $hosts = Showcase::hosts();
            if (request()->is('up') && config('deployment.healthcheck_host')) {
                $hosts[] = config('deployment.healthcheck_host');
            }

            return array_map(fn (string $host): string => '^'.preg_quote($host).'$', $hosts);
        }, subdomains: false);

        // Proxy addresses come from config/trustedproxy.php, including when configuration is cached.
        $middleware->trustProxies(
            headers: Request::HEADER_X_FORWARDED_FOR
                | Request::HEADER_X_FORWARDED_HOST
                | Request::HEADER_X_FORWARDED_PORT
                | Request::HEADER_X_FORWARDED_PROTO,
        );
    })
    ->withExceptions(function (Exceptions $exceptions): void {
        $exceptions->render(fn (Throwable $exception, Request $request) => app(BladeErrorPages::class)->render($exception, $request));
        $exceptions->shouldRenderJsonWhen(
            fn (Request $request) => $request->is('api', 'api/*', 'actions/graphql/*') || $request->expectsJson(),
        );
    })->create();
