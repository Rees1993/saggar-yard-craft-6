<?php

namespace App\Providers;

use App\Support\Showcase;
use CraftCms\Cms\View\Events\TemplateGlobalsResolving;
use Illuminate\Foundation\DevCommands;
use Illuminate\Support\Facades\Blade;
use Illuminate\Support\Facades\Event;
use Illuminate\Support\ServiceProvider;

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
        // Renderer-switcher data as a `showcase` global in Twig (and Craft-rendered Blade).
        // TemplateGlobals is #[Scoped], so this is re-resolved per request/job.
        Event::listen(function (TemplateGlobalsResolving $event): void {
            $event->globals['showcase'] = Showcase::switcher();
        });

        // Blade anonymous components live under a private (_-prefixed) folder so Craft's
        // template routing can't serve them as URLs: <x-layouts.blade>, <x-showcase.switcher>.
        Blade::anonymousComponentPath(resource_path('views/_components'));

        // `composer dev` inside DDEV: nginx already serves the app, so skip `artisan serve`.
        DevCommands::except('server');
    }
}
