<?php

return [
    'check_runtime' => (bool) env('SHOWCASE_RUNTIME_CHECKS', false),
    'healthcheck_host' => env('SHOWCASE_HEALTHCHECK_HOST'),
    'inertia_health_url' => 'http://127.0.0.1:13714/health',
    'headless_health_url' => 'http://127.0.0.1:3000/up',
];
