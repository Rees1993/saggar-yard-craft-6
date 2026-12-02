<?php

namespace Tests\Feature;

use App\Support\Showcase;
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\Attributes\Group;
use Symfony\Component\Process\Process;
use Tests\TestCase;

#[Group('showcase-live')]
class LivePreviewTest extends TestCase
{
    public function test_new_saved_drafts_and_unpublished_canonicals_use_native_preview_scopes(): void
    {
        if (getenv('IS_DDEV_PROJECT') !== 'true') {
            $this->markTestSkipped('Run inside DDEV against the seeded showcase.');
        }
        $process = new Process([PHP_BINARY, base_path('tests/Fixtures/unpublished-preview.php')], base_path(), ['APP_ENV' => 'local', 'DB_CONNECTION' => false, 'DB_DATABASE' => false, 'DB_URL' => false]);
        $process->setTimeout(180)->mustRun();
        $result = json_decode($process->getOutput(), true, flags: JSON_THROW_ON_ERROR);
        foreach (['newDraft', 'unpublishedCanonical'] as $scenario) {
            foreach (['twig', 'blade', 'inertia', 'headless'] as $renderer) {
                $case = $result[$scenario][$renderer];
                $this->assertSame(200, $case['status'], $scenario.': '.$renderer);
                $this->assertTrue($case['draft'], $scenario.': '.$renderer);
                $this->assertSame(404, $case['ordinaryStatus']);
                $this->assertFalse($case['ordinaryDraft']);
            }
        }
    }

    #[DataProvider('previewPages')]
    public function test_native_preview_tokens_substitute_drafts_on_every_renderer(string $page): void
    {
        if (getenv('IS_DDEV_PROJECT') !== 'true') {
            $this->markTestSkipped('Run inside DDEV against the seeded showcase.');
        }
        $process = new Process([PHP_BINARY, base_path('tests/Fixtures/live-preview.php'), $page], base_path(), ['APP_ENV' => 'local', 'DB_CONNECTION' => false, 'DB_DATABASE' => false, 'DB_URL' => false]);
        $process->setTimeout(180)->mustRun();
        $result = json_decode($process->getOutput(), true, flags: JSON_THROW_ON_ERROR);
        foreach (['twig', 'blade', 'inertia', 'headless'] as $renderer) {
            $this->assertSame(200, $result[$renderer]['status'], $renderer);
            $this->assertTrue($result[$renderer]['draft'], $renderer.' must render the draft.');
            $this->assertSame(200, $result[$renderer]['ordinaryStatus']);
            $this->assertFalse($result[$renderer]['ordinaryDraft']);
            $this->assertFalse($result[$renderer]['invalidDraft']);
            $this->assertTrue($result[$renderer]['canonical']);
            $this->assertTrue($result[$renderer]['updated'], $renderer.' must refresh with the saved draft.');
        }
        $this->assertSame(302, $result['cp']['status']);
        $this->assertFalse($result['cp']['draft']);
        $this->assertSame(['Twig', 'Blade', 'Inertia', 'Headless'], array_column($result['targets'], 'label'));
        foreach (['twig', 'blade', 'inertia', 'headless'] as $index => $renderer) {
            $this->assertSame(rtrim(Showcase::url($renderer), '/'), rtrim($result['homeTargets'][$index]['url'], '/'));
        }
    }

    public static function previewPages(): array
    {
        return [['about'], ['home']];
    }
}
