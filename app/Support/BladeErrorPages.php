<?php

namespace App\Support;

use CraftCms\Cms\Cms;
use Illuminate\Http\Request;
use Illuminate\Http\Response;
use Symfony\Component\HttpKernel\Exception\HttpExceptionInterface;
use Throwable;

use function CraftCms\Cms\pageTemplate;

/**
 * Keeps public Blade errors on their renderer; infrastructure errors do not query Craft.
 */
class BladeErrorPages
{
    public function __construct(private SiteViewData $views) {}

    public function render(Throwable $exception, Request $request): ?Response
    {
        if ($request->getHost() !== Showcase::host('blade') || $request->expectsJson() || $request->is('api', 'api/*') || $request->isCpRequest()) {
            return null;
        }
        $actionTrigger = trim((string) Cms::config()->actionTrigger, '/');
        if ($actionTrigger !== '' && $request->is($actionTrigger, $actionTrigger.'/*')) {
            return null;
        }
        if (! $exception instanceof HttpExceptionInterface && app()->hasDebugModeEnabled()) {
            return null;
        }
        $status = $exception instanceof HttpExceptionInterface ? $exception->getStatusCode() : 500;
        if (! in_array($status, [404, 500, 503], true)) {
            return null;
        }
        $headers = $exception instanceof HttpExceptionInterface ? $exception->getHeaders() : [];
        if ($status !== 404) {
            return response()->view('_blade.errors.minimal', ['status' => $status], $status, $headers);
        }
        $page = $this->views->basePage('Page not found', $request->path() === '/' ? '' : $request->path());
        $page['noindex'] = true;

        return response(pageTemplate('_blade/errors/404', ['page' => $page]), 404, $headers);
    }
}
