<?php

namespace App\Console\Commands\Showcase;

use CraftCms\Cms\Section\Sections;
use Illuminate\Console\Command;
use RuntimeException;

class PreviewTargetsCommand extends Command
{
    protected $signature = 'showcase:preview-targets';

    protected $description = 'Configure native Craft preview targets for each public showcase section.';

    /** @return list<array{label: string, urlFormat: string, refresh: bool}> */
    public static function targets(): array
    {
        return [
            ['label' => 'Twig', 'urlFormat' => '{url}', 'refresh' => true],
            ['label' => 'Blade', 'urlFormat' => '$BLADE_URL/{canonical.uri == "__home__" ? "" : canonical.uri}', 'refresh' => true],
            ['label' => 'Inertia', 'urlFormat' => '$INERTIA_URL/{canonical.uri == "__home__" ? "" : canonical.uri}', 'refresh' => true],
            ['label' => 'Headless', 'urlFormat' => '$HEADLESS_URL/{canonical.uri == "__home__" ? "" : canonical.uri}', 'refresh' => true],
        ];
    }

    public function handle(Sections $sections): int
    {
        foreach (['home', 'exhibitions', 'events', 'news', 'artists', 'pages', 'topics'] as $handle) {
            $section = $sections->getSectionByHandle($handle);
            if (! $section) {
                throw new RuntimeException("Missing section: $handle. Run showcase:schema first.");
            }
            if ($section->previewTargets === self::targets()) {
                continue;
            }
            $section->previewTargets = self::targets();
            if (! $sections->saveSection($section)) {
                throw new RuntimeException("Could not save preview targets for $handle.");
            }
        }
        $this->components->info('Native preview targets configured for all seven public sections.');

        return self::SUCCESS;
    }
}
