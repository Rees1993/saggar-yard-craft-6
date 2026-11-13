<?php

/**
 * Query budget probe: renders one Twig-host path in-process and prints its DB query count.
 *
 * Usage: ddev exec php tests/Fixtures/query-count.php /exhibitions [--top=5]
 */

use App\Support\Showcase;
use Illuminate\Contracts\Console\Kernel as ConsoleKernel;
use Illuminate\Contracts\Http\Kernel as HttpKernel;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

require __DIR__.'/../../vendor/autoload.php';
putenv('APP_RUNNING_IN_CONSOLE=false');
$app = require __DIR__.'/../../bootstrap/app.php';
$app->make(ConsoleKernel::class)->bootstrap();

$path = $argv[1] ?? '/';
$top = (int) (preg_grep('/^--top=\d+$/', $argv) ? substr(current(preg_grep('/^--top=\d+$/', $argv)), 6) : 3);

DB::enableQueryLog();
$response = $app->make(HttpKernel::class)->handle(Request::create('https://'.Showcase::host('twig').$path));
$queries = DB::getQueryLog();

echo "$path → {$response->getStatusCode()}: ".count($queries)." queries\n";
foreach (collect($queries)->map(fn (array $q): string => preg_replace(['/^select .*? from/s', '/\d+/'], ['from', 'N'], substr($q['query'], 0, 160)))->countBy()->sortDesc()->take($top) as $sql => $count) {
    echo "  {$count} × {$sql}\n";
}
