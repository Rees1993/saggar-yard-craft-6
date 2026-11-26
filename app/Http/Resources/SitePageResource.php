<?php

namespace App\Http\Resources;

use CraftCms\Cms\Twig\Variables\Paginate;
use Illuminate\Contracts\Support\Htmlable;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;
use InvalidArgumentException;

/** Explicit boundary: CMS elements and queries must never reach the browser. */
class SitePageResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return $this->serializeValue($this->resource);
    }

    private function serializeValue(mixed $value): mixed
    {
        if ($value instanceof Htmlable) {
            return $value->toHtml();
        }
        if ($value instanceof Paginate) {
            return [
                'total' => $value->total,
                'currentPage' => $value->currentPage,
                'totalPages' => $value->totalPages,
                'previous' => $value->getPrevUrl(),
                'next' => $value->getNextUrl(),
                'pages' => collect($value->getDynamicRangeUrls(5))->map(fn (string $url, int $number): array => ['number' => $number, 'url' => $url])->values()->all(),
            ];
        }
        if (is_array($value)) {
            // Blade uses a preformatted style; React builds it from the explicit fields.
            // Video blocks already carry their own poster URL.
            if (isset($value['src'], $value['srcset'], $value['position'])) {
                unset($value['style'], $value['poster']);
            }

            return array_map($this->serializeValue(...), $value);
        }
        if ($value === null || is_scalar($value)) {
            return $value;
        }

        throw new InvalidArgumentException('Unsupported site page value: '.get_debug_type($value));
    }
}
