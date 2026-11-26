@props(['site'])
<footer class="bg-ink pt-16 pb-6 text-paper md:pt-20">
    <div class="wrap">
        <div class="grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-[1.5fr_1fr_1fr] md:gap-8 lg:grid-cols-[6fr_3fr_3fr] lg:gap-16">
            <div class="col-span-2 md:col-span-1">
                <h2 class="mb-8 max-w-[10ch] font-serif text-5xl leading-[1.1] tracking-[-0.045em] text-balance">Step inside<br>the potbank.</h2>
                <p class="mb-4 max-w-[34ch] max-md:text-sm">Galleries, workshops and a working bottle oven in Stoke-on-Trent.</p>
                <x-showcase.button :href="\App\Support\Showcase::url('blade', 'visit')" label="Plan your visit" variant="inverse" class="mt-8 max-md:text-sm" />
            </div>
            <div class="text-sm md:text-base">
                <h3 class="mb-6 font-medium">Come and see us</h3>
                <p class="mb-4">{{ $site['settings']['locationName'] }}</p>
                @foreach ($site['settings']['openingHours'] as $row)<p class="mb-4">{{ $row['days'] }} <span class="ml-3">{{ $row['hours'] }}</span></p>@endforeach
                <x-showcase.text-link :href="\App\Support\Showcase::url('blade', 'visit')" label="Opening times & access" class="max-md:text-sm" />
            </div>
            <div>
                <h3 class="mb-6 font-medium max-md:text-sm">Keep in touch</h3>
                @if ($site['settings']['contactEmail'])<a class="wrap-anywhere hover:underline max-md:text-sm" href="mailto:{{ $site['settings']['contactEmail'] }}">{{ $site['settings']['contactEmail'] }}</a>@endif
                <div class="mt-6 grid justify-items-start">@foreach ($site['settings']['socialLinks'] as $row)<a class="inline-flex min-h-11 items-center hover:underline max-md:text-sm" href="{{ $row['url'] }}" rel="noopener">{{ $row['network'] }}</a>@endforeach</div>
            </div>
        </div>
        <a class="mt-16 mb-8 block text-signature font-semibold max-md:text-[11.3vw] whitespace-nowrap uppercase md:mt-30 md:mb-12" href="{{ $site['homeUrl'] }}">{{ $site['name'] }}</a>
        <div class="border-t border-paper/25 py-6 text-xs md:flex md:items-center md:justify-between md:gap-10">
            @if ($site['settings']['summary'])<p class="max-w-[70ch]">{{ $site['settings']['summary'] }}</p>@endif
            <a class="mt-4 inline-flex min-h-11 items-center hover:underline md:mt-0" href="{{ \App\Support\Showcase::url('blade', 'credits') }}">Photography & credits</a>
        </div>
    </div>
</footer>
