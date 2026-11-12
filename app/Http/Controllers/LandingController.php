<?php

namespace App\Http\Controllers;

use App\Support\Showcase;
use Illuminate\Contracts\View\View;

class LandingController
{
    public function __invoke(): View
    {
        return view('_landing', [
            'name' => config('showcase.name'),
            'renderers' => Showcase::renderers(),
        ]);
    }
}
