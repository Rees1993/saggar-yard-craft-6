@if (isset($page['query'])) @craftPaginate($page['query'])
@php($page = $finishPagination($page, $paginate, $paginatedItems)) @endif
<x-layouts.site :page="$page">
<header class="wrap py-12 motion-safe:animate-enter md:pt-16 md:pb-20">
    <nav class="mb-10 flex flex-wrap gap-3 text-sm" aria-label="Breadcrumb"><a class="hover:underline" href="{{ $page['site']['homeUrl'] }}">Home</a><span aria-hidden="true">/</span>@foreach ($page['breadcrumbs'] as $ancestor)<a class="hover:underline" href="{{ $ancestor['url'] }}">{{ $ancestor['title'] }}</a><span aria-hidden="true">/</span>@endforeach<span aria-current="page">{{ $page['entryTitle'] }}</span></nav>
    <p class="mb-6 text-eyebrow uppercase">{{ $page['eyebrow'] }}</p>
    <h1 class="mb-6 max-w-300 font-serif text-display text-balance max-md:wrap-anywhere">{{ $page['entryTitle'] }}</h1>
    @if ($page['summary'])<p class="max-w-[65ch] text-xl">{{ $page['summary'] }}</p>@endif
    @switch($page['section'])
        @case('exhibitions')
            <p class="mt-7">@if ($page['facts']['permanent'])Permanent collection
            @else
                @if ($page['facts']['start'])<time datetime="{{ $page['facts']['start']['iso'] }}">{{ $page['facts']['start']['label'] }}</time>@endif
@if ($page['facts']['end']) — <time datetime="{{ $page['facts']['end']['iso'] }}">{{ $page['facts']['end']['label'] }}</time>@endif
            @endif</p>
            @break
        @case('events')
            <p class="mt-7">@if ($page['facts']['date'])<time datetime="{{ $page['facts']['date']['iso'] }}">{{ $page['facts']['date']['label'] }}</time>@endif
@if ($page['facts']['location']) · {{ $page['facts']['location'] }}@endif</p>
            @if ($page['facts']['booking'])<x-showcase.button :href="$page['facts']['booking']['url']" :label="$page['facts']['booking']['label']" class="mt-8" />@endif
            @break
        @case('news')
            <p class="mt-7"><time datetime="{{ $page['facts']['date']['iso'] }}">{{ $page['facts']['date']['label'] }}</time></p>
            @break
        @case('artists')
            @if ($page['facts']['nationality'])<p class="mt-7">{{ $page['facts']['nationality'] }}</p>@endif
            @break
    @endswitch
</header>
@if ($page['image'])<div class="wrap"><x-showcase.image :image="$page['image']" :eager="true" class="block aspect-4/3 max-h-180 w-full rounded object-cover md:aspect-[16/8]" /></div>@endif
@foreach ($page['blocks'] as $block)<x-builder.block :block="$block" />@endforeach
@if (isset($page['body']))<section class="wrap py-16 md:py-30"><x-showcase.prose :body="$page['body']" /></section>@endif
@if (count($page['gallery'] ?? []))<section class="wrap py-16 md:py-30"><h2 class="mb-8 font-serif text-title text-balance">Selected works</h2><div class="grid gap-6 md:grid-cols-2">@foreach ($page['gallery'] as $image)<x-showcase.image :image="$image" sizes="(min-width: 768px) 50vw, 100vw" class="aspect-4/3 max-h-140 size-full rounded object-cover" />@endforeach</div></section>@endif
@foreach ($page['related'] as $section)<x-showcase.card-section :heading="$section['heading']" :cards="$section['cards']" />@endforeach
@if ($page['contactDemo'] ?? false)<x-showcase.contact-demo />@endif
@if ($page['contactEmail'] ?? '')<section class="wrap py-16 md:py-30"><div class="mx-auto max-w-190"><x-showcase.button :href="'mailto:'.$page['contactEmail']" label="Email the museum" /></div></section>@endif
@if ($page['section'] === 'topics')
<section class="wrap py-16 md:py-30">
    <h2 class="mb-8 font-serif text-title text-balance">Explore {{ mb_strtolower($page['entryTitle']) }}</h2>
    <x-showcase.card-grid :cards="$page['cards']" empty="More stories on this topic are on their way." />
    <x-showcase.pagination :pagination="$page['pagination']" />
</section>
@endif
@if (count($page['topics']))<nav class="wrap flex flex-wrap gap-6 pb-16" aria-label="Topics"><span>Explore:</span>@foreach ($page['topics'] as $topic)<a class="underline underline-offset-5" href="{{ $topic['url'] }}">{{ $topic['title'] }}</a>@endforeach</nav>@endif
</x-layouts.site>
