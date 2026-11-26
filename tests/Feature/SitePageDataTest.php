<?php

namespace Tests\Feature;

use PHPUnit\Framework\Attributes\Group;
use Symfony\Component\Process\Process;
use Tests\TestCase;

#[Group('showcase-live')]
class SitePageDataTest extends TestCase
{
    public function test_credits_cache_invalidates_on_edits_and_never_stores_preview_values_and_builder_queries_stay_bounded(): void
    {
        if (getenv('IS_DDEV_PROJECT') !== 'true') {
            $this->markTestSkipped('Run inside DDEV against the seeded showcase.');
        }
        $process = new Process([PHP_BINARY, base_path('tests/Fixtures/site-data-regressions.php')], base_path(), [
            'APP_ENV' => 'local', 'DB_CONNECTION' => false, 'DB_DATABASE' => false, 'DB_URL' => false,
        ]);
        $process->setTimeout(120)->mustRun();
        $result = json_decode($process->getOutput(), true, flags: JSON_THROW_ON_ERROR);

        $this->assertTrue($result['cache']['same']);
        $this->assertLessThan($result['cache']['cold'], $result['cache']['warm'], 'Repeated credits requests must avoid the asset and film queries.');
        $this->assertTrue($result['updatedCredit']);
        $this->assertTrue($result['updatedFilm']);
        $this->assertTrue($result['previewCredit']);
        $this->assertGreaterThan($result['cache']['warm'], $result['previewQueries']);
        $this->assertTrue($result['tokenCredit']);
        $this->assertGreaterThan($result['cache']['warm'], $result['tokenQueries']);
        $this->assertTrue($result['previewIsolated']);
        foreach ([2, 8] as $count) {
            $this->assertSame(3 * $count, $result['builder'][$count]['count']);
            $this->assertSame($count, $result['builder'][$count]['images']);
            $this->assertSame($count, $result['builder'][$count]['related']);
            $this->assertSame($count, $result['builder'][$count]['singleImages']);
            $this->assertSame(array_map(fn ($i) => 'Gallery '.$i, range(1, $count)), $result['builder'][$count]['galleries']);
        }
        $this->assertTrue($result['builderPreview']);
        $this->assertTrue($result['builderPreviewIsolated']);
        $this->assertLessThanOrEqual($result['builder'][2]['queries'], $result['builder'][8]['queries'], 'Adding galleries and related blocks must not add per-block queries.');
    }
}
