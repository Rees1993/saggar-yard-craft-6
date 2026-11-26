<?php

namespace App\Support;

use CraftCms\Cms\Asset\Elements\Asset;
use CraftCms\Cms\Element\Element;
use CraftCms\Cms\Entry\Elements\Entry;
use CraftCms\Cms\Support\Facades\Sites;

/** Shared public route queries; each renderer retains its native rendering and pagination. */
class SitePageData
{
    /** @return array{string, array<string, mixed>} */
    public function resolve(?string $path, SiteViewData $views): array
    {
        $path = trim((string) $path, '/');
        $listings = config('showcase.listings');
        if (isset($listings[$path])) {
            ['title' => $title, 'order' => $order, 'intro' => $intro] = $listings[$path];
            $query = $views->withImages(Entry::find()->section($path)->orderBy($order.', elements.id asc')->limit(6));
            if ($path === 'events') {
                $query->eventDate('>= '.now()->toIso8601String());
            }

            return ['listing', $views->basePage($title, $path) + ['path' => $path, 'intro' => $intro, 'query' => $query]];
        }
        if ($path === 'search') {
            $input = request()->query('q', '');
            $q = is_string($input) ? mb_substr(trim($input), 0, 200) : '';
            $page = $views->basePage('Search', $path);
            $page['noindex'] = true;
            $page += ['path' => $path, 'q' => $q];
            if ($q !== '') {
                $page['query'] = $views->withImages(Entry::find()->section(['exhibitions', 'events', 'news', 'artists', 'pages', 'topics'])->search($q)->orderBy('score')->limit(6));
            }

            return ['search', $page];
        }
        if ($path === 'credits') {
            $cacheDuration = request()->isPreview() || request()->getHadToken() ? -1 : 3600;
            $page = $views->basePage('Photography & credits', $path);
            $page['credits'] = array_map(fn (Asset $asset): array => ['title' => $asset->title, 'credit' => $asset->credit, 'url' => $asset->getUrl()], Asset::find()->volume('images')->cache($cacheDuration)->all());
            $page['films'] = array_values(array_filter(array_map(fn (Entry $film): string => $film->caption ?? '', Entry::find()->type('videoBlock')->cache($cacheDuration)->all())));

            return ['credits', $page];
        }
        $entry = Entry::find()->siteId(Sites::getCurrentSite()->id)->section(['home', 'exhibitions', 'events', 'news', 'artists', 'pages', 'topics'])->uri($path === '' ? Element::HOMEPAGE_URI : $path)->one();
        abort_unless($entry, 404);
        $page = $views->entryPage($entry, $path);

        return [$entry->section->handle === 'home' ? 'home' : 'entry', $page];
    }
}
