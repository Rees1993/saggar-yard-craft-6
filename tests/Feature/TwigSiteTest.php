<?php

namespace Tests\Feature;

use DOMDocument;
use DOMXPath;
use Illuminate\Http\Client\Response;
use Illuminate\Support\Facades\Http;
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\Attributes\Group;
use Symfony\Component\Process\Process;
use Tests\TestCase;

/**
 * Integration checks against the running, seeded DDEV showcase.
 * Content fixtures render in memory; the tied-date fixture rolls back its database transaction.
 * Inside DDEV (`ddev composer test`) they run against http://127.0.0.1 automatically; elsewhere set
 * SHOWCASE_TEST_URL to a running, seeded showcase (`showcase:seed --fresh`), or they are skipped.
 */
#[Group('showcase-live')]
class TwigSiteTest extends TestCase
{
    protected function setUp(): void
    {
        parent::setUp();

        if (! self::baseUrl()) {
            $this->markTestSkipped('Set SHOWCASE_TEST_URL (or run inside DDEV) to test the running seeded showcase.');
        }
    }

    #[DataProvider('pages')]
    public function test_renders_public_pages_with_real_content(string $path, string $heading): void
    {
        $response = $this->page($path);

        $this->assertSame(200, $response->status());
        $document = $this->document($response);
        $this->assertSame($heading, trim($document->evaluate('string(//main//h1)')));
        $this->assertSame(1, $document->query('//main')->length);
        $this->assertStringNotContainsString('Phase 1:', $response->body());
        $this->assertStringNotContainsString('CRAFT-BLOCK', $response->body());
    }

    public static function pages(): array
    {
        return [
            'home' => ['/', 'A museum of making.'],
            'exhibitions' => ['/exhibitions', 'Exhibitions'],
            'events' => ['/events', 'Events & workshops'],
            'journal' => ['/news', 'Journal'],
            'exhibition' => ['/exhibitions/fire-and-form', 'Fire & Form'],
            'film and gallery' => ['/exhibitions/liquid-light', 'Liquid Light'],
            'event' => ['/events/kiln-side-tour', 'Kiln-side Tour'],
            'artist' => ['/artists/mara-ellison', 'Mara Ellison'],
            'about' => ['/about', 'About'],
            'nested page' => ['/about/history', 'Our History'],
            'visit' => ['/visit', 'Visit'],
            'contact' => ['/contact', 'Contact'],
            'topic' => ['/topics/ceramics', 'Ceramics'],
            'search' => ['/search', 'Search'],
            'credits' => ['/credits', 'Photography & credits'],
        ];
    }

    public function test_homepage_has_the_museum_subtitle_in_the_hero_and_metadata(): void
    {
        $response = $this->page('/');
        $document = $this->document($response);
        $subtitle = 'A museum of ceramics and making';

        $this->assertSame(200, $response->status());
        $this->assertSame($subtitle, $document->evaluate('string((//section[@data-poster]//h1/following-sibling::div)[1]/p)'));
        $this->assertSame($subtitle, $document->evaluate('string(//meta[@name="description"]/@content)'));
        $this->assertSame('The Saggar Yard', $document->evaluate('string(//meta[@property="og:site_name"]/@content)'));
    }

    public function test_returns_a_useful_404_for_missing_and_private_template_paths(): void
    {
        foreach (['/this-page-does-not-exist', '/_twig/_partials/card', '/_twig/entries/home'] as $path) {
            $response = $this->page($path);

            $this->assertSame(404, $response->status(), $path);
            $this->assertStringContainsString('This page isn’t', $response->body());
            $this->assertSame('noindex, follow', $this->document($response)->evaluate('string(//meta[@name="robots"]/@content)'));
        }
    }

    public function test_pagination_changes_results_and_preserves_search_terms(): void
    {
        $fixture = json_decode($this->renderContentFixture('tied-events'), true, flags: JSON_THROW_ON_ERROR);
        $first = $this->document($fixture['pages'][0]);
        $second = $this->document($fixture['pages'][1]);

        $this->assertSame(6, $first->query('//article')->length);
        $this->assertNotSame($first->evaluate('string((//article)[1]//h2)'), $second->evaluate('string((//article)[1]//h2)'));
        $this->assertSame(2, $second->query('//article')->length);
        $this->assertSame('2', $second->evaluate('string(//nav[@aria-label="Pagination"]//a[@aria-current="page"])'));

        $search = $this->document($this->page('/search?q=the'));
        $this->assertGreaterThan(0, $search->query('//article')->length);
        $this->assertStringContainsString('q=the', $search->evaluate('string(//a[@rel="next"]/@href)'));
    }

    public function test_search_handles_empty_missing_and_malformed_queries_and_escapes_input(): void
    {
        $empty = $this->page('/search');
        $missing = $this->page('/search?q=zzzz-no-such-museum-item');
        $malformed = $this->page('/search?q[]=clay');
        $injection = $this->page('/search?q='.rawurlencode('"><script>alert(1)</script>'));

        $this->assertSame(200, $empty->status());
        $this->assertStringContainsString('Enter a word or phrase', $empty->body());
        $this->assertSame(200, $missing->status());
        $this->assertStringContainsString('No matches yet', $missing->body());
        $this->assertSame(200, $malformed->status());
        $this->assertStringContainsString('Enter a word or phrase', $malformed->body());
        $this->assertSame(200, $injection->status());
        $this->assertSame('"><script>alert(1)</script>', $this->document($injection)->evaluate('string(//input[@name="q"]/@value)'));
        $this->assertStringNotContainsString('<script>alert(1)</script>', $injection->body());
    }

    public function test_entry_metadata_and_relations_describe_the_current_page(): void
    {
        $document = $this->document($this->page('/exhibitions/fire-and-form'));

        $this->assertSame('Fire & Form · The Saggar Yard', $document->evaluate('string(//title)'));
        $this->assertSame('https://twig.saggar-yard-craft-6.ddev.site/exhibitions/fire-and-form', $document->evaluate('string(//link[@rel="canonical"]/@href)'));
        $this->assertNotSame('', $document->evaluate('string(//meta[@name="description"]/@content)'));
        $this->assertNotSame('', $document->evaluate('string(//meta[@property="og:image"]/@content)'));
        $this->assertStringContainsString('Meet the makers', $document->evaluate('string(//main)'));
        $this->assertStringContainsString('Alongside the exhibition', $document->evaluate('string(//main)'));
    }

    public function test_visit_renders_hours_and_a_map_and_markdown_renders_as_html(): void
    {
        $visit = $this->document($this->page('/visit'));
        $artist = $this->document($this->page('/artists/mara-ellison'));

        $this->assertSame(3, $visit->query('//table/tbody/tr')->length);
        $this->assertSame(1, $visit->query('//main//*[@data-museum-map and @role="region"]')->length);
        $this->assertStringContainsString('openstreetmap.org', $visit->evaluate('string(//main//a[contains(., "Get directions")]/@href)'));
        $this->assertSame('slow by design', $artist->evaluate('string(//main//strong)'));
    }

    public function test_images_use_the_shared_responsive_transform_contract(): void
    {
        $document = $this->document($this->page('/'));
        $srcset = $document->evaluate('string((//main//img)[1]/@srcset)');

        // Every renderer requests the same widths (config/showcase.php `images`).
        foreach (config('showcase.images.widths') as $width) {
            $this->assertStringContainsString(" {$width}w", $srcset);
        }
        $this->assertMatchesRegularExpression('~(/storage/|/actions/assets/generate-transform)~', $document->evaluate('string((//main//img)[1]/@src)'));
        $this->assertSame('high', $document->evaluate('string((//main//img)[1]/@fetchpriority)'));
        $this->assertStringContainsString("background-image: url('data:image/png;base64,", $document->evaluate('string((//main//img)[1]/@style)'));
        $this->assertStringContainsString('object-position: 50% 50%', $document->evaluate('string((//main//img)[1]/@style)'));
    }

    #[DataProvider('errorStatuses')]
    public function test_renders_branded_error_pages_without_internal_details(int $status, string $heading, array $env): void
    {
        $process = new Process(
            [PHP_BINARY, base_path('tests/Fixtures/render-twig-error.php'), (string) $status],
            base_path(),
            ['APP_ENV' => 'local', 'DB_CONNECTION' => false, 'DB_DATABASE' => false, 'DB_URL' => false, ...$env],
        );
        $process->mustRun();
        $result = json_decode($process->getOutput(), true, flags: JSON_THROW_ON_ERROR);

        $this->assertSame($status, $result['status']);
        $this->assertSame($heading, $result['heading']);
        $this->assertFalse($result['detailLeaked']);
        $this->assertFalse($result['lifecycleLeaked']);
    }

    public static function errorStatuses(): array
    {
        return [
            'server error' => [500, 'Something went wrong.', []],
            // An unreachable database makes Craft answer 503; the page must render without it.
            'database down' => [503, 'Back in the workshop.', ['DB_HOST' => 'db.invalid']],
        ];
    }

    #[DataProvider('builderPages')]
    public function test_renders_all_editorial_blocks_in_order(string $scenario): void
    {
        $html = $this->renderContentFixture($scenario);
        $markers = [
            'First editorial block', 'Second editorial quote', 'Third editorial gallery',
            'Fourth editorial CTA', 'Fifth editorial image', 'Sixth editorial film',
            'Seventh editorial selection', 'Eighth editorial location', 'Ninth editorial hours',
        ];
        $sections = $this->document($html)->query('//main/section');
        $previousPosition = -1;

        foreach ($markers as $marker) {
            $matchingPositions = [];
            foreach ($sections as $index => $section) {
                if (str_contains($section->ownerDocument->saveHTML($section), $marker)) {
                    $matchingPositions[] = $index;
                }
            }
            $this->assertCount(1, $matchingPositions, $scenario.' must render '.$marker.' exactly once');
            $this->assertGreaterThan($previousPosition, $matchingPositions[0], $scenario.' reordered '.$marker);
            $previousPosition = $matchingPositions[0];
        }
        if ($scenario !== 'home') {
            $this->assertStringContainsString('Email the museum', $html);
        }
    }

    public static function builderPages(): array
    {
        return ['home' => ['home'], 'contact' => ['contact'], 'nested contact' => ['nested-contact']];
    }

    public function test_paginated_events_with_the_same_date_use_id_order_without_duplicates(): void
    {
        $result = json_decode($this->renderContentFixture('tied-events'), true, flags: JSON_THROW_ON_ERROR);

        $this->assertCount(8, $result['actual']);
        $this->assertSame($result['expected'], $result['actual']);
        $this->assertCount(8, array_unique($result['actual']));
    }

    #[DataProvider('headings')]
    public function test_preserves_short_editorial_headings(string $heading): void
    {
        $document = $this->document($this->renderContentFixture('heading', $heading));
        $actual = preg_replace('/\s+/u', ' ', trim($document->evaluate('string(//main//h1)')));

        $this->assertSame($heading, $actual);
    }

    public static function headings(): array
    {
        return [['Welcome'], ['Craft matters']];
    }

    public function test_upcoming_events_exclude_start_times_earlier_today(): void
    {
        $fixture = json_decode($this->renderContentFixture('upcoming-events'), true, flags: JSON_THROW_ON_ERROR);

        $this->assertSame($fixture['expected'], $fixture['actual']);
    }

    private function renderContentFixture(string $scenario, string $heading = ''): string
    {
        $process = new Process(
            [PHP_BINARY, base_path('tests/Fixtures/render-twig-content.php'), $scenario, $heading],
            base_path(),
            ['APP_ENV' => 'local', 'DB_CONNECTION' => false, 'DB_DATABASE' => false, 'DB_URL' => false],
        );
        $process->mustRun();

        return $process->getOutput();
    }

    private function page(string $path): Response
    {
        return Http::withHeaders(['Host' => 'twig.saggar-yard-craft-6.ddev.site'])
            ->timeout(30)
            ->get(self::baseUrl().$path);
    }

    private static function baseUrl(): ?string
    {
        $url = getenv('SHOWCASE_TEST_URL') ?: (getenv('IS_DDEV_PROJECT') === 'true' ? 'http://127.0.0.1' : null);

        return $url ? rtrim($url, '/') : null;
    }

    private function document(Response|string $response): DOMXPath
    {
        $document = new DOMDocument;
        $previous = libxml_use_internal_errors(true);
        $document->loadHTML('<?xml encoding="utf-8" ?>'.($response instanceof Response ? $response->body() : $response));
        libxml_clear_errors();
        libxml_use_internal_errors($previous);

        return new DOMXPath($document);
    }
}
