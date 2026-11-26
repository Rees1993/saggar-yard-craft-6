<?php

namespace Tests\Feature;

use App\Support\Showcase;
use Tests\TestCase;

class ShowcaseCorsTest extends TestCase
{
    public function test_headless_can_preflight_graphql_without_credentials_or_schema_overrides(): void
    {
        $response = $this->options(Showcase::url('twig', 'api'), headers: [
            'Origin' => rtrim(Showcase::url('headless'), '/'),
            'Access-Control-Request-Method' => 'POST',
            'Access-Control-Request-Headers' => 'authorization,content-type,x-craft-gql-schema',
        ]);
        $response->assertSuccessful()->assertHeader('Access-Control-Allow-Origin', rtrim(Showcase::url('headless'), '/'));
        $response->assertHeaderMissing('Access-Control-Allow-Credentials');
        $this->assertStringNotContainsString('x-craft-gql-schema', strtolower($response->headers->get('Access-Control-Allow-Headers')));
    }

    public function test_other_origins_cannot_read_graphql_responses(): void
    {
        $this->options(Showcase::url('twig', 'api'), headers: [
            'Origin' => 'https://untrusted.example',
            'Access-Control-Request-Method' => 'POST',
        ])->assertHeader('Access-Control-Allow-Origin', rtrim(Showcase::url('headless'), '/'));
        // A fixed, different origin fails the browser's CORS check; it is never reflected.
    }
}
