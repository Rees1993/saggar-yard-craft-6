<?php

namespace App\Console\Commands\Showcase;

use CraftCms\Cms\Asset\Data\Volume;
use CraftCms\Cms\Asset\Volumes;
use CraftCms\Cms\Entry\Data\EntryType;
use CraftCms\Cms\Entry\EntryTypes;
use CraftCms\Cms\Field\Assets;
use CraftCms\Cms\Field\Contracts\FieldInterface;
use CraftCms\Cms\Field\Country;
use CraftCms\Cms\Field\Date;
use CraftCms\Cms\Field\Email;
use CraftCms\Cms\Field\Entries;
use CraftCms\Cms\Field\Fields;
use CraftCms\Cms\Field\Lightswitch;
use CraftCms\Cms\Field\Link;
use CraftCms\Cms\Field\Markdown;
use CraftCms\Cms\Field\Matrix;
use CraftCms\Cms\Field\Number;
use CraftCms\Cms\Field\PlainText;
use CraftCms\Cms\Field\Table;
use CraftCms\Cms\FieldLayout\FieldLayoutTab;
use CraftCms\Cms\FieldLayout\LayoutElements\CustomField;
use CraftCms\Cms\FieldLayout\LayoutElements\Entries\EntryTitleField;
use CraftCms\Cms\Section\Data\Section;
use CraftCms\Cms\Section\Data\SectionSiteSettings;
use CraftCms\Cms\Section\Enums\SectionType;
use CraftCms\Cms\Section\Sections;
use CraftCms\Cms\Support\Facades\Sites;
use Illuminate\Console\Command;
use RuntimeException;

/**
 * Builds The Kiln House content model (volume, fields, entry types, sections) through
 * Craft's own services, so everything lands in project config (config/craft/project).
 *
 * Idempotent: anything that already exists (by handle) is left alone.
 *
 * @see docs/showcase-plan.md (Content model)
 */
class BuildSchemaCommand extends Command
{
    protected $signature = 'showcase:schema';

    protected $description = 'Create The Kiln House content model (fields, entry types, sections, volume).';

    /** @var array<string, FieldInterface> */
    private array $fields = [];

    /** @var array<string, EntryType> */
    private array $entryTypes = [];

    private const array SEARCHABLE_FIELDS = ['summary', 'body', 'heading', 'quote', 'locationName', 'pageBuilder'];

    public function handle(Fields $fieldsService, EntryTypes $entryTypesService, Sections $sectionsService, Volumes $volumes): int
    {
        // 1. Assets volume on the Laravel `public` disk (storage/app/public → /storage).
        $volume = $volumes->getVolumeByHandle('images');
        if (! $volume) {
            $volume = new Volume([
                'name' => 'Images',
                'handle' => 'images',
                'fs' => 'public',
                'subpath' => 'images',
                'hasUrls' => true,
            ]);
            $this->save('volume images', fn () => $volumes->saveVolume($volume), $volume);
        }
        $imagesSource = "volume:$volume->uid";

        // 2. Simple fields (relation fields to sections come after sections exist).
        $this->field($fieldsService, 'summary', PlainText::class, 'Summary', ['multiline' => true, 'initialRows' => 3, 'charLimit' => 300]);
        $this->field($fieldsService, 'body', Markdown::class, 'Body', ['initialRows' => 10]);
        $this->field($fieldsService, 'heading', PlainText::class, 'Heading');
        $this->field($fieldsService, 'caption', PlainText::class, 'Caption');
        $this->field($fieldsService, 'quote', PlainText::class, 'Quote', ['multiline' => true, 'initialRows' => 3]);
        $this->field($fieldsService, 'attribution', PlainText::class, 'Attribution');
        $this->field($fieldsService, 'image', Assets::class, 'Image', ['sources' => [$imagesSource], 'maxRelations' => 1, 'defaultUploadLocationSource' => $imagesSource, 'viewMode' => 'large']);
        $this->field($fieldsService, 'images', Assets::class, 'Images', ['sources' => [$imagesSource], 'defaultUploadLocationSource' => $imagesSource, 'viewMode' => 'large']);
        $this->field($fieldsService, 'startDate', Date::class, 'Start date');
        $this->field($fieldsService, 'endDate', Date::class, 'End date');
        $this->field($fieldsService, 'eventDate', Date::class, 'Date & time', ['showTime' => true, 'minuteIncrement' => 15]);
        $this->field($fieldsService, 'linkField', Link::class, 'Link', ['types' => ['entry', 'url'], 'showLabelField' => true]);
        $this->field($fieldsService, 'videoUrl', Link::class, 'Video URL', ['types' => ['url']]);
        $this->field($fieldsService, 'locationName', PlainText::class, 'Location name');
        $this->field($fieldsService, 'latitude', Number::class, 'Latitude', ['decimals' => 6, 'min' => -90, 'max' => 90]);
        $this->field($fieldsService, 'longitude', Number::class, 'Longitude', ['decimals' => 6, 'min' => -180, 'max' => 180]);
        $this->field($fieldsService, 'nationality', Country::class, 'Country');
        $this->field($fieldsService, 'featured', Lightswitch::class, 'Featured');
        $this->field($fieldsService, 'permanent', Lightswitch::class, 'Permanent', ['onLabel' => 'Permanent collection', 'offLabel' => 'Temporary exhibition']);
        $this->field($fieldsService, 'contactEmail', Email::class, 'Contact email');
        $this->field($fieldsService, 'openingHours', Table::class, 'Opening hours', [
            'columns' => [
                'col1' => ['heading' => 'Days', 'handle' => 'days', 'type' => 'singleline'],
                'col2' => ['heading' => 'Hours', 'handle' => 'hours', 'type' => 'singleline'],
            ],
            'defaults' => [],
            'addRowLabel' => 'Add hours',
        ]);
        $this->field($fieldsService, 'socialLinks', Table::class, 'Social links', [
            'columns' => [
                'col1' => ['heading' => 'Network', 'handle' => 'network', 'type' => 'singleline'],
                'col2' => ['heading' => 'URL', 'handle' => 'url', 'type' => 'url'],
            ],
            'defaults' => [],
            'addRowLabel' => 'Add link',
        ]);

        // Home + site-wide facts that every renderer reads from Craft rather than hard-coding.
        $this->field($fieldsService, 'eyebrow', PlainText::class, 'Eyebrow');
        $this->field($fieldsService, 'tagline', PlainText::class, 'Tagline');
        $this->field($fieldsService, 'intro', PlainText::class, 'Intro', ['multiline' => true, 'initialRows' => 2]);
        $this->field($fieldsService, 'admission', PlainText::class, 'Admission');
        $this->field($fieldsService, 'visitImage', Assets::class, 'Visit image', ['sources' => [$imagesSource], 'maxRelations' => 1, 'defaultUploadLocationSource' => $imagesSource, 'viewMode' => 'large']);

        // 2b. Image credits on the volume's own layout (alt text is native to assets).
        $this->field($fieldsService, 'credit', PlainText::class, 'Credit', ['multiline' => true, 'initialRows' => 2]);
        $volumeLayout = $volume->getFieldLayout();
        if (! collect($volumeLayout->getCustomFields())->contains(fn ($f) => $f->handle === 'credit')) {
            $volumeLayout->tab($volumeLayout::defaultTabName(), fn (FieldLayoutTab $tab) => $tab->add(CustomField::make($this->fields['credit'])));
            $volume->setFieldLayout($volumeLayout);
            $this->save('volume images layout (+credit)', fn () => $volumes->saveVolume($volume), $volume);
        }

        // 3. Page-builder block entry types (no titles — they're nested content).
        $this->entryType($entryTypesService, 'textBlock', 'Text', 'paragraph', ['heading', 'body'], hasTitle: false);
        $this->entryType($entryTypesService, 'imageBlock', 'Image', 'image', ['image', 'caption'], hasTitle: false);
        $this->entryType($entryTypesService, 'galleryBlock', 'Gallery', 'images', ['heading', 'images'], hasTitle: false);
        $this->entryType($entryTypesService, 'quoteBlock', 'Quote', 'quote-left', ['quote', 'attribution'], hasTitle: false);
        $this->entryType($entryTypesService, 'ctaBlock', 'Call to action', 'bullhorn', ['heading', 'summary', 'linkField'], hasTitle: false);
        $this->entryType($entryTypesService, 'videoBlock', 'Video', 'video', ['videoUrl', 'caption'], hasTitle: false);
        $this->entryType($entryTypesService, 'mapBlock', 'Map', 'map-location-dot', ['locationName', 'latitude', 'longitude'], hasTitle: false);
        $this->entryType($entryTypesService, 'hoursBlock', 'Opening hours', 'clock', ['heading', 'openingHours'], hasTitle: false);

        $this->field($fieldsService, 'pageBuilder', Matrix::class, 'Page builder', [
            'viewMode' => 'blocks',
            'createButtonLabel' => 'Add block',
            'entryTypes' => array_map(fn (string $h) => $this->entryTypes[$h], [
                'textBlock', 'imageBlock', 'galleryBlock', 'quoteBlock', 'ctaBlock', 'videoBlock', 'mapBlock', 'hoursBlock',
            ]),
        ]);

        // 4. Section entry types + sections. Relation fields are added to layouts in step 5.
        $sections = [
            // handle => [name, type, uriFormat|null, template|null, entryType handle, entryType name, icon]
            'home' => ['Home', SectionType::Single, '__home__', '_twig/entries/home', 'home', 'Home', 'house'],
            'exhibitions' => ['Exhibitions', SectionType::Channel, 'exhibitions/{slug}', '_twig/entries/exhibition', 'exhibition', 'Exhibition', 'image'],
            'events' => ['Events', SectionType::Channel, 'events/{slug}', '_twig/entries/event', 'event', 'Event', 'calendar'],
            'news' => ['News', SectionType::Channel, 'news/{slug}', '_twig/entries/news', 'newsArticle', 'News article', 'newspaper'],
            'artists' => ['Artists', SectionType::Channel, 'artists/{slug}', '_twig/entries/artist', 'artist', 'Artist', 'palette'],
            'pages' => ['Pages', SectionType::Structure, '{parent ? parent.uri ~ \'/\'}{slug}', '_twig/entries/page', 'page', 'Page', 'file-lines'],
            'topics' => ['Topics', SectionType::Channel, 'topics/{slug}', '_twig/entries/topic', 'topic', 'Topic', 'tag'],
            'siteSettings' => ['Site settings', SectionType::Single, null, null, 'siteSettings', 'Site settings', 'gear'],
        ];

        $layoutFields = [
            'home' => ['summary', 'image', 'pageBuilder'],
            'exhibition' => ['summary', 'image', 'startDate', 'endDate', 'featured', 'pageBuilder'],
            'event' => ['summary', 'image', 'eventDate', 'locationName', 'linkField', 'pageBuilder'],
            'newsArticle' => ['summary', 'image', 'body'],
            'artist' => ['summary', 'image', 'nationality', 'body', 'images'],
            'page' => ['summary', 'image', 'pageBuilder'],
            'topic' => ['summary'],
            'siteSettings' => ['summary', 'contactEmail', 'openingHours', 'socialLinks', 'locationName', 'latitude', 'longitude'],
        ];

        foreach ($sections as $handle => [$name, $type, $uriFormat, $template, $etHandle, $etName, $icon]) {
            $this->entryType($entryTypesService, $etHandle, $etName, $icon, $layoutFields[$etHandle]);

            if ($sectionsService->getSectionByHandle($handle)) {
                $this->line("  · section <info>$handle</info> exists");

                continue;
            }

            $section = new Section([
                'name' => $name,
                'handle' => $handle,
                'type' => $type,
                'enableVersioning' => true,
                'maxLevels' => $type === SectionType::Structure ? 3 : null,
                'previewTargets' => $uriFormat ? [['label' => 'Twig', 'urlFormat' => '{url}', 'refresh' => true]] : [],
            ]);
            $section->setSiteSettings(Sites::getAllSites(true)->map(fn ($site) => new SectionSiteSettings([
                'siteId' => $site->id,
                'hasUrls' => $uriFormat !== null,
                'uriFormat' => $uriFormat,
                'template' => $template,
                'enabledByDefault' => true,
            ]))->all());
            $section->setEntryTypes([$this->entryTypes[$etHandle]]);

            $this->save("section $handle", fn () => $sectionsService->saveSection($section), $section);
        }

        // 5. Relation fields (need section UIDs), then add them to layouts.
        $src = fn (string ...$handles): array => array_map(fn (string $h) => 'section:'.$sectionsService->getSectionByHandle($h)->uid, $handles);
        $this->field($fieldsService, 'exhibition', Entries::class, 'Exhibition', ['sources' => $src('exhibitions'), 'maxRelations' => 1, 'viewMode' => 'cards']);
        $this->field($fieldsService, 'artists', Entries::class, 'Artists', ['sources' => $src('artists'), 'viewMode' => 'cards']);
        $this->field($fieldsService, 'topics', Entries::class, 'Topics', ['sources' => $src('topics')]);
        $this->field($fieldsService, 'relatedEntries', Entries::class, 'Related entries', ['sources' => $src('exhibitions', 'events', 'news', 'artists', 'pages'), 'viewMode' => 'cards']);
        $this->field($fieldsService, 'featuredEntries', Entries::class, 'Featured', ['sources' => $src('exhibitions', 'events', 'news'), 'viewMode' => 'cards']);
        $this->field($fieldsService, 'navigation', Entries::class, 'Navigation', ['sources' => $src('pages', 'exhibitions', 'events', 'news', 'artists'), 'viewMode' => 'list']);

        $this->entryType($entryTypesService, 'relatedBlock', 'Related entries', 'link', ['heading', 'relatedEntries'], hasTitle: false);
        $this->addToMatrix($fieldsService, 'pageBuilder', 'relatedBlock');

        $this->addToLayout($entryTypesService, 'home', ['featuredEntries']);
        $this->addToLayout($entryTypesService, 'exhibition', ['artists', 'topics', 'permanent']);
        $this->addToLayout($entryTypesService, 'event', ['exhibition', 'topics']);
        $this->addToLayout($entryTypesService, 'newsArticle', ['topics', 'relatedEntries']);
        $this->addToLayout($entryTypesService, 'siteSettings', ['navigation', 'admission']);
        $this->addToLayout($entryTypesService, 'home', ['heading', 'eyebrow', 'tagline', 'intro', 'visitImage']);

        // 6. Repair: title-bearing entry types created before the Title element was added.
        foreach (['home', 'exhibition', 'event', 'newsArticle', 'artist', 'page', 'topic', 'siteSettings'] as $handle) {
            $entryType = $entryTypesService->getEntryTypeByHandle($handle);
            $layout = $entryType->getFieldLayout();
            if ($layout->isFieldIncluded('title')) {
                continue;
            }
            $tab = $layout->getTabs()[0];
            $tab->setElements([new EntryTitleField, ...$tab->getElements()]);
            $entryType->setFieldLayout($layout);
            $this->save("layout $handle (+title)", fn () => $entryTypesService->saveEntryType($entryType), $entryType);
        }

        $this->newLine();
        $this->info('Schema ready. Project config written to config/craft/project/.');

        return self::SUCCESS;
    }

    /**
     * @param  class-string<FieldInterface>  $type
     * @param  array<string, mixed>  $settings
     */
    private function field(Fields $fields, string $handle, string $type, string $name, array $settings = []): FieldInterface
    {
        if ($existing = $fields->getFieldByHandle($handle)) {
            if (in_array($handle, self::SEARCHABLE_FIELDS, true) && ! $existing->searchable) {
                $existing->searchable = true;
                $this->save("field $handle (+search)", fn () => $fields->saveField($existing), $existing);
            }

            $this->line("  · field <info>$handle</info> exists");

            return $this->fields[$handle] = $existing;
        }

        $entryTypes = $settings['entryTypes'] ?? null;
        unset($settings['entryTypes']);

        $field = $fields->createField([
            'type' => $type,
            'name' => $name,
            'handle' => $handle,
            'searchable' => in_array($handle, self::SEARCHABLE_FIELDS, true),
            ...$settings,
        ]);

        if ($entryTypes !== null && $field instanceof Matrix) {
            $field->setEntryTypes($entryTypes);
        }

        $this->save("field $handle", fn () => $fields->saveField($field), $field);

        return $this->fields[$handle] = $field;
    }

    /**
     * @param  list<string>  $fieldHandles
     */
    private function entryType(EntryTypes $entryTypes, string $handle, string $name, string $icon, array $fieldHandles, bool $hasTitle = true): EntryType
    {
        if ($existing = $entryTypes->getEntryTypeByHandle($handle)) {
            $this->line("  · entry type <info>$handle</info> exists");

            return $this->entryTypes[$handle] = $existing;
        }

        $entryType = new EntryType([
            'name' => $name,
            'handle' => $handle,
            'icon' => $icon,
            'hasTitleField' => $hasTitle,
            'titleFormat' => $hasTitle ? null : '{dateCreated|date("Y-m-d H:i")}',
            'showSlugField' => $hasTitle,
        ]);

        $layout = $entryType->getFieldLayout();
        $layout->tab($layout::defaultTabName(), function (FieldLayoutTab $tab) use ($fieldHandles, $hasTitle) {
            // hasTitleField is derived from the layout on save, so the Title element must be present.
            if ($hasTitle) {
                $tab->add(new EntryTitleField);
            }
            $tab->add(...array_map(fn (string $h) => CustomField::make($this->fields[$h] ?? throw new RuntimeException("Unknown field $h")), $fieldHandles));
        });
        $entryType->setFieldLayout($layout);

        $this->save("entry type $handle", fn () => $entryTypes->saveEntryType($entryType), $entryType);

        return $this->entryTypes[$handle] = $entryType;
    }

    /**
     * @param  list<string>  $fieldHandles
     */
    private function addToLayout(EntryTypes $entryTypes, string $handle, array $fieldHandles): void
    {
        $entryType = $entryTypes->getEntryTypeByHandle($handle);
        $layout = $entryType->getFieldLayout();
        $present = array_map(fn ($f) => $f->handle, $layout->getCustomFields());
        $missing = array_values(array_diff($fieldHandles, $present));

        if ($missing === []) {
            return;
        }

        $layout->tab($layout::defaultTabName(), function (FieldLayoutTab $tab) use ($missing) {
            $tab->add(...array_map(fn (string $h) => CustomField::make($this->fields[$h]), $missing));
        });
        $entryType->setFieldLayout($layout);

        $this->save("layout $handle (+".implode(', ', $missing).')', fn () => $entryTypes->saveEntryType($entryType), $entryType);
    }

    private function addToMatrix(Fields $fields, string $matrixHandle, string $entryTypeHandle): void
    {
        /** @var Matrix $matrix */
        $matrix = $fields->getFieldByHandle($matrixHandle);
        $current = $matrix->getEntryTypes();

        if (collect($current)->contains(fn ($et) => $et->handle === $entryTypeHandle)) {
            return;
        }

        $matrix->setEntryTypes([...$current, $this->entryTypes[$entryTypeHandle]]);
        $this->save("matrix $matrixHandle (+$entryTypeHandle)", fn () => $fields->saveField($matrix), $matrix);
    }

    private function save(string $label, callable $save, object $model): void
    {
        if (! $save()) {
            $errors = method_exists($model, 'errors') ? json_encode($model->errors()->toArray()) : '';

            throw new RuntimeException("Couldn't save $label: $errors");
        }

        $this->line("  ✓ saved <info>$label</info>");
    }
}
