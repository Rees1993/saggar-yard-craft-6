<?php

namespace App\Http\Controllers\Inertia;

use Inertia\Inertia;
use Inertia\Response;

/**
 * Phase 0 placeholder: every path renders the placeholder page.
 * Phase 4 replaces this with real element lookups per the parity route map.
 */
class PageController
{
    public function __invoke(?string $path = null): Response
    {
        return Inertia::render('Placeholder', [
            'path' => '/'.ltrim((string) $path, '/'),
        ]);
    }
}
