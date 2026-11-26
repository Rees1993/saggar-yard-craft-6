<?php

namespace Tests\Feature;

use App\Support\Showcase;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use PHPUnit\Framework\Attributes\DataProvider;
use Symfony\Component\Process\Process;
use Tests\TestCase;

class ShowcaseRequestTrustTest extends TestCase
{
    protected function tearDown(): void
    {
        Request::setTrustedHosts([]);
        Request::setTrustedProxies([], 0);
        parent::tearDown();
    }

    #[DataProvider('hosts')]
    public function test_production_only_answers_for_exact_configured_hosts(string $kind, bool $allowed): void
    {
        // Laravel intentionally skips TrustHosts in local/testing environments.
        $this->app->instance('env', 'production');
        Route::get('/up/request-trust', fn (Request $request) => $request->getHost());
        $host = Showcase::host('landing');
        $host = match ($kind) {
            'uppercase' => strtoupper($host),
            'twig', 'blade', 'inertia', 'headless' => Showcase::host($kind),
            'suffix' => $host.'.attacker.test',
            'prefix' => 'attacker.'.$host,
            'dots' => str_replace('.', 'x', $host),
            default => $host,
        };

        $response = $this->get('https://'.$host.'/up/request-trust');

        if ($allowed) {
            $response->assertOk()->assertSee(strtolower($host));
        } else {
            $response->assertBadRequest();
        }
    }

    public static function hosts(): array
    {
        return [['exact', true], ['uppercase', true], ['twig', true], ['blade', true], ['inertia', true], ['headless', true], ['suffix', false], ['prefix', false], ['dots', false]];
    }

    #[DataProvider('proxies')]
    public function test_only_configured_proxies_can_set_forwarded_origin(string|array $proxies, string $remote, bool $trusted): void
    {
        config(['trustedproxy.proxies' => $proxies]);
        Route::get('/up/request-trust', fn (Request $request) => [
            'origin' => $request->getSchemeAndHttpHost(), 'ip' => $request->ip(),
        ]);

        $response = $this->withServerVariables(['REMOTE_ADDR' => $remote])->withHeaders([
            'X-Forwarded-Host' => Showcase::host('blade'),
            'X-Forwarded-Proto' => 'https',
            'X-Forwarded-Port' => '443',
            'X-Forwarded-For' => '203.0.113.42',
        ])->get('http://'.Showcase::host('landing').'/up/request-trust');

        $response->assertOk()->assertExactJson([
            'origin' => ($trusted ? 'https://'.Showcase::host('blade') : 'http://'.Showcase::host('landing')),
            'ip' => $trusted ? '203.0.113.42' : $remote,
        ]);
    }

    public function test_proxy_configuration_survives_config_cache_without_runtime_environment(): void
    {
        $directory = tempnam(sys_get_temp_dir(), 'showcase-config-');
        unlink($directory);
        mkdir($directory, 0700);
        $cache = $directory.'/config.php';
        $environment = ['APP_CONFIG_CACHE' => $cache, 'APP_ENV' => 'testing', 'TRUSTED_PROXIES' => '10.0.0.0/24'];
        try {
            (new Process([PHP_BINARY, 'artisan', 'config:cache'], base_path(), $environment))->mustRun();
            $environment['TRUSTED_PROXIES'] = false;
            $process = new Process([PHP_BINARY, base_path('tests/Fixtures/proxy-config-cache.php')], base_path(), $environment);
            $process->mustRun();

            $this->assertSame(['scheme' => 'https', 'ip' => '203.0.113.42'], json_decode($process->getOutput(), true, flags: JSON_THROW_ON_ERROR));
        } finally {
            @unlink($cache);
            rmdir($directory);
        }
    }

    public static function proxies(): array
    {
        return [
            'empty' => ['', '10.0.0.2', false],
            'trusted CIDR' => ['10.0.0.0/24', '10.0.0.2', true],
            'untrusted' => ['10.0.0.0/24', '192.0.2.3', false],
            'trimmed list' => [' 192.0.2.1, 10.0.0.2 ', '10.0.0.2', true],
            'explicit wildcard' => ['*', '10.0.0.2', true],
        ];
    }
}
