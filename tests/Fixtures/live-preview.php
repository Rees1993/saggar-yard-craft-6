<?php

use App\Support\Showcase;
use CraftCms\Cms\Element\Drafts;
use CraftCms\Cms\Element\Elements;
use CraftCms\Cms\Entry\Elements\Entry;
use CraftCms\Cms\RouteToken\Model\RouteToken;
use CraftCms\Cms\RouteToken\RouteTokens;
use Illuminate\Contracts\Console\Kernel;
use Illuminate\Support\Facades\Crypt;
use Illuminate\Support\Facades\Http;

require __DIR__.'/../../vendor/autoload.php';
$app = require __DIR__.'/../../bootstrap/app.php';
$app->make(Kernel::class)->bootstrap();
$home = ($argv[1] ?? 'about') === 'home';
$entry = $home ? Entry::find()->section('home')->one() : Entry::find()->section('pages')->slug('about')->one();
$path = $home ? '' : $entry->uri;
$marker = 'Preview regression '.bin2hex(random_bytes(8));
$draft = null;
$token = null;
try {
    $draft = app(Drafts::class)->createDraft($entry, name: 'Temporary preview regression', newAttributes: $home ? [] : ['title' => $marker]);
    if ($home) {
        $draft->setFieldValue('summary', $marker);
        app(Elements::class)->saveElement($draft);
    }
    $token = app(RouteTokens::class)->createPreviewToken(['/actions/preview/preview', [
        'elementType' => Entry::class, 'canonicalId' => $entry->id, 'siteId' => $entry->siteId, 'draftId' => $draft->draftId,
    ]]);
    $query = http_build_query(['token' => $token, 'x-craft-live-preview' => Crypt::encrypt('preview-regression')]);
    $results = [];
    foreach (['twig', 'blade', 'inertia', 'headless'] as $renderer) {
        $url = Showcase::url($renderer, $path);
        $preview = Http::withoutVerifying()->timeout(40)->get($url.'?'.$query);
        $ordinary = Http::withoutVerifying()->timeout(40)->get($url);
        $invalid = Http::withoutVerifying()->timeout(40)->get($url.'?token='.str_repeat('x', 32));
        $results[$renderer] = [
            'status' => $preview->status(), 'draft' => str_contains($preview->body(), $marker),
            'ordinaryStatus' => $ordinary->status(), 'ordinaryDraft' => str_contains($ordinary->body(), $marker),
            'invalidDraft' => str_contains($invalid->body(), $marker),
            'canonical' => str_contains($preview->body(), Showcase::url('twig', $path)),
        ];
    }
    $cp = Http::withoutVerifying()->withoutRedirecting()->get(Showcase::url('twig', 'admin').'?'.$query);
    $results['cp'] = ['status' => $cp->status(), 'draft' => str_contains($cp->body(), $marker)];
    if ($home) {
        $draft->setFieldValue('summary', $marker.' updated');
    } else {
        $draft->title = $marker.' updated';
        $draft->slug = 'preview-regression-'.bin2hex(random_bytes(6));
    }
    app(Elements::class)->saveElement($draft);
    $draftTargets = array_values($draft->getPreviewTargets());
    foreach (['twig', 'blade', 'inertia', 'headless'] as $index => $renderer) {
        $refresh = Http::withoutVerifying()->timeout(40)->get($draftTargets[$index]['url'].'?'.$query);
        $results[$renderer]['updated'] = str_contains($refresh->body(), $marker.' updated');
    }
    $results['targets'] = array_map(fn ($target) => ['label' => $target['label'], 'url' => $target['url']], $entry->getPreviewTargets());
    $results['homeTargets'] = Entry::find()->section('home')->one()->getPreviewTargets();
    echo json_encode($results, JSON_THROW_ON_ERROR);
} finally {
    if ($token) {
        RouteToken::where('token', $token)->delete();
    }
    if ($draft) {
        app(Elements::class)->deleteElement($draft, true);
    }
}
