<?php

namespace Tests\Feature;

use App\Support\Showcase;
use Illuminate\Support\Facades\Http;
use PHPUnit\Framework\Attributes\Group;
use Tests\TestCase;

#[Group('showcase-live')]
class LandingRedirectTest extends TestCase
{
    public function test_the_apex_redirects_to_twig_and_preserves_paths_and_query_parameters(): void
    {
        if (! getenv('SHOWCASE_TEST_URL') && getenv('IS_DDEV_PROJECT') !== 'true') {
            $this->markTestSkipped('Run inside DDEV or set SHOWCASE_TEST_URL to the seeded showcase.');
        }

        $base = rtrim(getenv('SHOWCASE_TEST_URL') ?: 'http://127.0.0.1', '/');
        $client = Http::withHeaders(['Host' => Showcase::host('landing')])->withoutRedirecting();

        foreach (['/' => '', '/search?page=2&q=ceramics' => 'search?page=2&q=ceramics'] as $path => $destination) {
            $response = $client->get($base.$path);

            $this->assertSame(301, $response->status());
            $this->assertSame(Showcase::url('twig').$destination, $response->header('Location'));
        }
    }
}
