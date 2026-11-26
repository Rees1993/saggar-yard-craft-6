<?php

use App\Http\Controllers\Blade\PageController;
use App\Http\Controllers\Inertia\PageController as InertiaPageController;
use App\Http\Middleware\HandleInertiaRequests;
use App\Support\Showcase;
use App\Support\SiteViewData;
use CraftCms\Cms\Asset\Elements\Asset;
use CraftCms\Cms\Entry\Elements\Entry;
use CraftCms\Cms\Support\Facades\Elements;
use CraftCms\Cms\Support\Facades\Template;
use Illuminate\Contracts\Console\Kernel;
use Illuminate\Contracts\Http\Kernel as HttpKernel;
use Illuminate\Foundation\Testing\Concerns\InteractsWithTime;
use Illuminate\Http\Request;
use Illuminate\Routing\RouteCollection;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\ViewErrorBag;
use Inertia\Inertia;

require __DIR__.'/../../vendor/autoload.php';
putenv('APP_RUNNING_IN_CONSOLE=false');
$app = require __DIR__.'/../../bootstrap/app.php';
$app->make(Kernel::class)->bootstrap();
$scenario = $argv[1] ?? 'home';
$heading = $argv[2] ?? 'Welcome';
$renderer = $argv[3] ?? 'twig';
if (! in_array($renderer, ['twig', 'blade', 'inertia', 'headless'], true)) {
    exit(2);
}
if (! in_array($scenario, ['home', 'contact', 'nested-contact', 'tied-events', 'upcoming-events', 'heading', 'routes', 'booking-link', 'cta-link', 'topic-cards', 'form-errors', 'optional-text', 'empty-map', 'portable-links'], true)) {
    exit(2);
}

$probe = Route::domain(Showcase::host($renderer))
    ->get('/__phase2_content_probe', function () use ($scenario, $heading, $renderer): mixed {
        if ($scenario === 'form-errors') {
            $session = app('session')->driver('array');
            request()->setLaravelSession($session);
            $validator = Validator::make(['q' => str_repeat('x', 201)], ['q' => 'max:200'], ['q.max' => 'Keep the search under 200 characters.']);
            $session->flash('errors', (new ViewErrorBag)->put('default', $validator->errors()));
            Inertia::share(app(HandleInertiaRequests::class)->share(request()));

            return app(InertiaPageController::class)('search')->toResponse(request());
        }
        if ($scenario === 'routes') {
            $paths = ['', 'exhibitions', 'events', 'news', 'search', 'credits'];
            foreach (Entry::find()->section(['exhibitions', 'events', 'news', 'artists', 'pages', 'topics'])->all() as $entry) {
                $paths[] = $entry->uri;
            }

            return response()->json(array_values(array_unique(array_map(fn (string $path): string => '/'.ltrim($path, '/'), $paths))));
        }
        $renderEntry = function (Entry $entry, string $template) use ($renderer): string {
            if ($renderer === 'headless') {
                require_once __DIR__.'/headless-builder-data.php';

                return json_encode(['twig' => Template::renderPageTemplate($template, ['entry' => $entry]), 'entry' => headlessBuilderData($entry), 'home' => Showcase::url('headless'), 'primary' => Showcase::url('twig')], JSON_THROW_ON_ERROR);
            }
            if ($renderer === 'twig') {
                return Template::renderPageTemplate($template, ['entry' => $entry]);
            }
            $views = new SiteViewData($renderer);
            $page = $views->entryPage($entry, $entry->uri === '__home__' ? '' : $entry->uri);
            if ($renderer === 'inertia') {
                return app(InertiaPageController::class)->render($entry->section->handle === 'home' ? 'Home' : 'Entry', $page, $views)->toResponse(request())->getContent();
            }

            return Template::renderPageTemplate('_blade/'.($entry->section->handle === 'home' ? 'home' : 'entry'), ['page' => $page, 'finishPagination' => $views->withPagination(...)]);
        };
        if ($scenario === 'booking-link') {
            $entry = clone Entry::find()->section('events')->one();
            $target = Entry::find()->section('pages')->one();
            $entry->setFieldValue('linkField', ['type' => 'entry', 'value' => $target->id]);

            return response($renderEntry($entry, '_twig/entries/event'));
        }
        if ($scenario === 'cta-link') {
            $entry = clone Entry::find()->section('pages')->one();
            $entry->setFieldValue('pageBuilder', ['entries' => ['new1' => ['type' => 'ctaBlock', 'fields' => [
                'heading' => 'An editorial invitation',
                'linkField' => ['type' => 'url', 'value' => $heading, 'label' => 'Editorial action'],
            ]]], 'sortOrder' => ['new1']]);

            return response($renderEntry($entry, '_twig/entries/page'));
        }
        if ($scenario === 'topic-cards') {
            $views = new SiteViewData($renderer);
            $page = $views->basePage('Search', 'search') + ['path' => 'search', 'q' => 'ceramics', 'query' => $views->withImages(Entry::find()->section('topics')->limit(6))];
            if ($renderer === 'inertia') {
                return app(InertiaPageController::class)->render('Search', $page, $views)->toResponse(request());
            }

            return response(Template::renderPageTemplate('_blade/search', ['page' => $page, 'finishPagination' => $views->withPagination(...)]));
        }
        if ($scenario === 'heading') {
            $entry = clone Entry::find()->section('home')->one();
            $entry->setFieldValue('heading', $heading);

            return response($renderEntry($entry, '_twig/entries/home'));
        }

        if (in_array($scenario, ['tied-events', 'upcoming-events'], true)) {
            $clock = new class
            {
                use InteractsWithTime;
            };
            $clock->travelTo('2030-01-15 12:00:00');
            DB::beginTransaction();
            try {
                $events = Entry::find()->section('events')->all();
                $expected = collect($events)->sortBy('id')->pluck('title')->all();
                // Write in reverse ID order so physical row order cannot stand in for a tie-breaker.
                foreach (collect($events)->sortByDesc('id') as $event) {
                    $event->setFieldValue('eventDate', '2030-01-16 12:00:00');
                    if (! Elements::saveElement($event, updateSearchIndex: false, saveContent: true)) {
                        throw new RuntimeException('Could not prepare tied event dates.');
                    }
                }
                if ($scenario === 'upcoming-events') {
                    $ordered = collect($events)->sortBy('id')->values();
                    foreach (['2030-01-14 12:00:00', '2030-01-15 11:00:00', '2030-01-15 12:00:00'] as $index => $date) {
                        $ordered[$index]->setFieldValue('eventDate', $date);
                        if (! Elements::saveElement($ordered[$index], updateSearchIndex: false, saveContent: true)) {
                            throw new RuntimeException('Could not prepare event cutoff dates.');
                        }
                    }
                    $expected = $ordered->slice(2)->pluck('title')->all();
                }
                $titles = [];
                $pages = [];
                foreach ($scenario === 'tied-events' ? [1, 2] : [1] as $page) {
                    request()->query->set('page', $page);
                    $html = match ($renderer) {
                        'twig' => Template::renderPageTemplate('events'),
                        'blade' => app(PageController::class)('events')->getContent(),
                        'inertia' => app(InertiaPageController::class)('events')->toResponse(request())->getContent(),
                    };
                    $pages[] = $html;
                    $document = new DOMDocument;
                    libxml_use_internal_errors(true);
                    $document->loadHTML('<?xml encoding="utf-8" ?>'.$html);
                    libxml_clear_errors();
                    foreach ((new DOMXPath($document))->query('//article//h2') as $heading) {
                        $titles[] = trim($heading->textContent);
                    }
                }

                return response()->json(['expected' => array_values($expected), 'actual' => $titles, 'pages' => $pages]);
            } finally {
                DB::rollBack();
                $clock->travelBack();
            }
        }

        $entry = clone ($scenario === 'home'
            ? Entry::find()->section('home')->one()
            : Entry::find()->section('pages')->slug('contact')->one());
        if ($scenario === 'nested-contact') {
            $entry->uri = 'about/contact';
        }
        $image = Asset::find()->volume('images')->one();
        $related = Entry::find()->section('exhibitions')->one();
        $fixtures = [
            ['textBlock', ['heading' => 'First editorial block', 'body' => 'A new introduction from the editor. [Visit the museum](/visit).']],
            ['quoteBlock', ['quote' => 'Second editorial quote', 'attribution' => 'An editor']],
            ['galleryBlock', ['heading' => 'Third editorial gallery', 'images' => [$image->id]]],
            ['ctaBlock', ['heading' => 'Fourth editorial CTA', 'summary' => 'An editorial invitation.', 'linkField' => ['type' => 'url', 'value' => 'https://example.com/editorial', 'label' => 'Editorial action']]],
            ['imageBlock', ['image' => [$image->id], 'caption' => 'Fifth editorial image']],
            ['videoBlock', ['videoUrl' => ['type' => 'url', 'value' => 'https://example.com/editorial.webm'], 'caption' => 'Sixth editorial film']],
            ['relatedBlock', ['heading' => 'Seventh editorial selection', 'relatedEntries' => [$related->id]]],
            ['mapBlock', ['locationName' => 'Eighth editorial location', 'latitude' => 53.0027, 'longitude' => -2.1794]],
            ['hoursBlock', ['heading' => 'Ninth editorial hours', 'openingHours' => [['days' => 'Sunday', 'hours' => '11:00–15:00']]]],
        ];
        if ($scenario === 'portable-links') {
            $visit = Entry::find()->section('pages')->uri('visit')->one();
            $fixtures = [['textBlock', ['body' => '[Plain](/visit)'."\n\n".'[Reference](/{entry:'.$visit->id.':uri})'."\n\n".'[External](https://outside.example/story)'."\n\n".'[Absolute]('.Showcase::url('twig', 'visit').')']]];
        }
        if ($scenario === 'optional-text') {
            $fixtures = [
                ['quoteBlock', ['quote' => '', 'attribution' => '']],
                ['mapBlock', ['locationName' => '', 'latitude' => 53.0027, 'longitude' => -2.1794]],
            ];
        }
        if ($scenario === 'empty-map') {
            $fixtures = [['mapBlock', ['locationName' => '', 'latitude' => '', 'longitude' => '']]];
        }
        $blocks = [];
        foreach ($fixtures as $index => [$type, $fields]) {
            $blocks['new'.($index + 1)] = ['type' => $type, 'fields' => $fields];
        }
        // Normalise real Matrix/Entry objects in memory; no content is saved for these scenarios.
        $entry->setFieldValue('pageBuilder', ['entries' => $blocks, 'sortOrder' => array_keys($blocks)]);

        $html = $renderEntry($entry, $scenario === 'home' ? '_twig/entries/home' : '_twig/entries/page');

        return $renderer === 'headless' ? response($html, 200, ['Content-Type' => 'application/json']) : response($html);
    })->middleware(['craft', 'craft.web', ...($renderer === 'inertia' ? [HandleInertiaRequests::class] : [])])->withLazySession();

// The probe must precede Blade's domain catch-all; this route collection exists only in this process.
$routes = new RouteCollection;
$routes->add($probe);
foreach (Route::getRoutes()->getRoutes() as $route) {
    if ($route !== $probe) {
        $routes->add($route);
    }
}
app('router')->setRoutes($routes);

$request = Request::create('https://'.Showcase::host($renderer).'/__phase2_content_probe');
$kernel = $app->make(HttpKernel::class);
$response = $kernel->handle($request);
echo $response->getContent();
$kernel->terminate($request, $response);
exit($response->getStatusCode() === 200 ? 0 : 1);
