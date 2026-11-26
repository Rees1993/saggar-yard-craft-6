<?php

namespace Tests\Feature;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use PHPUnit\Framework\Attributes\DataProvider;
use Tests\TestCase;

class DeploymentReadinessTest extends TestCase
{
    protected function tearDown(): void
    {
        Request::setTrustedHosts([]);
        parent::tearDown();
    }

    public function test_local_health_does_not_require_production_workers(): void
    {
        Http::preventStrayRequests();
        config(['deployment.check_runtime' => false]);

        $this->get('/up')->assertOk();

        Http::assertNothingSent();
    }

    public function test_railway_health_requires_both_node_renderers(): void
    {
        config(['deployment.check_runtime' => true]);
        Http::preventStrayRequests();
        Http::fake([
            'http://127.0.0.1:13714/health' => Http::response(['status' => 'OK']),
            'http://127.0.0.1:3000/up' => Http::response('OK'),
        ]);

        $this->get('/up')->assertOk();

        Http::assertSentCount(2);
    }

    #[DataProvider('unavailableWorkers')]
    public function test_unavailable_renderer_returns_unhealthy(string $url): void
    {
        config(['deployment.check_runtime' => true]);
        Http::preventStrayRequests();
        Http::fake([
            'http://127.0.0.1:13714/health' => Http::response('OK'),
            'http://127.0.0.1:3000/up' => Http::response('OK'),
            $url => Http::response('Starting', 503),
        ]);

        $this->get('/up')->assertServerError();

        Http::assertSent(fn ($request) => $request->url() === $url);
    }

    public function test_disconnected_worker_returns_unhealthy(): void
    {
        config(['deployment.check_runtime' => true]);
        Http::preventStrayRequests();
        Http::fake(['http://127.0.0.1:13714/health' => Http::failedConnection()]);

        $this->get('/up')->assertServerError();

        Http::assertSentCount(1);
    }

    public function test_database_failure_cannot_report_healthy(): void
    {
        config([
            'deployment.check_runtime' => true,
            'database.connections.sqlite.database' => __FILE__.'/missing.sqlite',
        ]);
        Http::preventStrayRequests();

        $this->get('/up')->assertServerError();

        Http::assertNothingSent();
    }

    public static function unavailableWorkers(): array
    {
        return [['http://127.0.0.1:13714/health'], ['http://127.0.0.1:3000/up']];
    }

    public function test_railway_health_hostname_is_allowed_only_for_health(): void
    {
        $this->app->instance('env', 'production');
        config(['deployment.healthcheck_host' => 'healthcheck.railway.app']);

        $this->get('http://healthcheck.railway.app/up')->assertOk();
        $this->get('http://healthcheck.railway.app/admin')->assertBadRequest();
        $this->get('http://healthcheck.railway.app.attacker.test/up')->assertBadRequest();
    }
}
