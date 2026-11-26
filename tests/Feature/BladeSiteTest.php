<?php

namespace Tests\Feature;

use App\Support\Showcase;
use Illuminate\Http\Client\Response;
use Illuminate\Support\Facades\Http;
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\Attributes\Group;
use Symfony\Component\Process\Process;
use Tests\Concerns\ComparesRendererMarkup;
use Tests\TestCase;

#[Group('showcase-live')]
class BladeSiteTest extends TestCase
{
    use ComparesRendererMarkup;

    protected function setUp(): void
    {
        parent::setUp();
        if (! getenv('SHOWCASE_TEST_URL') && getenv('IS_DDEV_PROJECT') !== 'true') {
            $this->markTestSkipped('Run inside DDEV or set SHOWCASE_TEST_URL to the seeded showcase.');
        }
    }

    #[DataProvider('pages')]
    public function test_page_markup_and_content_match_twig(string $path): void
    {
        $this->assertPageParity($path);
    }

    private function assertPageParity(string $path): void
    {
        $twigResponse = $this->page('twig', $path);
        $bladeResponse = $this->page('blade', $path);
        $this->assertSame(200, $bladeResponse->status());
        $this->assertSame(200, $twigResponse->status());
        $this->assertStringNotContainsString('CRAFT-BLOCK', $bladeResponse->body());
        $twig = $this->document($twigResponse);
        $blade = $this->document($bladeResponse);
        $this->assertSame($this->visibleText($twig), $this->visibleText($blade), 'Visible page content must match: '.$path);
        $this->assertSame($this->structure($twig), $this->structure($blade), 'Main markup, classes and links must match after normalizing the renderer host.');
        $this->assertSame($twig->evaluate('string(//link[@rel="canonical"]/@href)'), $blade->evaluate('string(//link[@rel="canonical"]/@href)'));
        foreach (['description', 'robots', 'twitter:card'] as $name) {
            $this->assertSame($twig->evaluate('string(//meta[@name="'.$name.'"]/@content)'), $blade->evaluate('string(//meta[@name="'.$name.'"]/@content)'), $path.': '.$name);
        }
        foreach (['og:title', 'og:description', 'og:type', 'og:url', 'og:site_name', 'og:image', 'og:image:width', 'og:image:height', 'og:image:alt'] as $property) {
            $this->assertSame($this->normalizedValue($twig->evaluate('string(//meta[@property="'.$property.'"]/@content)')), $this->normalizedValue($blade->evaluate('string(//meta[@property="'.$property.'"]/@content)')), $path.': '.$property);
        }
        $this->assertSame($twig->evaluate('string(//title)'), $blade->evaluate('string(//title)'), $path.': title');
        $this->assertSame($twig->evaluate('string(/html/@lang)'), $blade->evaluate('string(/html/@lang)'), $path.': language');
        $this->assertSame(1, $blade->query('//nav[@aria-label="Renderer"]//a[@aria-current="page" and contains(@href,"blade.")]')->length);
        $this->assertSame(0, $blade->query('//main//a[starts-with(@href, "'.rtrim(Showcase::url('twig'), '/').'/")]')->length, 'Internal links must remain on Blade.');
    }

    public static function pages(): array
    {
        return array_map(fn (array $page): array => [$page[0]], TwigSiteTest::pages());
    }

    public function test_listing_rejects_pages_past_the_end(): void
    {
        $this->assertSame(404, $this->page('blade', '/exhibitions?page=999')->status());
    }

    public function test_all_other_seeded_public_routes_match_twig(): void
    {
        $paths = json_decode($this->fixture('routes', 'twig'), true, flags: JSON_THROW_ON_ERROR);
        $representatives = array_column(self::pages(), 0);
        foreach (array_diff($paths, $representatives) as $path) {
            $this->assertPageParity($path);
        }
    }

    #[DataProvider('searchStates')]
    public function test_search_states_and_pagination_match_twig(string $path): void
    {
        $this->assertPageParity($path);
    }

    public static function searchStates(): array
    {
        return [
            ['/search?q=ceramics'], ['/search?q=the&page=2'],
            ['/search?q=zzzz-no-such-museum-item'], ['/search?q[]=clay'],
            ['/search?q='.rawurlencode('"><script>alert(1)</script>')],
        ];
    }

    public function test_search_escapes_user_input_and_keeps_query_when_switching_renderer(): void
    {
        $input = '"><script>alert(1)</script>';
        $response = $this->page('blade', '/search?q='.rawurlencode($input));
        $document = $this->document($response);
        $this->assertStringNotContainsString('<script>alert(1)</script>', $response->body());
        $this->assertSame($input, $document->evaluate('string(//input[@name="q"]/@value)'));
        $this->assertSame('noindex, follow', $document->evaluate('string(//meta[@name="robots"]/@content)'));
        $this->assertStringContainsString('q=', $document->evaluate('string(//nav[@aria-label="Renderer"]//a[contains(@href,"twig.")]/@href)'));
    }

    #[DataProvider('builderScenarios')]
    public function test_all_nine_builder_blocks_preserve_order_and_markup(string $scenario): void
    {
        $twig = $this->document($this->fixture($scenario, 'twig'));
        $blade = $this->document($this->fixture($scenario, 'blade'));
        $this->assertSame($this->visibleText($twig), $this->visibleText($blade));
        $this->assertSame($this->structure($twig), $this->structure($blade));
        $this->assertSame(9, $blade->query('//main/section[.//*[contains(text(),"editorial")]]')->length);
    }

    public static function builderScenarios(): array
    {
        return [['home'], ['contact'], ['nested-contact']];
    }

    public function test_short_home_heading_is_preserved(): void
    {
        $document = $this->document($this->fixture('heading', 'blade', 'Welcome'));
        $this->assertSame('Welcome', trim($document->evaluate('string(//main//h1)')));
    }

    public function test_unlabelled_entry_booking_uses_the_twig_action_text(): void
    {
        $twig = $this->document($this->fixture('booking-link', 'twig'));
        $blade = $this->document($this->fixture('booking-link', 'blade'));
        $this->assertSame($this->visibleText($twig), $this->visibleText($blade));
        $this->assertSame($this->structure($twig), $this->structure($blade));
        $this->assertStringContainsString('Book your place', $this->visibleText($blade));
    }

    #[DataProvider('editorialLinkUrls')]
    public function test_editorial_links_remain_on_the_correct_host(string $suffix, bool $internal): void
    {
        $url = rtrim(Showcase::url('twig'), '/').$suffix;
        $document = $this->document($this->fixture('cta-link', 'blade', $url));
        $expected = $internal ? rtrim(Showcase::url('blade'), '/').$suffix : $url;
        $this->assertSame($expected, $document->evaluate('string(//main//a[starts-with(normalize-space(.), "Editorial action")]/@href)'));
    }

    public static function editorialLinkUrls(): array
    {
        return [
            'bare origin' => ['', true],
            'root query' => ['?ref=editorial', true],
            'root fragment' => ['#welcome', true],
            'page with suffix' => ['/visit?ref=editorial#hours', true],
            'different origin' => ['.example.com/visit', false],
        ];
    }

    public function test_topic_only_results_render_without_an_image_field(): void
    {
        $document = $this->document($this->fixture('topic-cards', 'blade'));
        $this->assertGreaterThan(0, $document->query('//main//article')->length);
        $this->assertSame(0, $document->query('//main//article//img')->length);
    }

    public function test_fixed_clock_event_pagination_and_cutoff(): void
    {
        foreach (['tied-events', 'upcoming-events'] as $scenario) {
            $data = json_decode($this->fixture($scenario, 'blade'), true, flags: JSON_THROW_ON_ERROR);
            $this->assertSame($data['expected'], $data['actual']);
            foreach ($data['pages'] as $html) {
                $document = $this->document($html);
                foreach ($document->query('//nav[@aria-label="Pagination"]//a') as $link) {
                    $this->assertStringContainsString(Showcase::host('blade'), $link->getAttribute('href'));
                }
            }
        }
    }

    public function test_missing_and_private_routes_render_blade_404s(): void
    {
        foreach (['/missing-page', '/index', '/_blade/home', '/_components/builder/block', '/search?q=the&page=999', '/topics/ceramics?page=999'] as $path) {
            $response = $this->page('blade', $path);
            $this->assertSame(404, $response->status(), $path);
            $document = $this->document($response);
            $this->assertSame('noindex, follow', $document->evaluate('string(//meta[@name="robots"]/@content)'));
            $this->assertStringContainsString('This page isn’t', $response->body());
            $this->assertSame(Showcase::url('blade'), $document->evaluate('string(//main//a/@href)'));
        }
    }

    #[DataProvider('errorCases')]
    public function test_infrastructure_errors_are_database_free_and_match_twig(int $status, array $env): void
    {
        $results = [];
        foreach (['twig', 'blade'] as $renderer) {
            $process = new Process([PHP_BINARY, base_path('tests/Fixtures/render-twig-error.php'), (string) $status, $renderer], base_path(), ['APP_ENV' => 'local', 'DB_CONNECTION' => false, 'DB_DATABASE' => false, 'DB_URL' => false, ...$env]);
            $process->mustRun();
            $result = json_decode($process->getOutput(), true, flags: JSON_THROW_ON_ERROR);
            $this->assertSame($status, $result['status']);
            $this->assertFalse($result['detailLeaked']);
            $this->assertFalse($result['lifecycleLeaked']);
            $results[] = $this->document($result['html']);
        }
        $this->assertSame($this->visibleText($results[0]), $this->visibleText($results[1]));
        $this->assertSame($this->structure($results[0]), $this->structure($results[1]));
    }

    public static function errorCases(): array
    {
        return [[500, []], [503, ['DB_HOST' => 'db.invalid']]];
    }

    private function fixture(string $scenario, string $renderer, string $heading = ''): string
    {
        $process = new Process([PHP_BINARY, base_path('tests/Fixtures/render-twig-content.php'), $scenario, $heading, $renderer], base_path(), ['APP_ENV' => 'local', 'DB_CONNECTION' => false, 'DB_DATABASE' => false, 'DB_URL' => false]);
        $process->mustRun();

        return $process->getOutput();
    }

    private function page(string $renderer, string $path): Response
    {
        $base = rtrim(getenv('SHOWCASE_TEST_URL') ?: 'http://127.0.0.1', '/');

        return Http::withHeaders(['Host' => Showcase::host($renderer)])->timeout(30)->get($base.$path);
    }
}
