<?php

use App\Http\Controllers\Blade\PageController as BladePageController;
use App\Http\Controllers\Inertia\PageController as InertiaPageController;
use App\Http\Middleware\HandleInertiaRequests;
use App\Support\Showcase;
use CraftCms\Cms\Http\Controllers\Gql\ApiController as GqlApiController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Craft 6 Showcase routes
|--------------------------------------------------------------------------
|
| twig.*      → no routes here: Craft's own site routing (fallback route) renders Twig.
| blade.*     → domain group below, Blade views rendered through Craft's page lifecycle.
| inertia.*   → domain group below, Inertia + React.
| headless.*  → TanStack Start (Node), proxied by DDEV nginx; reads /api.
| (root)      → public paths redirect to the Twig renderer.
|
| Precedence: Laravel 13 matches domain routes before non-domain routes, and Craft's
| site route is registered with ->fallback(), so these groups win on their hosts.
| Catch-alls exclude Showcase::reservedPaths() (CP, actions, /api, /up, …) so those
| keep working on every host. Hosts are baked in at registration: after changing any
| *_URL value, re-run `route:cache` as well as `config:cache`.
| ->withLazySession() matches Craft's front-end routes: no session/cookies until used.
*/

// GraphQL with a clean URL (Craft registers it at /actions/graphql/api). CSRF-exempt in bootstrap/app.php.
Route::any('api', GqlApiController::class)
    ->middleware(['craft', 'craft.web'])
    ->withLazySession()
    ->name('showcase.api');

Route::domain(Showcase::host('landing'))
    ->middleware(['craft', 'craft.web'])
    ->withLazySession()
    ->name('showcase.landing.')
    ->group(function () {
        Route::get('{path?}', function (Request $request, string $path = '') {
            $url = Showcase::url('twig', $path);
            $query = $request->getQueryString();

            return redirect()->away($query === null ? $url : $url.'?'.$query, 301);
        })
            ->where('path', Showcase::reservedPaths())
            ->name('redirect');
    });

Route::domain(Showcase::host('blade'))
    ->middleware(['craft', 'craft.web'])
    ->withLazySession()
    ->name('showcase.blade.')
    ->group(function () {
        Route::get('{path?}', BladePageController::class)
            ->where('path', Showcase::reservedPaths())
            ->name('page');
    });

Route::domain(Showcase::host('inertia'))
    ->middleware(['craft', 'craft.web', HandleInertiaRequests::class])
    ->withLazySession()
    ->name('showcase.inertia.')
    ->group(function () {
        Route::get('{path?}', InertiaPageController::class)
            ->where('path', Showcase::reservedPaths())
            ->name('page');
    });
