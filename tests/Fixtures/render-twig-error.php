<?php

use App\Support\Showcase;
use Illuminate\Contracts\Console\Kernel;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

require __DIR__.'/../../vendor/autoload.php';
putenv('APP_RUNNING_IN_CONSOLE=false');
$app = require __DIR__.'/../../bootstrap/app.php';
$app->make(Kernel::class)->bootstrap();
$status = (int) ($argv[1] ?? 503);
if (! in_array($status, [500, 503], true)) {
    exit(2);
}
$app['config']->set('app.debug', false);
Route::domain(Showcase::host('twig'))
    ->get('/__phase2_error_probe', fn () => abort($status, 'Internal diagnostic detail must stay private.'))
    ->middleware(['craft', 'craft.web'])->withLazySession();
$request = Request::create('https://twig.my-craft-project.ddev.site/__phase2_error_probe');
$kernel = $app->make(Illuminate\Contracts\Http\Kernel::class);
$response = $kernel->handle($request);
$html = $response->getContent();
preg_match('~<h1\b[^>]*>(.*?)</h1>~s', $html, $match);
$result = ['status' => $response->getStatusCode(), 'heading' => trim(strip_tags($match[1] ?? '')), 'detailLeaked' => str_contains($html, 'Internal diagnostic detail'), 'lifecycleLeaked' => str_contains($html, 'CRAFT-BLOCK')];
echo json_encode($result).PHP_EOL;
$kernel->terminate($request, $response);
exit($result['status'] === $status && $result['heading'] === ($status === 503 ? 'Back in the workshop.' : 'Something went wrong.') && ! $result['detailLeaked'] && ! $result['lifecycleLeaked'] ? 0 : 1);
