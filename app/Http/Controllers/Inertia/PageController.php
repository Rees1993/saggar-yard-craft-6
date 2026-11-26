<?php

namespace App\Http\Controllers\Inertia;

use App\Http\Resources\SitePageResource;
use App\Support\SitePageData;
use App\Support\SiteViewData;
use CraftCms\Cms\Support\Template;
use Inertia\Inertia;
use Inertia\Response;

/**
 * Native Inertia routes, with CMS queries resolved before serializing page props.
 */
class PageController
{
    public function __invoke(?string $path = null): Response
    {
        $views = new SiteViewData('inertia');
        [$template, $page] = app(SitePageData::class)->resolve($path, $views);

        return $this->render(ucfirst($template), $page, $views);
    }

    /** @param array<string, mixed> $page */
    public function render(string $component, array $page, SiteViewData $views): Response
    {
        if (isset($page['query'])) {
            [$pagination, $items] = Template::paginateQuery($page['query']);
            $page = $views->withPagination($page, $pagination, $items);
            unset($page['query']);
        }

        return Inertia::render($component, ['page' => (new SitePageResource($page))->resolve()]);
    }
}
