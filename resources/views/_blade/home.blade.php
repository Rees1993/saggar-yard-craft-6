@php($words = $page['words'])
@php($zoom = 'size-full object-cover motion-safe:transition-transform motion-safe:duration-600 motion-safe:ease-soft motion-safe:group-hover:scale-103')
<x-layouts.site :page="$page">


<section class="group pt-12 pb-6 md:pt-16" data-poster>
    <div class="wrap">
        @if ($page['homeEyebrow'])<p class="mb-8 max-w-[24ch] text-[0.6875rem] leading-[1.4] tracking-[0.06em] text-kiln uppercase md:mx-auto md:mb-10 md:max-w-none md:text-center md:text-eyebrow">{{ $page['homeEyebrow'] }}</p>@endif
        <h1 class="mb-12 text-[17.9vw] leading-[0.88] font-[650] tracking-[-0.03em] text-nowrap uppercase group-data-[motion]:motion-safe:animate-poster-in md:mb-20 md:text-poster"><span class="block text-center">{{ count($words) > 2 ? implode(' ', array_slice($words, 0, -2)) : implode(' ', $words) }}</span> <span class="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-[0.85em] md:mt-6 md:flex-nowrap md:justify-between md:gap-6 md:text-[0.67em]">@if (count($words) > 2)<span>{{ $words[count($words) - 2] }}</span>@endif
@if ($page['image'])<span class="relative order-3 mt-4 block h-37.5 w-full flex-none overflow-hidden md:order-none md:mt-0 md:h-[clamp(6.25rem,11vw,10.625rem)] md:w-auto md:flex-1" aria-hidden="true"><x-showcase.image :image="$page['image']" :eager="true" sizes="(min-width: 768px) 35vw, calc(100vw - 2rem)" class="block size-full object-cover" /></span>@endif
@if (count($words) > 2) <span>{{ $words[count($words) - 1] }}</span>@endif</span></h1>
        <div class="max-w-150 md:mx-auto md:max-w-162.5">
            <p class="font-serif text-[1.75rem] leading-[1.2] tracking-[-0.035em] md:text-lead">{{ $page['summary'] }}</p>
            <x-showcase.button :href="\App\Support\Showcase::url('blade', 'visit')" label="Plan your visit" class="mt-8" />
        </div>
        <div class="mt-12 flex items-end justify-between gap-4 text-xs md:mt-16 md:items-start md:gap-6 md:text-[0.8125rem]">
            @if ($page['tagline'])<span class="max-w-[16ch] md:max-w-none">{{ $page['tagline'] }}</span>@endif
            <a class="group inline-flex min-h-11 items-center gap-3 hover:underline md:gap-2" href="#exhibitions">Explore the galleries<x-showcase.arrow direction="down" /></a>
        </div>
    </div>
</section>
<section class="py-16 md:py-30" id="visit">
    <div class="wrap grid items-center gap-10 md:grid-cols-2 lg:gap-[8%]">
        @if ($page['visitImage'])<a class="group block h-100 overflow-hidden rounded md:h-120 lg:h-140" href="{{ \App\Support\Showcase::url('blade', 'about') }}" aria-label="Explore the museum’s story"><x-showcase.image :image="$page['visitImage']" sizes="(min-width: 768px) 50vw, 100vw" :class="$zoom" /></a>@endif
        <div class="max-md:row-start-1">
            <p class="mb-6 text-eyebrow uppercase">A working potbank, turned museum</p>
            <h2 class="mb-8 max-w-[8ch] font-serif text-[3.5rem] leading-[1.1] tracking-[-0.045em] text-balance md:text-[clamp(3rem,5.6vw,5rem)]">Visit the potbank.</h2>
            <p class="text-[1.375rem]">{{ $page['site']['settings']['locationName'] }}</p>
            <div class="my-6">@foreach ($page['site']['settings']['openingHours'] as $row)<p class="flex justify-between gap-6 border-b border-ink/15 py-3">{{ $row['days'] }} <span>{{ $row['hours'] }}</span></p>@endforeach</div>
            @if ($page['site']['settings']['admission'])<p>{{ $page['site']['settings']['admission'] }}</p>@endif
            <x-showcase.text-link :href="\App\Support\Showcase::url('blade', 'visit')" label="Visiting information" />
        </div>
    </div>
</section>

@if (count($page['featured']))
<section class="bg-surface py-16 md:py-30" id="exhibitions">
    <div class="wrap">
        <div class="mb-12 grid items-end gap-6 md:mb-16 md:grid-cols-[1.3fr_1fr] md:gap-8 lg:grid-cols-2 lg:gap-12">
            <div><p class="mb-6 text-eyebrow uppercase">In the galleries</p><h2 class="text-[12vw] leading-[1.1] tracking-[-0.055em] text-balance uppercase md:text-shout">Exhibitions</h2></div>
            <div class="max-w-90 md:justify-self-end">@if ($page['intro'])<p>{{ $page['intro'] }}</p>@endif<x-showcase.text-link :href="\App\Support\Showcase::url('blade', 'exhibitions')" label="See all exhibitions" /></div>
        </div>
        <div class="grid gap-12 md:grid-cols-3 md:gap-6 lg:gap-8">
            @foreach ($page['featured'] as $item)
            <article class="min-w-0">
                <a class="group block" href="{{ $item['url'] }}">
                    <div class="aspect-4/3 overflow-hidden rounded md:aspect-4/5"><x-showcase.image :image="$item['image']" sizes="(min-width: 768px) 30vw, 100vw" :class="$zoom" /></div>
                    <div class="pt-6">
                        <p class="mb-3 text-eyebrow uppercase">{{ $item['section'] }}@if ($item['permanent']) · Permanent
@elseif ($item['date']) · <time datetime="{{ $item['date']['iso'] }}">{{ $item['date']['label'] }}</time>@endif</p>
                        <h3 class="mb-4 flex justify-between gap-4 font-serif text-[2.25rem] leading-[1.15] tracking-[-0.045em] text-balance underline-offset-7 group-hover:underline md:text-[clamp(1.75rem,2.8vw,2.5rem)]">{{ $item['title'] }}<x-showcase.arrow /></h3>
                        <p class="text-muted">{{ $item['summary'] }}</p>
                    </div>
                </a>
            </article>
            @endforeach
        </div>
    </div>
</section>
@endif
@foreach ($page['blocks'] as $block)<x-builder.block :block="$block" />@endforeach

</x-layouts.site>
