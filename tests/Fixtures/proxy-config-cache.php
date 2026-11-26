<?php

use Illuminate\Contracts\Console\Kernel;
use Illuminate\Contracts\Http\Kernel as HttpKernel;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

require __DIR__.'/../../vendor/autoload.php';
$app = require __DIR__.'/../../bootstrap/app.php';
$app->make(Kernel::class)->bootstrap();
Route::get('/__cached_proxy', fn (Request $request) => ['scheme' => $request->getScheme(), 'ip' => $request->ip()]);
$response = $app->make(HttpKernel::class)->handle(Request::create('http://localhost/__cached_proxy', server: [
    'REMOTE_ADDR' => '10.0.0.2', 'HTTP_X_FORWARDED_PROTO' => 'https', 'HTTP_X_FORWARDED_FOR' => '203.0.113.42',
]));
echo $response->getContent();
