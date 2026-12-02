<?php

namespace App\Console\Commands\Showcase;

use App\Showcase\Seed\ImageLibrary;
use CraftCms\Cms\Asset\Elements\Asset;
use CraftCms\Cms\Entry\Elements\Entry;
use CraftCms\Cms\Support\Facades\Elements;
use CraftCms\Cms\Support\Facades\Sections;
use CraftCms\Cms\Support\Facades\Volumes;
use CraftCms\Cms\User\Elements\User;
use Illuminate\Console\Command;
use RuntimeException;

/**
 * Seeds The Saggar Yard demo content from database/seeders/showcase/content.php.
 *
 * Pass 1 creates every entry with its plain fields; pass 2 fills relations and
 * page-builder blocks (so entries can reference each other regardless of order).
 * Re-running skips entries that already exist; --fresh deletes showcase content first.
 */
class SeedContentCommand extends Command
{
    protected $signature = 'showcase:seed {--fresh : Delete existing showcase entries and images first}';

    protected $description = 'Seed The Saggar Yard demo content (entries, images, page builder blocks).';

    /** Seeded sections, in dependency order (topics/artists before the entries that relate to them). */
    private const SECTIONS = ['topics', 'artists', 'exhibitions', 'events', 'news', 'pages'];

    /** @var array<string, Entry> "section:slug" => entry */
    private array $refs = [];

    /** @var array<string, true> refs created by this run (only these get pass 2, unless --fresh) */
    private array $created = [];

    private ?int $authorId = null;

    private ImageLibrary $images;

    public function handle(): int
    {
        $content = require database_path('seeders/showcase/content.php');
        $this->images = new ImageLibrary(fn (string $line) => $this->line($line));

        if ($this->option('fresh')) {
            $this->wipe();
        }

        $this->authorId = User::find()->admin()->orderBy('id')->one()?->id;

        $this->info('Pass 1 — entries');
        foreach (self::SECTIONS as $section) {
            foreach ($content[$section] as $item) {
                $this->createEntry($section, $item);
            }
        }

        $this->info('Pass 2 — relations & page builder');
        foreach ($content['artists'] as $item) {
            $this->fill('artists', $item, [
                'images' => $this->imageIds($item['images'] ?? []),
            ]);
        }
        foreach ($content['exhibitions'] as $item) {
            $this->fill('exhibitions', $item, [
                'artists' => $this->ids($item['artists']),
                'topics' => $this->ids($item['topics']),
                'pageBuilder' => $this->blocks($item['blocks']),
            ]);
        }
        foreach ($content['events'] as $item) {
            $this->fill('events', $item, [
                'exhibition' => $item['exhibition'] ? $this->ids([$item['exhibition']]) : [],
                'topics' => $this->ids($item['topics']),
            ]);
        }
        foreach ($content['news'] as $item) {
            $this->fill('news', $item, [
                'topics' => $this->ids($item['topics']),
                'relatedEntries' => $this->ids($item['related']),
            ]);
        }
        foreach ($content['pages'] as $item) {
            $this->fill('pages', $item, ['pageBuilder' => $this->blocks($item['blocks'])]);
        }

        $this->info('Singles');
        $home = $content['home'];
        $this->saveSingle('home', [
            ...collect($home)->only(['summary', 'heading', 'eyebrow', 'tagline', 'intro'])->all(),
            'image' => $this->imageIds([$home['img']]),
            'visitImage' => $this->imageIds([$home['visitImg']]),
            'featuredEntries' => $this->ids($home['featured']),
            'pageBuilder' => $this->blocks($home['blocks']),
        ]);

        $settings = $content['siteSettings'];
        $this->saveSingle('siteSettings', [
            ...collect($settings)->except('navigation')->all(),
            'navigation' => $this->ids($settings['navigation']),
        ]);

        $this->newLine();
        $this->info(sprintf('Done: %d entries, %d images.', count($this->refs), Asset::find()->volume('images')->count()));

        return self::SUCCESS;
    }

    /** @param array<string, mixed> $item */
    private function createEntry(string $sectionHandle, array $item): void
    {
        $ref = "$sectionHandle:{$item['slug']}";
        $section = Sections::getSectionByHandle($sectionHandle) ?? throw new RuntimeException("Run showcase:schema first ($sectionHandle missing).");

        $existing = Entry::find()->section($sectionHandle)->slug($item['slug'])->status(null)->one();
        if ($existing) {
            $this->refs[$ref] = $existing;
            $this->line("  · $ref exists");

            return;
        }

        $entry = new Entry;
        $entry->sectionId = $section->id;
        $entry->typeId = $section->getEntryTypes()[0]->id;
        $entry->title = $item['title'];
        $entry->slug = $item['slug'];
        if ($this->authorId) {
            $entry->setAuthorId($this->authorId);
        }

        if (isset($item['postDate'])) {
            $entry->postDate = now()->modify($item['postDate']);
        }

        if (($item['parent'] ?? null) !== null) {
            $entry->setParentId($this->refs["pages:{$item['parent']}"]->id);
        }

        $entry->setFieldValues(array_filter([
            'summary' => $item['summary'] ?? null,
            'body' => $item['body'] ?? null,
            'image' => isset($item['img']) ? $this->imageIds([$item['img']]) : null,
            'nationality' => $item['nationality'] ?? null,
            'startDate' => $item['startDate'] ?? null,
            'endDate' => $item['endDate'] ?? null,
            'featured' => $item['featured'] ?? null,
            'permanent' => $item['permanent'] ?? null,
            'eventDate' => $item['eventDate'] ?? null,
            'locationName' => $item['locationName'] ?? null,
            'linkField' => isset($item['ticket']) ? ['type' => 'url', 'value' => $item['ticket'], 'label' => 'Book tickets'] : null,
        ], fn ($v) => $v !== null));

        $this->saveEntry($entry, $ref);
        $this->refs[$ref] = $entry;
        $this->created[$ref] = true;
    }

    /**
     * @param  array<string, mixed>  $item
     * @param  array<string, mixed>  $values
     */
    private function fill(string $sectionHandle, array $item, array $values): void
    {
        $ref = "$sectionHandle:{$item['slug']}";
        $entry = $this->refs[$ref];

        // Don't overwrite content an editor may have changed on re-runs without --fresh.
        if (! $this->option('fresh') && ! isset($this->created[$ref])) {
            return;
        }

        $entry->setFieldValues(array_filter($values, fn ($v) => $v !== [] && $v !== null));
        $this->saveEntry($entry, "$ref (pass 2)");
    }

    /** @param array<string, mixed> $values */
    private function saveSingle(string $sectionHandle, array $values): void
    {
        $entry = Entry::find()->section($sectionHandle)->status(null)->one()
            ?? throw new RuntimeException("Single $sectionHandle has no entry.");

        // Singles are auto-created by Craft, so "already seeded" means the summary is filled in.
        if (! $this->option('fresh') && filled($entry->getFieldValue('summary'))) {
            $this->line("  · single $sectionHandle already seeded");

            return;
        }

        // Give them a title if they predate one being required.
        $entry->title ??= Sections::getSectionByHandle($sectionHandle)->name;
        $entry->setFieldValues($values);
        $this->saveEntry($entry, "single $sectionHandle");
    }

    private function saveEntry(Entry $entry, string $label): void
    {
        if (! Elements::saveElement($entry)) {
            throw new RuntimeException("Couldn't save $label: ".json_encode($entry->errors()->toArray(), JSON_PRETTY_PRINT));
        }

        $this->line("  ✓ $label");
    }

    /**
     * Page-builder blocks → Matrix field value.
     *
     * @param  list<array{0: string, 1: array<string, mixed>}>  $blocks
     * @return array{entries: array<string, mixed>, sortOrder: list<string>}
     */
    private function blocks(array $blocks): array
    {
        $entries = [];

        foreach ($blocks as $i => [$type, $fields]) {
            $values = [];

            foreach ($fields as $handle => $value) {
                $values += match ($handle) {
                    'img' => ['image' => $this->imageIds([$value])],
                    'images' => ['images' => $this->imageIds($value)],
                    'relatedEntries' => ['relatedEntries' => $this->ids($value)],
                    'linkField' => ['linkField' => $this->link($value)],
                    default => [$handle => $value],
                };
            }

            $entries['new'.($i + 1)] = ['type' => $type, 'enabled' => true, 'fields' => $values];
        }

        return ['entries' => $entries, 'sortOrder' => array_keys($entries)];
    }

    /**
     * @param  array<string, mixed>  $link
     * @return array<string, mixed>
     */
    private function link(array $link): array
    {
        if ($link['type'] === 'entry') {
            return ['type' => 'entry', 'value' => $this->refs[$link['ref']]->id, 'label' => $link['label'] ?? null];
        }

        return $link;
    }

    /**
     * @param  list<string>  $refs
     * @return list<int>
     */
    private function ids(array $refs): array
    {
        return array_map(fn (string $ref) => ($this->refs[$ref] ?? throw new RuntimeException("Unknown reference $ref"))->id, $refs);
    }

    /**
     * @param  list<string>  $queries
     * @return list<int>
     */
    private function imageIds(array $queries): array
    {
        return array_values(array_filter(array_map(fn (string $q) => $this->images->assetId($q), $queries)));
    }

    private function wipe(): void
    {
        $this->warn('Deleting existing showcase entries and images…');

        foreach (array_reverse(self::SECTIONS) as $section) {
            foreach (Entry::find()->section($section)->status(null)->all() as $entry) {
                Elements::deleteElement($entry, hardDelete: true);
            }
        }

        $volume = Volumes::getVolumeByHandle('images');
        if ($volume) {
            foreach (Asset::find()->volumeId($volume->id)->all() as $asset) {
                Elements::deleteElement($asset, hardDelete: true);
            }
        }
    }
}
