<?php

namespace Tests\Unit;

use App\Support\ShowcaseMetrics;
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\TestCase;

class ShowcaseMetricsTest extends TestCase
{
    private const array RENDERERS = ['twig', 'blade', 'inertia', 'headless'];

    private function metrics(): array
    {
        return json_decode(file_get_contents(__DIR__.'/../../docs/phase6-metrics.json'), true, flags: JSON_THROW_ON_ERROR);
    }

    public function test_complete_committed_report_is_eligible(): void
    {
        $this->assertTrue(ShowcaseMetrics::eligible($this->metrics(), self::RENDERERS));
    }

    #[DataProvider('invalidReports')]
    public function test_incomplete_or_failed_reports_are_hidden(string $problem): void
    {
        $metrics = $this->metrics();
        switch ($problem) {
            case 'partial': unset($metrics['renderers']['headless']);
                break;
            case 'errors': $metrics['errors'][] = ['renderer' => 'headless', 'stage' => 'performance'];
                break;
            case 'development': $metrics['mode'] = 'dev';
                break;
            case 'null metric': $metrics['renderers']['twig']['lcpMs']['median'] = null;
                break;
            case 'infinite metric': $metrics['renderers']['twig']['cls']['median'] = INF;
                break;
            case 'negative metric': $metrics['renderers']['twig']['ttfbMs']['median'] = -1;
                break;
            case 'missing payload': unset($metrics['renderers']['twig']['htmlBytes']['gzip']);
                break;
            case 'missing metadata': unset($metrics['conditions']['viewport']['width']);
                break;
            case 'invalid date': $metrics['generatedAt'] = 'not a date';
                break;
            case 'invalid samples': $metrics['conditions']['samples'] = 0;
                break;
            case 'missing runs': $metrics['renderers']['twig']['runs'] = [];
                break;
            case 'missing run metric': unset($metrics['renderers']['twig']['runs'][0]['lcpMs']);
                break;
            case 'failed run': $metrics['renderers']['twig']['runs'][0]['httpStatus'] = 503;
                break;
            case 'development run': $metrics['renderers']['twig']['runs'][0]['devAssets'] = true;
                break;
            case 'unexpected renderer': $metrics['renderers']['unknown'] = $metrics['renderers']['twig'];
                break;
        }

        $this->assertFalse(ShowcaseMetrics::eligible($metrics, self::RENDERERS));
    }

    public static function invalidReports(): array
    {
        return array_map(fn ($problem) => [$problem], ['partial', 'errors', 'development', 'null metric', 'infinite metric', 'negative metric', 'missing payload', 'missing metadata', 'invalid date', 'invalid samples', 'missing runs', 'missing run metric', 'failed run', 'development run', 'unexpected renderer']);
    }

    public function test_loading_a_malformed_report_does_not_break_the_landing_page(): void
    {
        $path = tempnam(sys_get_temp_dir(), 'showcase-metrics-');
        try {
            file_put_contents($path, '{invalid JSON');
            $this->assertNull(ShowcaseMetrics::load($path, self::RENDERERS));
            file_put_contents($path, json_encode($this->metrics(), JSON_THROW_ON_ERROR));
            $this->assertSame($this->metrics(), ShowcaseMetrics::load($path, self::RENDERERS));
            $partial = $this->metrics();
            unset($partial['renderers']['headless']);
            file_put_contents($path, json_encode($partial, JSON_THROW_ON_ERROR));
            $this->assertNull(ShowcaseMetrics::load($path, self::RENDERERS));
        } finally {
            unlink($path);
        }
        $this->assertNull(ShowcaseMetrics::load($path, self::RENDERERS));
    }
}
