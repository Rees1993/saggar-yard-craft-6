<?php

namespace App\Http\Middleware;

use App\Support\Showcase;
use Illuminate\Http\Request;
use Inertia\Middleware;

/**
 * Front-end (site) Inertia middleware for the inertia.* renderer.
 *
 * Craft ships its own CraftCms\Cms\Http\Middleware\HandleInertiaRequests for the
 * control panel (root view "app"). This one is separate and only applied to the
 * inertia.* domain group in routes/web.php, so never name our root view "app".
 */
class HandleInertiaRequests extends Middleware
{
    protected $rootView = '_inertia.app';

    /**
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        return [
            ...parent::share($request),
            'showcase' => Showcase::switcher($request),
        ];
    }
}
