<?php

return [
    'paths' => ['api'],
    'allowed_methods' => ['POST', 'OPTIONS'],
    'allowed_origins' => array_filter([env('HEADLESS_URL')]),
    'allowed_origins_patterns' => [],
    'allowed_headers' => ['Accept', 'Content-Type', 'Authorization'],
    'exposed_headers' => [],
    'max_age' => 600,
    'supports_credentials' => false,
];
