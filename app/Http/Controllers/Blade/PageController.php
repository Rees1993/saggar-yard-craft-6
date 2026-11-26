<?php

namespace App\Http\Controllers\Blade;

use App\Support\SitePageData;
use App\Support\SiteViewData;
use Illuminate\Http\Response;

use function CraftCms\Cms\pageTemplate;

/**
 * Resolves public showcase routes and prepares queries for native Blade page templates.
 */
class PageController
{
    public function __construct(private SiteViewData $views) {}

    public function __invoke(?string $path = null): Response
    {
        [$template, $page] = app(SitePageData::class)->resolve($path, $this->views);

        return $this->render($template, $page);
    }

    /** @param array<string, mixed> $page */
    private function render(string $template, array $page): Response
    {
        return response(pageTemplate('_blade/'.$template, [
            'page' => $page,
            'finishPagination' => $this->views->withPagination(...),
        ]));
    }
}
