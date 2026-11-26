<?php

namespace Tests\Feature;

use App\Support\Showcase;
use Illuminate\Support\Facades\Http;
use PHPUnit\Framework\Attributes\Group;
use Tests\TestCase;

#[Group('showcase-live')]
class ExampleTest extends TestCase
{
    public function test_landing_page_links_to_all_renderers(): void
    {
        if (! getenv('SHOWCASE_TEST_URL') && getenv('IS_DDEV_PROJECT') !== 'true') {
            $this->markTestSkipped('Run inside DDEV or set SHOWCASE_TEST_URL to the seeded showcase.');
        }
        $base = rtrim(getenv('SHOWCASE_TEST_URL') ?: 'http://127.0.0.1', '/');
        $response = Http::withHeaders(['Host' => Showcase::host('landing')])->get($base.'/');
        $this->assertSame(200, $response->status());
        foreach (Showcase::renderers() as $renderer) {
            $this->assertStringContainsString($renderer['url'], $response->body());
        }
    }
}
