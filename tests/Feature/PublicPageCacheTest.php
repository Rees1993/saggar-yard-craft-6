<?php

namespace Tests\Feature;

use App\Http\Middleware\CachePublicShowcasePages;
use App\Support\Showcase;
use Illuminate\Http\Request;
use PHPUnit\Framework\Attributes\DataProvider;
use Symfony\Component\HttpFoundation\Response;
use Tests\TestCase;

class PublicPageCacheTest extends TestCase
{
    #[DataProvider('requests')]
    public function test_only_anonymous_twig_and_blade_html_is_shared(
        string $renderer,
        string $path,
        array $requestHeaders,
        bool $cacheable,
        int $status = 200,
        array $responseHeaders = [],
    ): void {
        $request = Request::create(Showcase::url($renderer, $path));
        $request->headers->add($requestHeaders);
        $response = new Response('<html lang="en"></html>', $status, $responseHeaders + ['Content-Type' => 'text/html']);
        $original = $response->headers->get('Cache-Control');

        app(CachePublicShowcasePages::class)->handle($request, fn () => $response);

        if ($cacheable) {
            $this->assertTrue($response->headers->hasCacheControlDirective('public'));
            $this->assertSame(900, $response->getMaxAge());
            $this->assertSame('0', $response->headers->getCacheControlDirective('max-age'));
        } else {
            $this->assertSame($original, $response->headers->get('Cache-Control'));
        }
    }

    public static function requests(): array
    {
        return [
            'twig' => ['twig', 'news', [], true],
            'blade' => ['blade', '', [], true],
            'inertia' => ['inertia', '', [], false],
            'headless' => ['headless', '', [], false],
            'landing' => ['landing', '', [], false],
            'live preview' => ['twig', 'about?token=draft&x-craft-live-preview=marker', [], false],
            'header token' => ['blade', 'about', ['X-Craft-Token' => 'draft'], false],
            'preview header' => ['twig', 'about', ['X-Craft-Preview-Token' => 'marker'], false],
            'session' => ['twig', 'about', ['Cookie' => 'session=editor'], false],
            'authorization' => ['blade', 'about', ['Authorization' => 'Bearer demo'], false],
            'search' => ['twig', 'search', [], false],
            'contact' => ['blade', 'contact', [], false],
            'admin' => ['blade', 'admin/entries', [], false],
            'graphql' => ['twig', 'api', [], false],
            'not found' => ['twig', 'missing', [], false, 404],
            'non-html' => ['blade', 'about', [], false, 200, ['Content-Type' => 'application/json']],
            'explicit policy' => ['twig', 'about', [], false, 200, ['Cache-Control' => 'private, no-store']],
            'sets cookie' => ['blade', 'about', [], false, 200, ['Set-Cookie' => 'session=editor']],
            'varies by cookie' => ['twig', 'about', [], false, 200, ['Vary' => 'Cookie']],
        ];
    }
}
