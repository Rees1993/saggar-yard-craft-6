<?php

namespace App\Providers;

use App\Elements\CollectionLoan;
use App\Support\InertiaErrorPages;
use App\Support\Showcase;
use CraftCms\Cms\Element\Eloquent\EloquentElements;
use CraftCms\Cms\View\Events\TemplateGlobalsResolving;
use Illuminate\Foundation\DevCommands;
use Illuminate\Support\Facades\Blade;
use Illuminate\Support\Facades\Event;
use Illuminate\Support\ServiceProvider;
use Inertia\ExceptionResponse;
use Inertia\Inertia;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        app(EloquentElements::class)->register(CollectionLoan::class);

        // Site SSR must never send Craft's control-panel pages to our React bundle.
        Inertia::disableSsr(fn () => ! config('inertia.ssr.enabled') || request()->getHost() !== Showcase::host('inertia') || request()->isCpRequest());
        Inertia::handleExceptionsUsing(fn (ExceptionResponse $response) => app(InertiaErrorPages::class)->render($response));
        // Renderer-switcher data as a `showcase` global in Twig (and Craft-rendered Blade).
        // TemplateGlobals is #[Scoped], so this is re-resolved per request/job.
        Event::listen(function (TemplateGlobalsResolving $event): void {
            $event->globals['showcase'] = Showcase::switcher() + [
                'listings' => config('showcase.listings'),
                'accessibleFilms' => config('showcase.accessible_films'),
            ];
        });

        // Blade anonymous components live under a private (_-prefixed) folder so Craft's
        // template routing can't serve them as URLs: <x-layouts.site>, <x-showcase.switcher>.
        Blade::anonymousComponentPath(resource_path('views/_components'));

        // `composer dev` inside DDEV: nginx already serves the app, so skip `artisan serve`.
        DevCommands::except('server');
    }
}
