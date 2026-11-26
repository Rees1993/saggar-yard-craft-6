<?php

namespace App\Support;

use App\Http\Middleware\HandleInertiaRequests;
use App\Http\Resources\SitePageResource;
use CraftCms\Cms\Cms;
use Inertia\ExceptionResponse;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\HttpKernel\Exception\HttpExceptionInterface;

class InertiaErrorPages
{
    public function render(ExceptionResponse $error): ?Response
    {
        $request = $error->request;
        $exception = $error->exception;
        if ($request->getHost() !== Showcase::host('inertia') || ($request->expectsJson() && ! $request->header('X-Inertia')) || $request->is('api', 'api/*') || $request->isCpRequest()) {
            return null;
        }
        $trigger = trim((string) Cms::config()->actionTrigger, '/');
        if ($trigger !== '' && $request->is($trigger, $trigger.'/*')) {
            return null;
        }
        if (! $exception instanceof HttpExceptionInterface && app()->hasDebugModeEnabled()) {
            return null;
        }
        $status = $error->statusCode();
        if ($status < 400 || $status > 599) {
            return null;
        }
        $page = ['status' => $status, 'name' => config('showcase.name'), 'language' => 'en-GB'];
        if ($status === 404) {
            $page += (new SiteViewData('inertia'))->basePage('Page not found', $request->path() === '/' ? '' : $request->path());
            $page['noindex'] = true;
        }
        $response = $error->render('Error', ['page' => (new SitePageResource($page))->resolve()])
            ->usingMiddleware(HandleInertiaRequests::class)
            ->withSharedData()
            ->rootView('_inertia.app')
            ->toResponse($request);
        if ($exception instanceof HttpExceptionInterface) {
            $response->headers->add($exception->getHeaders());
        }

        return $response;
    }
}
