<?php

namespace App\Support;

class ShowcaseMetrics
{
    /** @param list<string> $renderers */
    public static function load(string $path, array $renderers): ?array
    {
        if (! is_file($path) || ! is_readable($path)) {
            return null;
        }

        $metrics = json_decode(file_get_contents($path), true);

        return is_array($metrics) && self::eligible($metrics, $renderers) ? $metrics : null;
    }

    /**
     * Only complete, successful built-asset comparisons belong on the landing page.
     *
     * @param  list<string>  $renderers
     */
    public static function eligible(array $metrics, array $renderers): bool
    {
        if (($metrics['mode'] ?? null) !== 'built' || ($metrics['errors'] ?? null) !== []) {
            return false;
        }

        $date = $metrics['generatedAt'] ?? null;
        $samples = $metrics['conditions']['samples'] ?? null;
        $width = $metrics['conditions']['viewport']['width'] ?? null;
        if (! is_string($date) || ! preg_match('/^\d{4}-\d{2}-\d{2}T/', $date) || strtotime($date) === false
            || ! is_int($samples) || $samples < 1 || ! is_int($width) || $width < 1) {
            return false;
        }

        $results = $metrics['renderers'] ?? null;
        if (! is_array($results) || count($results) !== count($renderers) || array_diff($renderers, array_keys($results))) {
            return false;
        }

        foreach ($results as $result) {
            $runs = $result['runs'] ?? null;
            if (($result['samples'] ?? null) !== $samples || ! is_array($runs) || count($runs) !== $samples) {
                return false;
            }
            foreach (['ttfbMs', 'lcpMs', 'cls'] as $key) {
                if (! self::measurement($result[$key]['median'] ?? null)) {
                    return false;
                }
            }
            foreach (['raw', 'gzip'] as $key) {
                if (! self::measurement($result['htmlBytes'][$key]['median'] ?? null)) {
                    return false;
                }
            }
            foreach ($runs as $run) {
                if (($run['httpStatus'] ?? null) !== 200 || ($run['devAssets'] ?? null) !== false) {
                    return false;
                }
                foreach (['ttfbMs', 'lcpMs', 'cls'] as $key) {
                    if (! self::measurement($run[$key] ?? null)) {
                        return false;
                    }
                }
                foreach (['raw', 'gzip'] as $key) {
                    if (! self::measurement($run['htmlBytes'][$key] ?? null)) {
                        return false;
                    }
                }
            }
        }

        return true;
    }

    private static function measurement(mixed $value): bool
    {
        return (is_int($value) || is_float($value)) && is_finite($value) && $value >= 0;
    }
}
