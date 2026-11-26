<?php

namespace Tests\Concerns;

use App\Support\Showcase;
use DOMDocument;
use DOMElement;
use DOMXPath;
use Illuminate\Http\Client\Response;

trait ComparesRendererMarkup
{
    private function document(Response|string $response): DOMXPath
    {
        $document = new DOMDocument;
        $previous = libxml_use_internal_errors(true);
        $document->loadHTML('<?xml encoding="utf-8" ?>'.($response instanceof Response ? $response->body() : $response));
        // React separates adjacent text with hydration comments; removing comments coalesces
        // those nodes without inventing spaces that aren't visible in the rendered text.
        foreach ((new DOMXPath($document))->query('//comment()') as $comment) {
            $comment->parentNode->removeChild($comment);
        }
        $document->normalizeDocument();
        libxml_clear_errors();
        libxml_use_internal_errors($previous);

        return new DOMXPath($document);
    }

    private function normalizedValue(string $value): string
    {
        $value = str_replace([Showcase::host('blade'), Showcase::host('inertia'), Showcase::host('headless')], Showcase::host('twig'), $value);

        // Generating a missing transform may update its asset's cache-busting timestamp between requests.
        return str_contains($value, '/storage/') ? preg_replace('/([?&])v=\d+/', '$1v=VERSION', $value) : $value;
    }

    private function visibleText(DOMXPath $document): string
    {
        $text = [];
        foreach ($document->query('//main//text()[normalize-space(.) != ""]') as $node) {
            $text[] = preg_replace('/\s+/u', ' ', trim($node->textContent));
        }

        return implode(' ', $text);
    }

    /** @return list<array{tag: string, attributes: array<string, string>}> */
    private function structure(DOMXPath $document): array
    {
        $result = [];
        foreach ($document->query('//main//*') as $element) {
            if (! $element instanceof DOMElement) {
                continue;
            }
            $attributes = [];
            foreach ($element->attributes as $attribute) {
                $value = $this->normalizedValue($attribute->value);
                if ($attribute->name === 'class') {
                    $classes = preg_split('/\s+/', trim($value));
                    sort($classes);
                    $value = implode(' ', $classes);
                }
                if ($attribute->name === 'style') {
                    $value = rtrim(preg_replace('/\s*([:;])\s*/', '$1', $value), ';');
                }
                $attributes[$attribute->name] = $value;
            }
            ksort($attributes);
            $result[] = ['tag' => $element->tagName, 'attributes' => $attributes];
        }

        return $result;
    }
}
