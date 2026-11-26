@if (str_starts_with($block['url'], 'https://'))
@php($edition = config('showcase.accessible_films')[$block['url']] ?? null)
<section class="wrap py-16 md:py-30">
    <h2 class="mb-8 font-serif text-title text-balance">Watch the making</h2>
    <figure>
        <video class="block max-h-180 w-full rounded object-cover" controls preload="none" @if ($block['poster']) poster="{{ $block['poster'] }}" @endif aria-label="{{ $edition['title'] ?? ($block['caption'] ?: 'Film') }}">
            <source src="{{ $edition['video'] ?? $block['url'] }}">
            @if ($edition)<track kind="captions" src="{{ $edition['captions'] }}" srclang="en" label="English">@endif
            <a href="{{ $edition['video'] ?? $block['url'] }}">Open the film file</a>
        </video>
        @if ($edition)
            <figcaption class="mt-3 text-sm text-muted"><a class="underline" href="{{ $edition['source'] }}">Film by Holger Ellgaard</a>, <a class="underline" href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>. Re-encoded for the web with captions and an audio-described edition.</figcaption>
        @elseif ($block['caption'])
            <figcaption class="mt-3 text-sm text-muted">{{ $block['caption'] }}</figcaption>
        @endif
    </figure>
    @if ($edition)
        <details class="mt-4">
            <summary class="min-h-11 cursor-pointer py-2 underline">Play the audio-described version</summary>
            <video class="mt-3 block max-h-180 w-full rounded object-cover" controls preload="none" @if ($block['poster']) poster="{{ $block['poster'] }}" @endif aria-label="{{ $edition['title'] }} with audio description">
                <source src="{{ $edition['audioDescribed'] }}">
                <track kind="captions" src="{{ $edition['captions'] }}" srclang="en" label="English">
                <a href="{{ $edition['audioDescribed'] }}">Open the audio-described film file</a>
            </video>
        </details>
        <p><a class="inline-block min-h-11 py-2 underline" href="{{ $edition['transcript'] }}">Read the descriptive transcript</a></p>
    @else
        <p class="mt-4"><a class="group inline-flex items-center gap-2 hover:underline" href="{{ $block['url'] }}">Open the film file<x-showcase.arrow /></a></p>
    @endif
</section>
@endif
