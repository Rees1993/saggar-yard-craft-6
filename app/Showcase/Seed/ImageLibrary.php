<?php

namespace App\Showcase\Seed;

use CraftCms\Cms\Asset\Elements\Asset;
use CraftCms\Cms\Asset\Validation\AssetRules;
use CraftCms\Cms\Support\Facades\Elements;
use CraftCms\Cms\Support\Facades\Folders;
use CraftCms\Cms\Support\Facades\Volumes;
use Illuminate\Http\Client\Response;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Str;
use RuntimeException;

/**
 * Finds openly licensed photos on Wikimedia Commons by search query, caches the
 * downloads in storage/app/showcase-seed, and turns them into Craft assets in the
 * `images` volume with alt text + a `credit` (author, licence, source URL).
 *
 * Only CC0 / public domain / CC BY / CC BY-SA images are used. Each image is used once.
 */
class ImageLibrary
{
    private const API = 'https://commons.wikimedia.org/w/api.php';

    private const USER_AGENT = 'SaggarYardShowcase/0.1 (Craft CMS 6 demo seeder)';

    private const LICENCES = '/^(CC0|Public domain|PD|CC BY(-SA)? \d(\.\d)?( [a-z]+)?)$/i';

    private string $cacheDir;

    /** @var array<string, array{file: string, title: string, alt: string, credit: string}> */
    private array $manifest = [];

    /** @var array<string, true> queries that found nothing (cached so re-runs don't hit Commons again) */
    private array $misses = [];

    /** @var array<string, int> query => asset id (this run) */
    private array $assets = [];

    /** @var array<string, string> query => hand-picked Commons file title (database/seeders/showcase/images.php) */
    private array $pins = [];

    /** @var array<string, array{title: string, alt: string}> */
    private array $reviewedImages;

    /** @var array<string, true> Commons titles already used */
    private array $used = [];

    /** @var callable(string): void */
    private $log;

    public function __construct(?callable $log = null)
    {
        $this->log = $log ?? fn () => null;
        $this->cacheDir = storage_path('app/showcase-seed');
        File::ensureDirectoryExists($this->cacheDir);

        if (File::exists($this->manifestPath())) {
            $this->manifest = json_decode(File::get($this->manifestPath()), true) ?: [];
            foreach ($this->manifest as $item) {
                $this->used[$item['title']] = true;
            }
        }

        $pinsPath = database_path('seeders/showcase/images.php');
        $this->pins = File::exists($pinsPath) ? require $pinsPath : [];
        $this->reviewedImages = require database_path('seeders/showcase/image-alt.php');
        foreach ($this->reviewedImages as $query => $image) {
            $this->pins[$query] ??= $image['title'];
        }
        foreach ($this->pins as $title) {
            $this->used[$title] = true; // never let a search pick a file that's pinned to another query
        }

        if (File::exists($this->missesPath())) {
            $this->misses = array_fill_keys(json_decode(File::get($this->missesPath()), true) ?: [], true);
        }
    }

    /**
     * Asset ID for a search query (downloading + creating the asset on first use).
     */
    public function assetId(string $query): ?int
    {
        if (isset($this->assets[$query])) {
            return $this->assets[$query];
        }

        $item = $this->manifest[$query] ?? null;
        $pin = $this->pins[$query] ?? null;

        // A hand-picked file wins over search results and earlier misses (re-downloaded when the pin changes).
        if ($pin !== null && ($item['title'] ?? null) !== $pin) {
            // Never fall back to search for a pinned query: keep the previous image and warn instead.
            $item = $this->fetch($query, $query, $pin) ?? $item;
            if (($item['title'] ?? null) !== $pin) {
                ($this->log)("  ! couldn't download pinned “{$pin}” (Commons rate limit?) — re-run later");
            }
            if ($item === null) {
                return null;
            }
        } elseif ($item === null && isset($this->misses[$query])) {
            return null;
        }

        // Fall back to shorter queries ("wood fired stoneware jar" → "wood fired stoneware" → "wood fired").
        $words = explode(' ', $query);
        for ($n = count($words); $item === null && $n >= 2; $n--) {
            $item = $this->fetch(implode(' ', array_slice($words, 0, $n)), $query);
        }

        // A manifest entry whose file was deleted from the cache gets re-fetched.
        if ($item !== null && ! File::exists($this->cacheDir.'/'.$item['file'])) {
            unset($this->manifest[$query]);
            $item = $pin !== null ? $this->fetch($query, $query, $pin) : $this->fetch($query);
        }

        if ($item === null) {
            ($this->log)("  ! no licensed image found for “{$query}” (cached; delete misses.json to retry)");
            $this->misses[$query] = true;
            File::put($this->missesPath(), json_encode(array_keys($this->misses), JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE));

            return null;
        }

        $filename = Str::slug($query).'.'.pathinfo($item['file'], PATHINFO_EXTENSION);
        $volume = Volumes::getVolumeByHandle('images') ?? throw new RuntimeException('Run showcase:schema first.');

        $existing = Asset::find()->volumeId($volume->id)->filename($filename)->one();
        if ($existing) {
            return $this->assets[$query] = $existing->id;
        }

        // Craft moves the temp file into the volume, so hand it a copy.
        $temp = sys_get_temp_dir().'/kiln-'.Str::random(12).'-'.$filename;
        File::copy($this->cacheDir.'/'.$item['file'], $temp);

        $asset = new Asset;
        $asset->tempFilePath = $temp;
        $asset->newFilename = $filename;
        $asset->filename = $filename;
        $asset->volumeId = $volume->id;
        $asset->newFolderId = Folders::getRootFolderByVolumeId($volume->id)->id;
        $asset->avoidFilenameConflicts = true;
        $asset->title = Str::of($query)->title()->toString();
        $reviewed = $this->reviewedImages[$query] ?? null;
        $asset->alt = $reviewed && $reviewed['title'] === $item['title'] ? $reviewed['alt'] : $item['alt'];
        $asset->setFieldValue('credit', $item['credit']);
        $asset->ruleset->useScenario(AssetRules::SCENARIO_CREATE);

        if (! Elements::saveElement($asset)) {
            throw new RuntimeException("Couldn't save asset for “{$query}”: ".json_encode($asset->errors()->toArray()));
        }

        ($this->log)("  ✓ image “{$query}” ← {$item['title']}");

        return $this->assets[$query] = $asset->id;
    }

    /**
     * Search Commons for $query, or fetch exactly $pinnedTitle (licence and format are still checked).
     *
     * @return array{file: string, title: string, alt: string, credit: string}|null
     */
    private function fetch(string $query, ?string $cacheKey = null, ?string $pinnedTitle = null): ?array
    {
        $lookup = $pinnedTitle !== null
            ? ['titles' => $pinnedTitle]
            : ['generator' => 'search', 'gsrnamespace' => 6, 'gsrsearch' => "$query filetype:bitmap", 'gsrlimit' => 15];

        $response = $this->request(self::API, [
            'action' => 'query',
            'format' => 'json',
            ...$lookup,
            'prop' => 'imageinfo',
            'iiprop' => 'url|extmetadata|size|mime',
            'iiurlwidth' => 1280, // a standard Commons thumbnail step (pre-rendered, not rate-limited like arbitrary widths)
        ]);
        if ($response === null) {
            return null;
        }

        $pages = collect($response->json('query.pages', []))
            ->sortBy('index')
            ->map(function (array $page) use ($pinnedTitle): ?array {
                $info = $page['imageinfo'][0] ?? null;
                $meta = $info['extmetadata'] ?? [];
                $licence = trim(strip_tags($meta['LicenseShortName']['value'] ?? ''));

                if (! $info || ! in_array($info['mime'] ?? '', ['image/jpeg', 'image/png'], true)
                    || ($info['width'] ?? 0) < 1200 || ($info['width'] ?? 0) <= ($info['height'] ?? 0)
                    || ! preg_match(self::LICENCES, $licence) || ($pinnedTitle === null && isset($this->used[$page['title']]))) {
                    return null;
                }

                $artist = trim(preg_replace('/\s+/', ' ', strip_tags($meta['Artist']['value'] ?? 'Unknown')));
                $description = trim(preg_replace('/\s+/', ' ', strip_tags($meta['ImageDescription']['value'] ?? '')));

                return [
                    'title' => $page['title'],
                    'url' => $info['thumburl'] ?? $info['url'],
                    'extension' => $info['mime'] === 'image/png' ? 'png' : 'jpg',
                    'alt' => Str::limit($description ?: Str::of($page['title'])->after('File:')->beforeLast('.')->replace('_', ' ')->toString(), 150),
                    'credit' => "{$artist} — {$licence}, via Wikimedia Commons ({$info['descriptionurl']})",
                ];
            })
            ->filter()
            ->values();

        $pick = $pages->first();
        if (! $pick) {
            if ($pinnedTitle !== null) {
                ($this->log)("  ! pinned file “{$pinnedTitle}” is missing or no longer openly licensed");
            }

            return null;
        }

        $file = Str::slug($query).'-'.substr(md5($pick['title']), 0, 8).'.'.$pick['extension'];
        $download = $this->request($pick['url']);
        if ($download === null) {
            return null;
        }
        File::put($this->cacheDir.'/'.$file, $download->body());

        $item = ['file' => $file, 'title' => $pick['title'], 'alt' => $pick['alt'], 'credit' => $pick['credit']];
        $this->manifest[$cacheKey ?? $query] = $item;
        $this->used[$pick['title']] = true;
        File::put($this->manifestPath(), json_encode($this->manifest, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE));

        sleep(3); // be polite to Commons (anonymous clients are rate-limited hard)

        return $item;
    }

    /**
     * GET with back-off: Commons answers 429 when an anonymous client goes too fast.
     *
     * @param  array<string, mixed>  $query
     */
    private function request(string $url, array $query = []): ?Response
    {
        for ($attempt = 1; $attempt <= 6; $attempt++) {
            $response = Http::withUserAgent(self::USER_AGENT)->timeout(60)->get($url, $query);

            if ($response->successful()) {
                return $response;
            }

            if ($response->status() !== 429) {
                return null;
            }

            $wait = max((int) $response->header('Retry-After'), 10 * $attempt);
            ($this->log)("  … rate limited, waiting {$wait}s");
            sleep(min($wait, 90));
        }

        return null;
    }

    private function missesPath(): string
    {
        return $this->cacheDir.'/misses.json';
    }

    private function manifestPath(): string
    {
        return $this->cacheDir.'/manifest.json';
    }
}
