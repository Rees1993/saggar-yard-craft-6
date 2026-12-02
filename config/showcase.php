<?php

/**
 * Craft 6 Showcase: one site, one set of content, rendered four ways.
 *
 * Each renderer lives on its own (sub)domain. The Twig renderer is Craft's
 * primary site (its base URL is PRIMARY_SITE_URL), so `entry.url` always
 * points there; other renderers build links with App\Support\Showcase::url().
 *
 * @see docs/showcase-plan.md
 */

return [

    'name' => env('SHOWCASE_NAME', 'The Saggar Yard'),
    'subtitle' => 'A museum of ceramics and making',

    'landing_url' => env('APP_URL'),

    /*
     * Responsive image contract shared by every renderer (and the GraphQL queries):
     * one webp transform per width, served from the public disk on the root host.
     */
    'images' => [
        'widths' => [480, 720, 960, 1600],
        'default_width' => 960,
        'format' => 'webp',
        'quality' => 80,
    ],

    // Listing copy and ordering are shared by Twig, Blade and Inertia.
    'listings' => json_decode(file_get_contents(resource_path('js/ui/listings.json')), true, 512, JSON_THROW_ON_ERROR),

    'accessible_films' => json_decode(file_get_contents(resource_path('js/ui/film-accessibility.json')), true, 512, JSON_THROW_ON_ERROR),

    'renderers' => [
        'twig' => [
            'label' => 'Twig',
            'url' => env('PRIMARY_SITE_URL'),
            'stack' => 'Craft routing → Twig templates',
        ],
        'blade' => [
            'label' => 'Blade',
            'url' => env('BLADE_URL'),
            'stack' => 'Laravel routes → Blade components',
        ],
        'inertia' => [
            'label' => 'Inertia',
            'url' => env('INERTIA_URL'),
            'stack' => 'Laravel routes → Inertia v3 → React',
        ],
        'headless' => [
            'label' => 'Headless',
            'url' => env('HEADLESS_URL'),
            'stack' => 'GraphQL → TanStack Start (React SSR)',
        ],
    ],

];
