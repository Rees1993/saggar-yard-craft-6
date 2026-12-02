<?php

namespace Database\Seeders;

use CraftCms\Cms\Entry\Elements\Entry;
use CraftCms\Cms\Support\Facades\Elements;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use RuntimeException;

class ShowcaseBrandSeeder extends Seeder
{
    private const REPLACEMENTS = [
        'The Kiln House' => 'The Saggar Yard',
        'thekilnhouse.example' => 'thesaggaryard.example',
    ];

    public function run(): void
    {
        DB::transaction(function (): void {
            $home = Entry::find()->section('home')->one()
                ?? throw new RuntimeException('Seed the showcase content first.');
            $settings = Entry::find()->section('siteSettings')->one()
                ?? throw new RuntimeException('Seed the showcase settings first.');
            $content = require database_path('seeders/showcase/content.php');

            $eyebrow = (string) $home->getFieldValue('eyebrow');
            $homeFields = [
                'eyebrow' => $eyebrow === 'Stoke-on-Trent · Since 1846'
                    ? $content['home']['eyebrow']
                    : strtr($eyebrow, self::REPLACEMENTS),
            ];
            if ($home->getFieldValue('summary') === 'A museum of making in the heart of the Potteries. See it made, learn to make it, take it home.') {
                $homeFields['summary'] = $content['home']['summary'];
            }
            if ($home->getFieldValue('heading') === 'The Saggar Yard') {
                $homeFields['heading'] = $content['home']['heading'];
            }
            $this->updateFields($home, $homeFields);
            $this->renameFields($settings, ['summary', 'contactEmail']);

            foreach (Entry::find()->section(['home', 'pages'])->status(null)->all() as $page) {
                foreach ($page->getFieldValue('pageBuilder')->all() as $block) {
                    match ($block->type->handle) {
                        'textBlock' => $this->renameFields($block, ['body']),
                        'mapBlock' => $this->renameFields($block, ['locationName']),
                        default => null,
                    };
                }
            }

            $article = Entry::find()->section('news')->slug('carbon-literate')->status(null)->one();
            if ($article && ($title = strtr($article->title, self::REPLACEMENTS)) !== $article->title) {
                $article->title = $title;
                $this->save($article);
            }
        });
    }

    /** @param list<string> $handles */
    private function renameFields(Entry $entry, array $handles): void
    {
        $values = [];
        foreach ($handles as $handle) {
            $value = $entry->getFieldValue($handle);
            if ($value !== null) {
                $values[$handle] = strtr((string) $value, self::REPLACEMENTS);
            }
        }

        $this->updateFields($entry, $values);
    }

    /** @param array<string, string> $values */
    private function updateFields(Entry $entry, array $values): void
    {
        $changed = array_filter($values, fn (string $value, string $handle): bool => (string) $entry->getFieldValue($handle) !== $value, ARRAY_FILTER_USE_BOTH);
        if ($changed) {
            $entry->setFieldValues($changed);
            $this->save($entry);
        }
    }

    private function save(Entry $entry): void
    {
        if (! Elements::saveElement($entry)) {
            throw new RuntimeException('Could not update showcase entry '.$entry->id.': '.json_encode($entry->errors()->toArray()));
        }
    }
}
