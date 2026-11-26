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
class HeadlessSiteTest extends TestCase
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
        $headlessResponse = $this->page('headless', $path);
        $this->assertSame(200, $headlessResponse->status());
        $this->assertSame(200, $twigResponse->status());
        $this->assertStringNotContainsString('CRAFT-BLOCK', $headlessResponse->body());
        $twig = $this->document($twigResponse);
        $headless = $this->document($headlessResponse);
        $this->assertSame($this->visibleText($twig), $this->visibleText($headless), 'Visible page content must match: '.$path);
        $this->assertSame($this->structure($twig), $this->structure($headless), 'Main markup, classes and links must match after normalizing the renderer host.');
        $this->assertSame($twig->evaluate('string(//link[@rel="canonical"]/@href)'), $headless->evaluate('string(//link[@rel="canonical"]/@href)'));
        foreach (['description', 'robots', 'twitter:card'] as $name) {
            $this->assertSame($twig->evaluate('string(//meta[@name="'.$name.'"]/@content)'), $headless->evaluate('string(//meta[@name="'.$name.'"]/@content)'), $path.': '.$name);
        }
        foreach (['og:title', 'og:description', 'og:type', 'og:url', 'og:site_name', 'og:image', 'og:image:width', 'og:image:height', 'og:image:alt'] as $property) {
            $this->assertSame($this->normalizedValue($twig->evaluate('string(//meta[@property="'.$property.'"]/@content)')), $this->normalizedValue($headless->evaluate('string(//meta[@property="'.$property.'"]/@content)')), $path.': '.$property);
        }
        $this->assertSame($twig->evaluate('string(//title)'), $headless->evaluate('string(//title)'), $path.': title');
        $this->assertSame($twig->evaluate('string(/html/@lang)'), $headless->evaluate('string(/html/@lang)'), $path.': language');
        $this->assertSame(1, $headless->query('//nav[@aria-label="Renderer"]//a[@aria-current="page" and contains(@href,"headless.")]')->length);
        $this->assertSame(0, $headless->query('//main//a[starts-with(@href, "'.rtrim(Showcase::url('twig'), '/').'/")]')->length, 'Internal links must remain on Headless.');
    }

    public static function pages(): array
    {
        return array_map(fn (array $page): array => [$page[0]], TwigSiteTest::pages());
    }

    public function test_all_remaining_public_routes_match_twig(): void
    {
        $process = new Process([PHP_BINARY, base_path('tests/Fixtures/render-twig-content.php'), 'routes', '', 'twig'], base_path(), ['APP_ENV' => 'local', 'DB_CONNECTION' => false, 'DB_DATABASE' => false, 'DB_URL' => false]);
        $process->mustRun();
        $paths = json_decode($process->getOutput(), true, flags: JSON_THROW_ON_ERROR);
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
        return [...BladeSiteTest::searchStates(), ['/search?q=123'], ['/search?q=null'], ['/search?q=false'], ['/search?q='.rawurlencode('"clay"')], ['/search?q='.rawurlencode('["clay"]')]];
    }

    #[DataProvider('edgePaths')]
    public function test_edge_status_codes_match_twig(string $path): void
    {
        $this->assertSame($this->page('twig', $path)->status(), $this->page('headless', $path)->status(), $path);
    }

    public static function edgePaths(): array
    {
        return [['/missing-page'], ['/exhibitions?page=999'], ['/events?page=abc'], ['/events?page=0'], ['/events?page[]=2'], ['/search?q[]=clay'], ['/EXHIBITIONS'], ['/exhibitions/']];
    }

    public function test_server_html_has_no_cookies_or_graphql_credentials(): void
    {
        $response = $this->page('headless', '/');
        $this->assertSame(200, $response->status());
        $this->assertSame('', $response->header('Set-Cookie'));
        $this->assertStringNotContainsString('GRAPHQL_TOKEN', $response->body());
        $this->assertStringNotContainsString('Bearer ', $response->body());
        $this->assertStringNotContainsString('http://localhost/api', $response->body());
    }

    public function test_missing_page_content_and_metadata_match_twig(): void
    {
        $twig = $this->document($this->page('twig', '/missing-page'));
        $headless = $this->document($this->page('headless', '/missing-page'));
        $this->assertSame($this->visibleText($twig), $this->visibleText($headless));
        $this->assertSame($this->structure($twig), $this->structure($headless));
        $this->assertSame($twig->evaluate('string(//title)'), $headless->evaluate('string(//title)'));
        $this->assertSame('noindex, follow', $headless->evaluate('string(//meta[@name="robots"]/@content)'));
        $this->assertSame(1, $headless->query('//title')->length);
    }

    public function test_header_and_footer_match_twig(): void
    {
        $twig = $this->document($this->page('twig', '/'));
        $headless = $this->document($this->page('headless', '/'));
        $links = fn (\DOMXPath $page, string $path): array => array_map(
            fn (\DOMElement $link): array => [trim($link->textContent), $this->normalizedValue($link->getAttribute('href'))],
            iterator_to_array($page->query($path)),
        );
        $footer = function (\DOMXPath $page): \DOMXPath {
            $element = $page->query('//body/footer')->item(0);
            $this->assertNotNull($element);

            return $this->document('<main>'.$element->ownerDocument->saveHTML($element).'</main>');
        };

        $this->assertSame($twig->evaluate('string(//body/@class)'), $headless->evaluate('string(//body/@class)'), 'The body must retain Twig’s modal scroll lock.');
        $this->assertSame($links($twig, '//body/header//a[not(ancestor::nav)]'), $links($headless, '//body/header//a[not(ancestor::nav)]'));
        $standardMenu = '//body/header//nav[@aria-label="Main navigation"]//a';
        $this->assertSame($links($twig, $standardMenu), $links($headless, $standardMenu));
        $this->assertSame($links($twig, $standardMenu), $links($headless, '//body/header//details[not(@open)]//nav//a'));
        $dialogMenu = '//dialog[@id="mobile-menu"]//nav//a';
        $this->assertSame($links($twig, $dialogMenu), $links($headless, $dialogMenu));
        $this->assertSame('mobile-menu', $headless->evaluate('string(//body/header//button[@data-menu-toggle]/@aria-controls)'));
        $this->assertSame($this->visibleText($footer($twig)), $this->visibleText($footer($headless)));
        $this->assertSame($this->structure($footer($twig)), $this->structure($footer($headless)));
    }

    #[DataProvider('builderScenarios')]
    public function test_all_builder_blocks_match_twig_through_the_native_graphql_schema(string $scenario): void
    {
        $fixture = new Process([PHP_BINARY, base_path('tests/Fixtures/render-twig-content.php'), $scenario, 'fixture', 'headless'], base_path(), ['APP_ENV' => 'local', 'DB_CONNECTION' => false, 'DB_DATABASE' => false, 'DB_URL' => false]);
        $fixture->mustRun();
        $data = json_decode($fixture->getOutput(), true, flags: JSON_THROW_ON_ERROR);
        $render = new Process(['node', 'scripts/render-builder.mjs'], base_path('headless'));
        $render->setInput(json_encode($data, JSON_THROW_ON_ERROR));
        $render->mustRun();
        $twig = $this->document($data['twig']);
        $sections = $twig->query('//main/section[.//*[contains(text(),"editorial")]]');
        $this->assertSame(9, $sections->length);
        $expected = '<main>';
        foreach ($sections as $section) {
            $expected .= $section->ownerDocument->saveHTML($section);
        }
        $expected = $this->document($expected.'</main>');
        $headless = $this->document($render->getOutput());
        $this->assertSame(0, $headless->query('//main//a[starts-with(@href, "'.rtrim(Showcase::url('twig'), '/').'/")]')->length, 'Markdown page links must remain on Headless.');
        $this->assertSame($this->visibleText($expected), $this->visibleText($headless));
        $this->assertSame($this->structure($expected), $this->structure($headless));
    }

    public static function builderScenarios(): array
    {
        return [['home'], ['contact'], ['nested-contact']];
    }

    public function test_portable_markdown_links_work_without_renderer_specific_rewriting(): void
    {
        foreach (['twig', 'blade', 'inertia', 'headless'] as $renderer) {
            $fixture = new Process([PHP_BINARY, base_path('tests/Fixtures/render-twig-content.php'), 'portable-links', 'fixture', $renderer], base_path(), ['APP_ENV' => 'local', 'DB_CONNECTION' => false, 'DB_DATABASE' => false, 'DB_URL' => false]);
            $fixture->mustRun();
            $html = $fixture->getOutput();
            if ($renderer === 'headless') {
                $render = new Process(['node', 'scripts/render-builder.mjs'], base_path('headless'));
                $render->setInput($html);
                $render->mustRun();
                $html = $render->getOutput();
            }
            $document = $this->document($html);
            foreach (['Plain' => '/visit', 'Reference' => '/visit', 'External' => 'https://outside.example/story', 'Absolute' => Showcase::url('twig', 'visit')] as $label => $url) {
                $this->assertSame($url, $document->evaluate('string(//main//a[text()="'.$label.'"]/@href)'), $renderer.': '.$label);
            }
        }
    }

    private function page(string $renderer, string $path): Response
    {
        $base = $renderer === 'headless' ? (getenv('SHOWCASE_HEADLESS_TEST_URL') ?: getenv('SHOWCASE_TEST_URL')) : getenv('SHOWCASE_TEST_URL');

        return Http::withHeaders(['Host' => Showcase::host($renderer)])->timeout(30)->get(rtrim($base ?: 'http://127.0.0.1', '/').$path);
    }
}
