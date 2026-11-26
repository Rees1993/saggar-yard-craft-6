<?php

namespace Tests\Feature;

use App\Support\Showcase;
use Illuminate\Http\Client\Response;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use Inertia\Ssr\Gateway;
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\Attributes\Group;
use Symfony\Component\Process\Process;
use Tests\Concerns\ComparesRendererMarkup;
use Tests\TestCase;

#[Group('showcase-live')]
class InertiaSiteTest extends TestCase
{
    use ComparesRendererMarkup;

    protected function setUp(): void
    {
        parent::setUp();
        if (! getenv('SHOWCASE_TEST_URL') && getenv('IS_DDEV_PROJECT') !== 'true') {
            $this->markTestSkipped('Run inside DDEV with the seeded site and Inertia SSR running.');
        }
    }

    #[DataProvider('pages')]
    public function test_server_rendered_page_matches_twig(string $path): void
    {
        $this->assertPageParity($path);
    }

    private function assertPageParity(string $path): void
    {
        $base = rtrim(getenv('SHOWCASE_TEST_URL') ?: 'http://127.0.0.1', '/');
        $twigResponse = Http::withHeaders(['Host' => Showcase::host('twig')])->get($base.$path);
        $inertiaResponse = Http::withHeaders(['Host' => Showcase::host('inertia')])->get($base.$path);
        $this->assertSame(200, $inertiaResponse->status());
        $twig = $this->document($twigResponse);
        $inertia = $this->document($inertiaResponse);
        $this->assertSame(1, $inertia->query('//main//h1')->length, 'SSR must emit real page content before JavaScript runs.');
        $this->assertSame($this->visibleText($twig), $this->visibleText($inertia));
        $this->assertSame($this->structure($twig), $this->structure($inertia));
        $this->assertSame($twig->evaluate('string(//link[@rel="canonical"]/@href)'), $inertia->evaluate('string(//link[@rel="canonical"]/@href)'));
        $this->assertSame($twig->evaluate('string(//title)'), $inertia->evaluate('string(//title)'));
        $this->assertSame($twig->evaluate('string(/html/@lang)'), $inertia->evaluate('string(/html/@lang)'));
        $this->assertSame(0, $inertia->query('//main//a[contains(@href, "'.Showcase::host('twig').'")]')->length);
        foreach (['description', 'robots', 'twitter:card'] as $name) {
            $this->assertSame($twig->evaluate('string(//meta[@name="'.$name.'"]/@content)'), $inertia->evaluate('string(//meta[@name="'.$name.'"]/@content)'), $path.': '.$name);
        }
        foreach (['og:title', 'og:description', 'og:type', 'og:url', 'og:site_name', 'og:image', 'og:image:width', 'og:image:height', 'og:image:alt'] as $property) {
            $this->assertSame($this->normalizedValue($twig->evaluate('string(//meta[@property="'.$property.'"]/@content)')), $this->normalizedValue($inertia->evaluate('string(//meta[@property="'.$property.'"]/@content)')), $path.': '.$property);
        }
    }

    public static function pages(): array
    {
        return BladeSiteTest::pages();
    }

    public function test_all_other_public_routes_match_twig(): void
    {
        $paths = json_decode($this->fixture('routes', 'twig'), true, flags: JSON_THROW_ON_ERROR);
        foreach (array_diff($paths, array_column(self::pages(), 0)) as $path) {
            $this->assertPageParity($path);
        }
    }

    #[DataProvider('searchStates')]
    public function test_search_states_match_twig(string $path): void
    {
        $this->assertPageParity($path);
    }

    public static function searchStates(): array
    {
        return BladeSiteTest::searchStates();
    }

    #[DataProvider('builderScenarios')]
    public function test_all_nine_blocks_preserve_content_order_and_markup(string $scenario): void
    {
        $twig = $this->document($this->fixture($scenario, 'twig'));
        $inertia = $this->document($this->fixture($scenario));
        $this->assertSame($this->visibleText($twig), $this->visibleText($inertia));
        $this->assertSame($this->structure($twig), $this->structure($inertia));
        $this->assertSame(9, $inertia->query('//main/section[.//*[contains(text(),"editorial")]]')->length);
    }

    public static function builderScenarios(): array
    {
        return BladeSiteTest::builderScenarios();
    }

    #[DataProvider('optionalBlockValues')]
    public function test_optional_block_values_preserve_twig_content_and_markup(string $scenario): void
    {
        $twig = $this->document($this->fixture($scenario, 'twig'));
        foreach (['blade', 'inertia'] as $renderer) {
            $document = $this->document($this->fixture($scenario, $renderer));
            $this->assertSame($this->visibleText($twig), $this->visibleText($document));
            $this->assertSame($this->structure($twig), $this->structure($document));
            $this->assertStringNotContainsString('null', $this->visibleText($document));
        }
    }

    public static function optionalBlockValues(): array
    {
        return ['empty quote and location' => ['optional-text'], 'missing map coordinates' => ['empty-map']];
    }

    public function test_booking_labels_and_short_home_headings_match_twig(): void
    {
        $this->assertSame($this->visibleText($this->document($this->fixture('booking-link', 'twig'))), $this->visibleText($this->document($this->fixture('booking-link'))));
        $document = $this->document($this->fixture('heading', 'inertia', 'Welcome'));
        $this->assertSame('Welcome', trim($document->evaluate('string(//main//h1)')));
    }

    public function test_topic_only_cards_render_without_images(): void
    {
        $document = $this->document($this->fixture('topic-cards'));
        $this->assertGreaterThan(0, $document->query('//main//article')->length);
        $this->assertSame(0, $document->query('//main//article//img')->length);
    }

    public function test_shared_validation_errors_render_with_an_accessible_search_field(): void
    {
        $document = $this->document($this->fixture('form-errors'));
        $this->assertSame('Keep the search under 200 characters.', $document->evaluate('string(//*[@id="search-error" and @role="alert"])'));
        $this->assertSame('search-error', $document->evaluate('string(//input[@name="q"]/@aria-describedby)'));
        $this->assertSame('true', $document->evaluate('string(//input[@name="q"]/@aria-invalid)'));
    }

    #[DataProvider('editorialLinkUrls')]
    public function test_editorial_links_keep_the_correct_origin(string $suffix, bool $internal): void
    {
        $url = rtrim(Showcase::url('twig'), '/').$suffix;
        $document = $this->document($this->fixture('cta-link', 'inertia', $url));
        // Inertia's Link serializes root URLs with the browser's canonical trailing slash.
        $path = $suffix === '' || str_starts_with($suffix, '?') || str_starts_with($suffix, '#') ? '/'.$suffix : $suffix;
        $this->assertSame($internal ? rtrim(Showcase::url('inertia'), '/').$path : $url, $document->evaluate('string(//main//a[starts-with(normalize-space(.), "Editorial action")]/@href)'));
    }

    public static function editorialLinkUrls(): array
    {
        return BladeSiteTest::editorialLinkUrls();
    }

    public function test_private_missing_and_out_of_range_routes_use_native_inertia_errors(): void
    {
        foreach (['/missing-page', '/index', '/_blade/home', '/_inertia/app', '/topics/ceramics?page=999', '/search?q=the&page=999'] as $path) {
            $response = $this->page($path);
            $this->assertSame(404, $response->status());
            $document = $this->document($response);
            $this->assertSame('noindex, follow', $document->evaluate('string(//meta[@name="robots"]/@content)'));
            $this->assertSame(Showcase::url('inertia'), $document->evaluate('string(//main//a/@href)'));
        }
    }

    #[DataProvider('errorCases')]
    public function test_infrastructure_errors_match_twig_without_database_access(int $status, array $env): void
    {
        $results = [];
        foreach (['twig', 'inertia'] as $renderer) {
            $process = new Process([PHP_BINARY, base_path('tests/Fixtures/render-twig-error.php'), (string) $status, $renderer], base_path(), ['APP_ENV' => 'local', 'DB_CONNECTION' => false, 'DB_DATABASE' => false, 'DB_URL' => false, ...$env]);
            $process->mustRun();
            $result = json_decode($process->getOutput(), true, flags: JSON_THROW_ON_ERROR);
            $this->assertSame($status, $result['status']);
            $this->assertFalse($result['detailLeaked']);
            $results[] = $this->document($result['html']);
        }
        $this->assertSame($this->visibleText($results[0]), $this->visibleText($results[1]));
        $this->assertSame($this->structure($results[0]), $this->structure($results[1]));
    }

    public static function errorCases(): array
    {
        return BladeSiteTest::errorCases();
    }

    private function fixture(string $scenario, string $renderer = 'inertia', string $value = ''): string
    {
        $process = new Process([PHP_BINARY, base_path('tests/Fixtures/render-twig-content.php'), $scenario, $value, $renderer], base_path(), ['APP_ENV' => 'local', 'DB_CONNECTION' => false, 'DB_DATABASE' => false, 'DB_URL' => false]);
        $process->mustRun();

        return $process->getOutput();
    }

    private function page(string $path): Response
    {
        return Http::withHeaders(['Host' => Showcase::host('inertia')])->timeout(30)->get(rtrim(getenv('SHOWCASE_TEST_URL') ?: 'http://127.0.0.1', '/').$path);
    }

    public function test_client_navigation_receives_serializable_props_on_the_inertia_host(): void
    {
        $base = rtrim(getenv('SHOWCASE_TEST_URL') ?: 'http://127.0.0.1', '/');
        $initial = Http::withHeaders(['Host' => Showcase::host('inertia')])->get($base.'/exhibitions');
        $document = $this->document($initial);
        $initialPage = json_decode($document->evaluate('string(//script[@data-page])'), true, flags: JSON_THROW_ON_ERROR);
        $response = Http::withHeaders(['Host' => Showcase::host('inertia'), 'X-Inertia' => 'true', 'X-Inertia-Version' => $initialPage['version'], 'X-Requested-With' => 'XMLHttpRequest'])->get($base.'/news');
        $this->assertSame(200, $response->status());
        $this->assertSame('true', $response->header('X-Inertia'));
        $this->assertSame('Listing', $response->json('component'));
        $this->assertSame(1, $response->json('props.page.pagination.currentPage'));
        $this->assertStringContainsString(Showcase::host('inertia'), $response->json('props.page.cards.0.url'));
        $this->assertSame('inertia', $response->json('props.showcase.current'));
        $this->assertSame(Showcase::nativePathPrefixes(), $response->json('props.page.site.nativePathPrefixes'));
        $image = $response->json('props.page.cards.0.image');
        $this->assertArrayHasKey('placeholder', $image);
        $this->assertArrayNotHasKey('style', $image);
        $this->assertArrayNotHasKey('poster', $image);
    }

    public function test_client_navigation_to_a_missing_page_returns_an_inertia_404(): void
    {
        $initial = $this->document($this->page('/news'));
        $version = json_decode($initial->evaluate('string(//script[@data-page])'), true, flags: JSON_THROW_ON_ERROR)['version'];
        $response = Http::withHeaders(['Host' => Showcase::host('inertia'), 'X-Inertia' => 'true', 'X-Inertia-Version' => $version, 'X-Requested-With' => 'XMLHttpRequest'])->get(rtrim(getenv('SHOWCASE_TEST_URL') ?: 'http://127.0.0.1', '/').'/missing-page');
        $this->assertSame(404, $response->status());
        $this->assertSame('true', $response->header('X-Inertia'));
        $this->assertSame('Error', $response->json('component'));
        $this->assertTrue($response->json('props.page.noindex'));
        $this->assertSame('inertia', $response->json('props.showcase.current'));
    }

    public function test_search_input_is_escaped_in_the_page_and_preserved_in_renderer_links(): void
    {
        $input = '"><script>alert(1)</script>';
        $response = $this->page('/search?q='.rawurlencode($input));
        $document = $this->document($response);
        $this->assertStringNotContainsString('<script>alert(1)</script>', $response->body());
        $this->assertSame($input, $document->evaluate('string(//input[@name="q"]/@value)'));
        $this->assertSame('noindex, follow', $document->evaluate('string(//meta[@name="robots"]/@content)'));
        $this->assertStringContainsString('q=', $document->evaluate('string(//nav[@aria-label="Renderer"]//a[contains(@href,"twig.")]/@href)'));
    }

    public function test_fixed_clock_event_pagination_keeps_inertia_links(): void
    {
        $process = new Process([PHP_BINARY, base_path('tests/Fixtures/render-twig-content.php'), 'tied-events', '', 'inertia'], base_path(), ['APP_ENV' => 'local', 'DB_CONNECTION' => false, 'DB_DATABASE' => false, 'DB_URL' => false]);
        $process->mustRun();
        $data = json_decode($process->getOutput(), true, flags: JSON_THROW_ON_ERROR);
        $this->assertSame($data['expected'], $data['actual']);
        $this->assertCount(2, $data['pages']);
        foreach ($data['pages'] as $html) {
            $document = $this->document($html);
            foreach ($document->query('//nav[@aria-label="Pagination"]//a') as $link) {
                $this->assertStringContainsString(Showcase::host('inertia'), $link->getAttribute('href'));
            }
        }
    }

    public function test_out_of_range_listing_page_is_not_duplicated(): void
    {
        $base = rtrim(getenv('SHOWCASE_TEST_URL') ?: 'http://127.0.0.1', '/');
        $response = Http::withHeaders(['Host' => Showcase::host('inertia')])->get($base.'/news?page=999');
        $this->assertSame(404, $response->status());
    }

    #[DataProvider('nonSiteRequests')]
    public function test_site_ssr_never_dispatches_control_panel_or_other_renderer_pages(string $renderer, string $path): void
    {
        config(['inertia.ssr.enabled' => true]);
        $this->app->instance('request', Request::create(Showcase::url($renderer, $path)));
        $this->assertNull(app(Gateway::class)->dispatch(['component' => 'NotASiteComponent', 'props' => [], 'url' => $path, 'version' => null]));
    }

    public static function nonSiteRequests(): array
    {
        return [['inertia', 'admin/login'], ['twig', 'exhibitions']];
    }
}
