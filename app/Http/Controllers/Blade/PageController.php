<?php

namespace App\Http\Controllers\Blade;

use Illuminate\Http\Response;

use function CraftCms\Cms\pageTemplate;

/**
 * Phase 0 placeholder: every path renders the placeholder page.
 * Phase 3 replaces this with real element lookups per the parity route map.
 *
 * Blade pages render through Craft's pageTemplate() (not view()) so the page-lifecycle
 * placeholders printed by the craftHead / craftBeginBody / craftEndBody directives are
 * replaced with Craft-registered assets (HtmlStack, Live Preview). Use slash paths, not dots.
 */
class PageController
{
    public function __invoke(?string $path = null): Response
    {
        return response(pageTemplate('_blade/placeholder', [
            'path' => '/'.ltrim((string) $path, '/'),
        ]));
    }
}
