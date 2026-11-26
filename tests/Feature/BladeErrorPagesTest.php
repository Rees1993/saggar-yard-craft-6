<?php

namespace Tests\Feature;

use App\Support\BladeErrorPages;
use App\Support\Showcase;
use CraftCms\Cms\Cms;
use CraftCms\Cms\Config\GeneralConfig;
use Illuminate\Http\Request;
use Illuminate\Testing\TestResponse;
use PHPUnit\Framework\Attributes\DataProvider;
use RuntimeException;
use Symfony\Component\HttpKernel\Exception\HttpException;
use Tests\TestCase;

class BladeErrorPagesTest extends TestCase
{
    public function test_ordinary_exception_renders_private_blade_500_with_debug_disabled(): void
    {
        config(['app.debug' => false]);
        $this->withoutVite();
        $request = Request::create(Showcase::url('blade', 'exhibitions'));

        $response = app(BladeErrorPages::class)->render(new RuntimeException('Internal diagnostic detail'), $request);

        $this->assertNotNull($response);
        TestResponse::fromBaseResponse($response)
            ->assertInternalServerError()
            ->assertSee('Something went wrong.')
            ->assertDontSee('Internal diagnostic detail')
            ->assertDontSee('CRAFT-BLOCK');
    }

    public function test_ordinary_exception_defers_to_default_handler_with_debug_enabled(): void
    {
        config(['app.debug' => true]);
        $request = Request::create(Showcase::url('blade', 'exhibitions'));

        $response = app(BladeErrorPages::class)->render(new RuntimeException('Internal diagnostic detail'), $request);

        $this->assertNull($response);
    }

    #[DataProvider('excludedRequests')]
    public function test_other_interfaces_defer_to_their_existing_error_handler(string $renderer, string $path, bool $json): void
    {
        $request = Request::create(Showcase::url($renderer, $path));
        if ($json) {
            $request->headers->set('Accept', 'application/json');
        }

        $response = app(BladeErrorPages::class)->render(new HttpException(500), $request);

        $this->assertNull($response);
    }

    public static function excludedRequests(): array
    {
        return [
            'API root' => ['blade', 'api', false],
            'API child' => ['blade', 'api/example', false],
            'action root' => ['blade', 'actions', false],
            'action' => ['blade', 'actions/graphql/api', false],
            'JSON negotiation' => ['blade', 'exhibitions', true],
            'control panel' => ['blade', 'admin', false],
            'control panel child' => ['blade', 'admin/entries', false],
            'other renderer' => ['twig', 'exhibitions', false],
        ];
    }

    #[DataProvider('customActionPaths')]
    public function test_configured_action_trigger_paths_defer_to_their_existing_handler(string $path): void
    {
        $generalConfig = clone Cms::config();
        $generalConfig->actionTrigger = 'commands';
        $this->app->instance(GeneralConfig::class, $generalConfig);
        $request = Request::create(Showcase::url('blade', $path));

        $response = app(BladeErrorPages::class)->render(new HttpException(500), $request);

        $this->assertNull($response);
    }

    public static function customActionPaths(): array
    {
        return [['commands'], ['commands/graphql/api']];
    }

    public function test_old_action_trigger_is_a_public_path_after_configuration_changes(): void
    {
        $this->withoutVite();
        $generalConfig = clone Cms::config();
        $generalConfig->actionTrigger = 'commands';
        $this->app->instance(GeneralConfig::class, $generalConfig);
        $request = Request::create(Showcase::url('blade', 'actions/graphql/api'));

        $response = app(BladeErrorPages::class)->render(new HttpException(500), $request);

        $this->assertNotNull($response);
        TestResponse::fromBaseResponse($response)
            ->assertInternalServerError()
            ->assertSee('Something went wrong.');
    }

    public function test_unsupported_http_status_defers_to_default_handler(): void
    {
        $request = Request::create(Showcase::url('blade', 'exhibitions'));

        $response = app(BladeErrorPages::class)->render(new HttpException(403), $request);

        $this->assertNull($response);
    }

    public function test_service_unavailable_preserves_exception_headers(): void
    {
        $this->withoutVite();
        $request = Request::create(Showcase::url('blade', 'exhibitions'));
        $exception = new HttpException(503, 'Internal diagnostic detail', headers: ['Retry-After' => '120']);

        $response = app(BladeErrorPages::class)->render($exception, $request);

        $this->assertNotNull($response);
        TestResponse::fromBaseResponse($response)
            ->assertServiceUnavailable()
            ->assertHeader('Retry-After', '120')
            ->assertSee('Back in the workshop.')
            ->assertDontSee('Internal diagnostic detail');
    }
}
