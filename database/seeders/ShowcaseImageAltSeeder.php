<?php

namespace Database\Seeders;

use CraftCms\Cms\Asset\Elements\Asset;
use CraftCms\Cms\Support\Facades\Elements;
use CraftCms\Cms\Support\Facades\Volumes;
use Illuminate\Database\Seeder;
use RuntimeException;

class ShowcaseImageAltSeeder extends Seeder
{
    public function run(): void
    {
        $volume = Volumes::getVolumeByHandle('images') ?? throw new RuntimeException('Run showcase:schema first.');
        $reviewed = require database_path('seeders/showcase/image-alt.php');
        $descriptions = [];
        foreach ($reviewed as $image) {
            $descriptions[str_replace('_', ' ', $image['title'])] = $image['alt'];
        }

        $matched = $updated = 0;
        foreach (Asset::find()->volumeId($volume->id)->all() as $asset) {
            $credit = (string) $asset->getFieldValue('credit');
            if (! preg_match('~\(https://commons\.wikimedia\.org/wiki/(File:.+)\)$~u', $credit, $source)) {
                continue;
            }

            $title = str_replace('_', ' ', rawurldecode($source[1]));
            if (! isset($descriptions[$title])) {
                continue;
            }

            $matched++;
            if ($asset->alt === $descriptions[$title]) {
                continue;
            }

            $asset->alt = $descriptions[$title];
            if (! Elements::saveElement($asset)) {
                throw new RuntimeException("Could not save alt text for {$asset->filename}: ".json_encode($asset->errors()->toArray()));
            }

            $updated++;
        }

        $this->command?->info("Matched {$matched} reviewed assets and updated {$updated}.");
    }
}
