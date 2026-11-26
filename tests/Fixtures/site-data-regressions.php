<?php

use App\Support\Showcase;
use App\Support\SitePageData;
use App\Support\SiteViewData;
use CraftCms\Cms\Asset\Elements\Asset;
use CraftCms\Cms\Entry\Elements\Entry;
use CraftCms\Cms\Http\Middleware\HandleTokenRequest;
use CraftCms\Cms\Support\Facades\Elements;
use Illuminate\Contracts\Console\Kernel;
use Illuminate\Foundation\Testing\Concerns\InteractsWithTime;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Context;
use Illuminate\Support\Facades\Crypt;
use Illuminate\Support\Facades\DB;

require __DIR__.'/../../vendor/autoload.php';
$app = require __DIR__.'/../../bootstrap/app.php';
$app->make(Kernel::class)->bootstrap();
$app->instance('request', Request::create(Showcase::url('blade', 'credits')));
// Keep experimental cache entries and invalidations entirely inside this process.
config(['cache.default' => 'array']);
Cache::forgetDriver();
$views = new SiteViewData;
$resolver = new SitePageData;
$credits = fn () => $resolver->resolve('credits', $views)[1];
$measure = function (callable $read): array {
    DB::enableQueryLog();
    DB::flushQueryLog();
    $value = $read();
    $queries = DB::getQueryLog();
    DB::disableQueryLog();

    return [$value, count(array_filter($queries, fn ($q) => str_contains($q['query'], '"assets"') || str_contains($q['query'], '"entries"')))];
};

$clock = new class
{
    use InteractsWithTime;
};
$clock->freezeTime();
DB::beginTransaction();
try {
    $asset = Asset::find()->volume('images')->one();
    $film = Entry::find()->type('videoBlock')->one();
    $results = [];
    [$initial, $cold] = $measure($credits);
    [$warm, $warmQueries] = $measure($credits);
    $results['cache'] = ['cold' => $cold, 'warm' => $warmQueries, 'same' => $initial['credits'] === $warm['credits'] && $initial['films'] === $warm['films']];

    $asset->alt = 'Regression image alternative text';
    $asset->setFieldValue('credit', 'Updated regression credit');
    if (! Elements::saveElement($asset, updateSearchIndex: false, saveContent: true)) {
        throw new RuntimeException('Cannot save credit fixture.');
    }
    $film->setFieldValue('caption', 'Updated regression film');
    if (! Elements::saveElement($film, updateSearchIndex: false, saveContent: true)) {
        throw new RuntimeException('Cannot save film fixture.');
    }
    $updated = $credits();
    $results['updatedCredit'] = in_array('Updated regression credit', array_column($updated['credits'], 'credit'), true);
    $results['updatedFilm'] = in_array('Updated regression film', $updated['films'], true);

    // A native placeholder simulates the draft substitution performed by Craft's preview middleware.
    $previewAsset = clone $asset;
    $previewAsset->setFieldValue('credit', 'Private preview credit');
    Elements::setPlaceholderElement($previewAsset);
    Context::addHidden(HandleTokenRequest::TOKEN_KEY, 'regression-token');
    Context::addHidden(HandleTokenRequest::HAD_TOKEN_KEY, true);
    request()->query->set('x-craft-live-preview', Crypt::encrypt('regression'));
    [$preview, $previewQueries] = $measure($credits);
    $results['previewCredit'] = in_array('Private preview credit', array_column($preview['credits'], 'credit'), true);
    $results['previewQueries'] = $previewQueries;
    request()->query->remove('x-craft-live-preview');
    [$tokenPage, $tokenQueries] = $measure($credits);
    $results['tokenCredit'] = in_array('Private preview credit', array_column($tokenPage['credits'], 'credit'), true);
    $results['tokenQueries'] = $tokenQueries;
    Context::forgetHidden(HandleTokenRequest::TOKEN_KEY);
    Context::forgetHidden(HandleTokenRequest::HAD_TOKEN_KEY);
    request()->query->remove('x-craft-live-preview');
    Elements::setPlaceholderElement($asset);
    $normal = $credits();
    $results['previewIsolated'] = ! in_array('Private preview credit', array_column($normal['credits'], 'credit'), true);

    $entry = Entry::find()->section('pages')->slug('contact')->one();
    $related = Entry::find()->section('exhibitions')->one();
    foreach ([2, 8] as $count) {
        $blocks = [];
        foreach (range(1, $count) as $index) {
            $blocks['new'.$index] = ['type' => 'galleryBlock', 'fields' => ['heading' => 'Gallery '.$index, 'images' => [$asset->id]]];
            $blocks['newImage'.$index] = ['type' => 'imageBlock', 'fields' => ['caption' => 'Image '.$index, 'image' => [$asset->id]]];
            $blocks['newRelated'.$index] = ['type' => 'relatedBlock', 'fields' => ['heading' => 'Related '.$index, 'relatedEntries' => [$related->id]]];
        }
        $entry->setFieldValue('pageBuilder', ['entries' => $blocks, 'sortOrder' => array_keys($blocks)]);
        if (! Elements::saveElement($entry, updateSearchIndex: false, saveContent: true)) {
            throw new RuntimeException('Cannot save builder fixture.');
        }
        $read = fn () => $views->blocks(Entry::find()->id($entry->id)->one(), null);
        $read(); // Warm Craft's field/type/transform metadata before comparing query growth.
        [$output, $queries] = $measure($read);
        $results['builder'][$count] = [
            'queries' => $queries, 'count' => count($output),
            'galleries' => array_column(array_filter($output, fn ($b) => $b['type'] === 'galleryBlock'), 'heading'),
            'images' => count(array_filter($output, fn ($b) => $b['type'] === 'galleryBlock' && count($b['images']) === 1)),
            'singleImages' => count(array_filter($output, fn ($b) => $b['type'] === 'imageBlock' && $b['image']['alt'] === 'Regression image alternative text')),
            'related' => count(array_filter($output, fn ($b) => $b['type'] === 'relatedBlock' && count($b['cards']) === 1)),
        ];
    }
    $gallery = $entry->pageBuilder->type('galleryBlock')->one();
    $previewGallery = clone $gallery;
    $previewGallery->setFieldValue('heading', 'Private preview gallery');
    Elements::setPlaceholderElement($previewGallery);
    Context::addHidden(HandleTokenRequest::TOKEN_KEY, 'builder-regression-token');
    Context::addHidden(HandleTokenRequest::HAD_TOKEN_KEY, true);
    request()->query->set('x-craft-live-preview', Crypt::encrypt('builder-regression'));
    $previewBlocks = $read();
    $results['builderPreview'] = in_array('Private preview gallery', array_column($previewBlocks, 'heading'), true);
    Context::forgetHidden(HandleTokenRequest::TOKEN_KEY);
    Context::forgetHidden(HandleTokenRequest::HAD_TOKEN_KEY);
    request()->query->remove('x-craft-live-preview');
    Elements::setPlaceholderElement($gallery);
    $results['builderPreviewIsolated'] = ! in_array('Private preview gallery', array_column($read(), 'heading'), true);
    echo json_encode($results, JSON_THROW_ON_ERROR);
} finally {
    DB::rollBack();
    $clock->travelBack();
}
