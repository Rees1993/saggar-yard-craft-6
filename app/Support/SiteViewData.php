<?php

namespace App\Support;

use CraftCms\Cms\Asset\Elements\Asset;
use CraftCms\Cms\Element\Queries\EntryQuery;
use CraftCms\Cms\Entry\Elements\Entry;
use CraftCms\Cms\Field\Data\LinkData;
use CraftCms\Cms\Support\Facades\I18N;
use CraftCms\Cms\Support\Facades\Sites;
use CraftCms\Cms\Twig\Variables\Paginate;
use Illuminate\Contracts\Support\Htmlable;
use Illuminate\Support\HtmlString;

/**
 * Prepares CMS values for the server renderers, keeping element queries out of components.
 */
class SiteViewData
{
    public function __construct(private readonly string $renderer = 'blade') {}

    /** @return array{name: string, language: string, homeUrl: string, nativePathPrefixes: list<string>, visitUrl: string, aboutUrl: string, exhibitionsUrl: string, searchUrl: string, creditsUrl: string, navigation: list<array{title: string, url: string, current: bool}>, settings: array<string, mixed>} */
    public function site(string $path): array
    {
        $settings = Entry::find()->section('siteSettings')->with(['navigation'])->one();
        $links = [
            ['title' => 'Exhibitions', 'uri' => 'exhibitions'],
            ['title' => 'Events', 'uri' => 'events'],
            ['title' => 'Journal', 'uri' => 'news'],
        ];
        foreach ($settings?->navigation->all() ?? [] as $page) {
            $links[] = ['title' => $page->title, 'uri' => $page->uri];
        }
        $links[] = ['title' => 'Search', 'uri' => 'search'];

        return [
            'name' => (string) config('showcase.name'),
            'language' => Sites::getCurrentSite()->language,
            'homeUrl' => Showcase::url($this->renderer),
            'nativePathPrefixes' => Showcase::nativePathPrefixes(),
            'visitUrl' => Showcase::url($this->renderer, 'visit'),
            'aboutUrl' => Showcase::url($this->renderer, 'about'),
            'exhibitionsUrl' => Showcase::url($this->renderer, 'exhibitions'),
            'searchUrl' => Showcase::url($this->renderer, 'search'),
            'creditsUrl' => Showcase::url($this->renderer, 'credits'),
            'navigation' => array_map(fn (array $link): array => [
                'title' => $link['title'],
                'url' => Showcase::url($this->renderer, $link['uri']),
                'current' => $path === $link['uri'] || str_starts_with($path, $link['uri'].'/'),
            ], $links),
            'settings' => [
                'locationName' => $settings?->locationName ?? '',
                'openingHours' => $settings?->openingHours ?? [],
                'contactEmail' => $settings?->contactEmail ?? '',
                'socialLinks' => $settings?->socialLinks ?? [],
                'summary' => $settings?->summary ?? '',
                'admission' => $settings?->admission ?? '',
            ],
        ];
    }

    /** @param iterable<Entry> $entries
     * @return list<array{title: string, url: string, section: string, permanent: bool, date: ?array{label: string, iso: string}, summary: ?string, image: ?array<string, mixed>}>
     */
    public function cards(iterable $entries): array
    {
        $cards = [];
        $formatter = I18N::getFormatter();
        foreach ($entries as $entry) {
            $date = $entry->eventDate ?? $entry->startDate ?? ($entry->section->handle === 'news' ? $entry->postDate : null);
            $cards[] = [
                'title' => $entry->title,
                'url' => Showcase::url($this->renderer, $entry->uri),
                'section' => $entry->section->name,
                'permanent' => (bool) ($entry->permanent ?? false),
                'date' => $date ? ['label' => $formatter->asDate($date, 'php:j M Y'), 'iso' => $formatter->asDate($date, 'php:Y-m-d')] : null,
                'summary' => $entry->summary ?? null,
                'image' => $this->image($entry->image->one()),
            ];
        }

        return $cards;
    }

    /** @return array{src: string, poster: string, srcset: string, width: int, height: int, alt: string, style: string, position: string, placeholder: ?string}|null */
    public function image(?Asset $image, ?string $position = null): ?array
    {
        if (! $image) {
            return null;
        }
        $spec = config('showcase.images');
        $transform = ['width' => $spec['default_width'], 'format' => $spec['format'], 'quality' => $spec['quality']];
        $placeholder = $image->getPlaceholderDataUrl();
        $position ??= $image->getFocalPoint(true) ?? '50% 50%';

        return [
            'src' => $image->getUrl($transform),
            'position' => $position,
            'placeholder' => $placeholder,
            'poster' => $image->getUrl(['width' => 1600, 'format' => 'webp', 'quality' => 80]),
            'srcset' => $image->getSrcset(array_map(fn (int $width): string => $width.'w', $spec['widths']), $transform),
            'width' => $image->getWidth($transform),
            'height' => $image->getHeight($transform),
            'alt' => $image->alt ?? '',
            'style' => 'object-position: '.($position ?? $image->getFocalPoint(true) ?? '50% 50%').';'.($placeholder ? " background-image: url('$placeholder');" : ''),
        ];
    }

    /** @return array<string, mixed> */
    public function basePage(string $title, string $path, ?Entry $entry = null): array
    {
        $image = ($entry->image ?? null)?->withTransforms(Showcase::imageTransforms())->one();
        $pageNumber = request()->query('page', '1');
        $pageNumber = is_string($pageNumber) && preg_match('/^[1-9][0-9]*$/', $pageNumber) ? $pageNumber : '1';
        $canonical = $entry?->getUrl() ?: Showcase::url('twig', $path);

        return [
            'title' => $title,
            'description' => $entry->summary ?? 'Exhibitions, workshops and stories from The Saggar Yard, a museum of ceramics and making in Stoke-on-Trent.',
            'canonical' => $canonical.($pageNumber !== '1' ? '?page='.$pageNumber : ''),
            'site' => $this->site($path),
            'image' => $this->image($image, $entry?->section->handle === 'home' ? '50% 50%' : null),
            'socialImage' => $image ? ['url' => $image->getUrl(['width' => 1200, 'height' => 630, 'mode' => 'crop', 'format' => 'jpg', 'quality' => 80]), 'alt' => $image->alt ?? ''] : null,
            'socialType' => ($entry?->type->handle ?? '') === 'newsArticle' ? 'article' : 'website',
            'noindex' => false,
        ];
    }

    /**
     * Finishes a controller-prepared query after Craft pagination.
     *
     * @param  array<string, mixed>  $page
     * @param  iterable<Entry>  $items
     * @return array<string, mixed>
     */
    public function withPagination(array $page, Paginate $pagination, iterable $items): array
    {
        $requested = request()->query('page', '1');
        abort_if(is_string($requested) && ctype_digit($requested) && (int) $requested > max($pagination->totalPages, 1), 404);
        $pagination->setBasePath(Showcase::url($this->renderer, $page['path']));
        $page['pagination'] = $pagination;
        $page['cards'] = $this->cards($items);

        return $page;
    }

    /** @return array<string, mixed> */
    public function entryPage(Entry $entry, string $path): array
    {
        $section = $entry->section->handle;
        $page = $this->basePage($section === 'home' ? (string) config('showcase.name') : $entry->title, $path, $entry);
        $page += [
            'path' => $path, 'section' => $section, 'entryTitle' => $entry->title,
            'summary' => $entry->summary ?? '', 'eyebrow' => $section === 'pages' ? config('showcase.name') : $entry->section->name,
            'topics' => [], 'breadcrumbs' => [], 'blocks' => [], 'related' => [], 'facts' => [],
        ];
        foreach (($entry->topics ?? null)?->all() ?? [] as $topic) {
            $page['topics'][] = ['title' => $topic->title, 'url' => Showcase::url($this->renderer, $topic->uri)];
        }
        $listing = ['exhibitions' => 'Exhibitions', 'events' => 'Events', 'news' => 'Journal'][$section] ?? null;
        if ($listing) {
            $page['breadcrumbs'][] = ['title' => $listing, 'url' => Showcase::url($this->renderer, $section)];
        }
        foreach ($entry->getAncestors()->all() as $ancestor) {
            $page['breadcrumbs'][] = ['title' => $ancestor->title, 'url' => Showcase::url($this->renderer, $ancestor->uri)];
        }
        if (in_array($section, ['home', 'exhibitions', 'events', 'pages'], true)) {
            $page['blocks'] = $this->blocks($entry, $page['image']);
        }
        switch ($section) {
            case 'home':
                $page['words'] = array_values(array_filter(explode(' ', trim($entry->heading ?: $entry->title)), fn (string $word): bool => $word !== ''));
                $page['visitImage'] = $this->image($entry->visitImage->withTransforms(Showcase::imageTransforms())->one());
                $page['homeEyebrow'] = $entry->eyebrow;
                $page['tagline'] = $entry->tagline;
                $page['intro'] = $entry->intro;
                $page['featured'] = $this->cards($this->withImages($entry->featuredEntries)->all());
                break;
            case 'exhibitions':
                $page['facts'] = ['permanent' => (bool) $entry->permanent, 'start' => $this->date($entry->startDate, 'j F Y'), 'end' => $this->date($entry->endDate, 'j F Y')];
                $page['related'][] = ['heading' => 'Meet the makers', 'cards' => $this->cards($this->withImages($entry->artists)->all())];
                $page['related'][] = ['heading' => 'Alongside the exhibition', 'cards' => $this->cards($this->withImages(Entry::find()->section('events')->relatedTo(['targetElement' => $entry, 'field' => 'exhibition'])->orderBy('eventDate asc'))->all())];
                break;
            case 'events':
                $page['facts'] = ['date' => $this->date($entry->eventDate, 'l j F Y, H:i', 'c'), 'location' => $entry->locationName, 'booking' => $this->link($entry->linkField, 'Book your place')];
                $page['related'][] = ['heading' => 'Part of the exhibition', 'cards' => $this->cards($this->withImages($entry->exhibition)->all())];
                break;
            case 'news':
                $page['facts'] = ['date' => $this->date($entry->postDate, 'j F Y', 'c')];
                $page['body'] = $this->html($entry->body);
                $page['related'][] = ['heading' => 'Related stories & events', 'cards' => $this->cards($this->withImages($entry->relatedEntries)->all())];
                break;
            case 'artists':
                $page['facts'] = ['nationality' => $entry->nationality?->getName() ?? ''];
                $page['body'] = $this->html($entry->body);
                $page['gallery'] = array_map($this->image(...), $entry->images->withTransforms(Showcase::imageTransforms())->all());
                $page['related'][] = ['heading' => 'In the galleries', 'cards' => $this->cards($this->withImages(Entry::find()->section('exhibitions')->relatedTo(['targetElement' => $entry, 'field' => 'artists'])->orderBy('startDate desc'))->all())];
                break;
            case 'pages':
                $page['related'][] = ['heading' => 'Explore '.mb_strtolower($entry->title), 'cards' => $this->cards($this->withImages($entry->getChildren())->all())];
                $page['contactDemo'] = $entry->slug === 'contact';
                $page['contactEmail'] = $entry->slug === 'contact' ? $page['site']['settings']['contactEmail'] : '';
                break;
            case 'topics':
                $page['query'] = $this->withImages(Entry::find()->section(['exhibitions', 'events', 'news'])->relatedTo(['targetElement' => $entry, 'field' => 'topics'])->limit(6));
                break;
        }

        return $page;
    }

    public function withImages(EntryQuery $query): EntryQuery
    {
        return $query->with([['image', ['withTransforms' => Showcase::imageTransforms()]]]);
    }

    /** @return array{label: string, iso: string}|null */
    private function date(?\DateTimeInterface $date, string $format, string $isoFormat = 'Y-m-d'): ?array
    {
        return $date ? ['label' => I18N::getFormatter()->asDate($date, 'php:'.$format), 'iso' => I18N::getFormatter()->asDate($date, 'php:'.$isoFormat)] : null;
    }

    private function html(mixed $body): HtmlString
    {
        return new HtmlString($body instanceof Htmlable ? $body->toHtml() : e((string) $body));
    }

    /** @return array{url: string, label: string}|null */
    private function link(?LinkData $link, ?string $fallback = null): ?array
    {
        $url = $link?->getUrl(false);
        if (! $url) {
            return null;
        }
        $primary = rtrim(Showcase::url('twig'), '/');
        if (preg_match('~^'.preg_quote($primary, '~').'(?=/|[?#]|$)~i', $url)) {
            $url = rtrim(Showcase::url($this->renderer), '/').substr($url, strlen($primary));
        }

        return ['url' => $url, 'label' => $link->getLabel(true) ?: ($fallback ?? $link->getElement()?->title ?? 'Find out more')];
    }

    /** @param array<string, mixed>|null $poster
     * @return list<array<string, mixed>>
     */
    public function blocks(Entry $entry, ?array $poster): array
    {
        $blocks = [];
        foreach ($entry->pageBuilder->with([
            ['imageBlock:image', ['withTransforms' => Showcase::imageTransforms()]],
            ['galleryBlock:images', ['withTransforms' => Showcase::imageTransforms()]],
            'relatedBlock:relatedEntries',
            ['relatedBlock:relatedEntries.image', ['withTransforms' => Showcase::imageTransforms()]],
        ])->all() as $block) {
            $type = $block->type->handle;
            $data = ['id' => $block->id ? (string) $block->id : 'block-'.count($blocks), 'type' => $type, 'heading' => $block->heading ?? '', 'caption' => $block->caption ?? ''];
            $data += match ($type) {
                'textBlock' => ['body' => $this->html($block->body)],
                'imageBlock' => ['image' => $this->image($block->image->one())],
                'galleryBlock' => ['images' => array_map($this->image(...), $block->images->all())],
                'quoteBlock' => ['quote' => $block->quote ?? '', 'attribution' => $block->attribution],
                'ctaBlock' => ['summary' => $block->summary, 'link' => $this->link($block->linkField)],
                'videoBlock' => ['url' => $block->videoUrl?->getUrl(false) ?? '', 'poster' => $poster['poster'] ?? null],
                'mapBlock' => ['location' => $block->locationName ?? '', 'latitude' => $block->latitude, 'longitude' => $block->longitude],
                'hoursBlock' => ['hours' => $block->openingHours],
                'relatedBlock' => $this->relatedBlock($block),
                default => [],
            };
            $blocks[] = $data;
        }

        return $blocks;
    }

    /** @return array<string, mixed> */
    private function relatedBlock(Entry $block): array
    {
        $related = $block->relatedEntries;
        $items = ($related instanceof EntryQuery ? $this->withImages($related) : $related)->all();
        $events = count($items) > 0 && collect($items)->every(fn (Entry $item): bool => $item->section->handle === 'events');
        if ($events) {
            $items = collect($items)->filter(fn (Entry $item): bool => $item->eventDate >= now())->sort(fn (Entry $a, Entry $b): int => $a->eventDate <=> $b->eventDate)->values()->all();
        }
        $cards = $this->cards($items);
        if ($events) {
            foreach ($items as $index => $item) {
                $cards[$index]['programmeDate'] = $this->date($item->eventDate, 'j M');
                $cards[$index]['year'] = $item->eventDate ? I18N::getFormatter()->asDate($item->eventDate, 'php:Y') : '';
            }
        }

        return ['eventList' => $events, 'cards' => $cards];
    }
}
