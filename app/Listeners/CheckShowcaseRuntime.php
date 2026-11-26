<?php

namespace App\Listeners;

use Illuminate\Foundation\Events\DiagnosingHealth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Http;

/** Native /up readiness: all renderers must be ready before Railway routes traffic. */
class CheckShowcaseRuntime
{
    public function handle(DiagnosingHealth $event): void
    {
        if (! config('deployment.check_runtime')) {
            return;
        }

        DB::select('select 1');
        Http::timeout(2)->get(config('deployment.inertia_health_url'))->throw();
        Http::timeout(2)->get(config('deployment.headless_health_url'))->throw();
    }
}
