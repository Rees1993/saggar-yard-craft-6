@props(['card', 'headingLevel' => 3])
<article class="min-w-0">
    <a class="group block" href="{{ $card['url'] }}">
        @if ($card['image'])<div class="aspect-4/3 overflow-hidden rounded bg-surface"><x-showcase.image :image="$card['image']" class="size-full object-cover motion-safe:transition-transform motion-safe:duration-600 motion-safe:ease-soft motion-safe:group-hover:scale-103" sizes="(min-width: 1440px) 419px, (min-width: 1024px) calc((100vw - 160px) / 3), (min-width: 768px) calc((100vw - 96px) / 2), calc(100vw - 32px)" /></div>@endif
        <div class="pt-6">
            <p class="mb-3 text-eyebrow uppercase">{{ $card['section'] }}@if ($card['permanent']) · Permanent
            @elseif ($card['date']) · <time datetime="{{ $card['date']['iso'] }}">{{ $card['date']['label'] }}</time>@endif</p>
            <h{{ $headingLevel }} class="flex justify-between gap-4 font-serif text-card text-balance{{ $headingLevel == 2 ? ' leading-[1.1]' : '' }}">{{ $card['title'] }}<x-showcase.arrow class="mt-2.5" /></h{{ $headingLevel }}>
            @if ($card['summary'])<p class="mt-4 text-muted">{{ $card['summary'] }}</p>@endif
        </div>
    </a>
</article>
