<?php

use App\Support\Showcase;
use CraftCms\Cms\Asset\Elements\Asset;
use CraftCms\Cms\Entry\Elements\Entry;
use CraftCms\Cms\Support\Facades\Elements;
use CraftCms\Cms\Support\Facades\Template;
use Illuminate\Contracts\Console\Kernel;
use Illuminate\Contracts\Http\Kernel as HttpKernel;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Route;

require __DIR__.'/../../vendor/autoload.php';
putenv('APP_RUNNING_IN_CONSOLE=false');
$app = require __DIR__.'/../../bootstrap/app.php';
$app->make(Kernel::class)->bootstrap();
$scenario = $argv[1] ?? 'home';
if (! in_array($scenario, ['home', 'contact', 'nested-contact', 'tied-events'], true)) {
    exit(2);
}

Route::domain(Showcase::host('twig'))
    ->get('/__phase2_content_probe', function () use ($scenario): mixed {
        if ($scenario === 'tied-events') {
            DB::beginTransaction();
            try {
                $events = Entry::find()->section('events')->all();
                $expected = collect($events)->sortBy('id')->pluck('title')->all();
                // Write in reverse ID order so physical row order cannot stand in for a tie-breaker.
                foreach (collect($events)->sortByDesc('id') as $event) {
                    $event->setFieldValue('eventDate', '2027-06-01 12:00:00');
                    if (! Elements::saveElement($event, updateSearchIndex: false, saveContent: true)) {
                        throw new RuntimeException('Could not prepare tied event dates.');
                    }
                }
                $titles = [];
                foreach ([1, 2] as $page) {
                    request()->query->set('page', $page);
                    $html = Template::renderPageTemplate('events');
                    $document = new DOMDocument;
                    libxml_use_internal_errors(true);
                    $document->loadHTML('<?xml encoding="utf-8" ?>'.$html);
                    libxml_clear_errors();
                    foreach ((new DOMXPath($document))->query('//article//h2') as $heading) {
                        $titles[] = trim($heading->textContent);
                    }
                }

                return response()->json(['expected' => $expected, 'actual' => $titles]);
            } finally {
                DB::rollBack();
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
            ['textBlock', ['heading' => 'First editorial block', 'body' => 'A new introduction from the editor.']],
            ['quoteBlock', ['quote' => 'Second editorial quote', 'attribution' => 'An editor']],
            ['galleryBlock', ['heading' => 'Third editorial gallery', 'images' => [$image->id]]],
            ['ctaBlock', ['heading' => 'Fourth editorial CTA', 'summary' => 'An editorial invitation.', 'linkField' => ['type' => 'url', 'value' => 'https://example.com/editorial', 'label' => 'Editorial action']]],
            ['imageBlock', ['image' => [$image->id], 'caption' => 'Fifth editorial image']],
            ['videoBlock', ['videoUrl' => ['type' => 'url', 'value' => 'https://example.com/editorial.webm'], 'caption' => 'Sixth editorial film']],
            ['relatedBlock', ['heading' => 'Seventh editorial selection', 'relatedEntries' => [$related->id]]],
            ['mapBlock', ['locationName' => 'Eighth editorial location', 'latitude' => 53.0027, 'longitude' => -2.1794]],
            ['hoursBlock', ['heading' => 'Ninth editorial hours', 'openingHours' => [['days' => 'Sunday', 'hours' => '11:00–15:00']]]],
        ];
        $blocks = [];
        foreach ($fixtures as $index => [$type, $fields]) {
            $blocks['new'.($index + 1)] = ['type' => $type, 'fields' => $fields];
        }
        // Normalise real Matrix/Entry objects in memory; no content is saved for these scenarios.
        $entry->setFieldValue('pageBuilder', ['entries' => $blocks, 'sortOrder' => array_keys($blocks)]);

        return response(Template::renderPageTemplate($scenario === 'home' ? '_twig/entries/home' : '_twig/entries/page', ['entry' => $entry]));
    })->middleware(['craft', 'craft.web'])->withLazySession();

$request = Request::create('https://twig.my-craft-project.ddev.site/__phase2_content_probe');
$kernel = $app->make(HttpKernel::class);
$response = $kernel->handle($request);
echo $response->getContent();
$kernel->terminate($request, $response);
exit($response->getStatusCode() === 200 ? 0 : 1);
