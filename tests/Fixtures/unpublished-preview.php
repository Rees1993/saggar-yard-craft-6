<?php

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
$example = Entry::find()->section('pages')->slug('about')->one();
$entries = [];
$tokens = [];
try {
    foreach (['newDraft', 'unpublishedCanonical'] as $scenario) {
        $marker = 'Unpublished preview '.bin2hex(random_bytes(8));
        $entry = new Entry([
            'sectionId' => $example->sectionId, 'typeId' => $example->typeId,
            'siteId' => $example->siteId, 'title' => $marker,
            'slug' => 'unpublished-preview-'.bin2hex(random_bytes(8)),
            'enabled' => false,
        ]);
        $saved = $scenario === 'newDraft'
            ? app(Drafts::class)->saveElementAsDraft($entry, name: 'Temporary unpublished preview regression')
            : app(Elements::class)->saveElement($entry);
        if (! $saved) {
            throw new RuntimeException(json_encode($entry->errors()->toArray()));
        }
        $entries[] = $entry;
        $token = app(RouteTokens::class)->createPreviewToken(['/actions/preview/preview', [
            'elementType' => Entry::class, 'canonicalId' => $entry->getCanonicalId(), 'siteId' => $entry->siteId,
            ...($entry->draftId ? ['draftId' => $entry->draftId] : ['userId' => 1]),
        ]]);
        $tokens[] = $token;
        $query = http_build_query(['token' => $token, 'x-craft-live-preview' => Crypt::encrypt('unpublished-regression')]);
        $targets = array_values($entry->getPreviewTargets());
        foreach (['twig', 'blade', 'inertia', 'headless'] as $index => $renderer) {
            $url = $targets[$index]['url'];
            $preview = Http::withoutVerifying()->timeout(40)->get($url.'?'.$query);
            $ordinary = Http::withoutVerifying()->timeout(40)->get($url);
            $result[$scenario][$renderer] = ['url' => $url, 'status' => $preview->status(), 'draft' => str_contains($preview->body(), $marker), 'ordinaryStatus' => $ordinary->status(), 'ordinaryDraft' => str_contains($ordinary->body(), $marker)];
        }
    }
    echo json_encode($result, JSON_THROW_ON_ERROR);
} finally {
    foreach ($tokens as $token) {
        RouteToken::where('token', $token)->delete();
    }
    foreach ($entries as $entry) {
        app(Elements::class)->deleteElement($entry, true);
    }
}
