<?php

namespace Tests\Feature;

use App\Support\InertiaErrorPages;
use App\Support\Showcase;
use CraftCms\Cms\Cms;
use CraftCms\Cms\Config\GeneralConfig;
use Illuminate\Contracts\Http\Kernel;
use Illuminate\Http\Request;
use Illuminate\Routing\Router;
use Illuminate\Testing\TestResponse;
use Inertia\ExceptionResponse;
use PHPUnit\Framework\Attributes\DataProvider;
use RuntimeException;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\HttpKernel\Exception\HttpException;
use Tests\TestCase;
use Throwable;

class InertiaErrorPagesTest extends TestCase
{
    private function error(Throwable $exception, Request $request, int $status = 500): ExceptionResponse
    {
        return new ExceptionResponse($exception, $request, new Response('', $status), app(Router::class), app(Kernel::class));
    }

    #[DataProvider('excludedRequests')]
    public function test_other_interfaces_keep_their_existing_handler(string $renderer, string $path, bool $json): void
    {
        $request = Request::create(Showcase::url($renderer, $path));
        if ($json) {
            $request->headers->set('Accept', 'application/json');
        }
        $this->assertNull(app(InertiaErrorPages::class)->render($this->error(new HttpException(500), $request)));
    }

    public static function excludedRequests(): array
    {
        return array_map(fn (array $case): array => [$case[0] === 'blade' ? 'inertia' : $case[0], $case[1], $case[2]], BladeErrorPagesTest::excludedRequests());
    }

    public function test_debug_exceptions_defer_to_the_development_handler(): void
    {
        config(['app.debug' => true]);
        $request = Request::create(Showcase::url('inertia', 'news'));
        $this->assertNull(app(InertiaErrorPages::class)->render($this->error(new RuntimeException('Private diagnostics'), $request)));
    }

    public function test_production_exceptions_use_private_inertia_props(): void
    {
        config(['app.debug' => false]);
        $request = Request::create(Showcase::url('inertia', 'news'));
        $request->headers->set('X-Inertia', 'true');
        $response = app(InertiaErrorPages::class)->render($this->error(new RuntimeException('Private diagnostics'), $request));
        $this->assertNotNull($response);
        TestResponse::fromBaseResponse($response)->assertStatus(500)->assertJsonPath('component', 'Error')->assertJsonPath('props.page.status', 500)->assertDontSee('Private diagnostics');
    }

    public function test_custom_action_prefix_is_excluded(): void
    {
        $general = clone Cms::config();
        $general->actionTrigger = 'commands';
        $this->app->instance(GeneralConfig::class, $general);
        foreach (['commands', 'commands/graphql/api'] as $path) {
            $request = Request::create(Showcase::url('inertia', $path));
            $this->assertNull(app(InertiaErrorPages::class)->render($this->error(new HttpException(500), $request)));
        }
    }

    public function test_retry_after_is_preserved_in_inertia_errors(): void
    {
        $request = Request::create(Showcase::url('inertia', 'news'));
        $request->headers->set('X-Inertia', 'true');
        $response = app(InertiaErrorPages::class)->render($this->error(new HttpException(503, 'Private diagnostics', headers: ['Retry-After' => '120']), $request, 503));
        $this->assertNotNull($response);
        TestResponse::fromBaseResponse($response)->assertStatus(503)->assertHeader('Retry-After', '120')->assertJsonPath('component', 'Error')->assertDontSee('Private diagnostics');
    }

    #[DataProvider('additionalHttpErrors')]
    public function test_http_errors_return_native_private_pages(int $status): void
    {
        $request = Request::create(Showcase::url('inertia', 'contact'));
        $request->headers->set('X-Inertia', 'true');
        $response = app(InertiaErrorPages::class)->render($this->error(new HttpException($status, 'Private diagnostics', headers: ['Retry-After' => '60']), $request, $status));
        $this->assertNotNull($response);
        TestResponse::fromBaseResponse($response)->assertStatus($status)->assertHeader('X-Inertia', 'true')->assertHeader('Retry-After', '60')
            ->assertJsonPath('component', 'Error')->assertJsonPath('props.page.status', $status)->assertJsonMissingPath('props.page.site')->assertDontSee('Private diagnostics');
    }

    public static function additionalHttpErrors(): array
    {
        return [[401], [403], [405], [410], [419], [422], [429], [502], [504]];
    }
}
