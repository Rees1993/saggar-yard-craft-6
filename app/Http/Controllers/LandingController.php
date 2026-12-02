<?php

namespace App\Http\Controllers;

use App\Support\Showcase;
use App\Support\ShowcaseMetrics;
use Illuminate\Contracts\View\View;

class LandingController
{
    public function __invoke(): View
    {
        return view('_landing', [
            'name' => config('showcase.name'),
            'subtitle' => config('showcase.subtitle'),
            'renderers' => Showcase::renderers(),
            'metrics' => ShowcaseMetrics::load(base_path('docs/phase6-metrics.json'), array_keys(Showcase::renderers())),
        ]);
    }
}
