@if ($block['eventList'] && count($block['cards']))
<section class="bg-kiln py-16 text-paper md:py-30">
    <div class="wrap">
        <h2 class="mb-12 text-[clamp(3rem,14vw,5rem)] leading-none font-medium tracking-[-0.055em] uppercase md:mb-20 md:text-programme">{{ $block['heading'] ?: 'Events & workshops' }}</h2>
        <div>
            @foreach ($block['cards'] as $item)
            <article class="group relative border-b border-paper/20 after:absolute after:-bottom-px after:left-0 after:h-px after:w-0 after:bg-paper/65 focus-within:after:w-full hover:after:w-full motion-safe:after:transition-[width] motion-safe:after:duration-500">
                <a class="grid min-h-30 grid-cols-[1fr_auto] items-center gap-4 py-6 md:grid-cols-[2fr_7fr_3fr] md:gap-6" href="{{ $item['url'] }}">
                    <p class="col-span-full text-sm md:col-span-1 md:text-base"><time class="flex gap-2 md:block" datetime="{{ $item['programmeDate']['iso'] }}">{{ $item['programmeDate']['label'] }}<span class="md:block">{{ $item['year'] }}</span></time></p>
                    <div><h3 class="font-serif text-card text-balance lg:text-[2.5rem]">{{ $item['title'] }}</h3>@if ($item['summary'])<p class="mt-3 max-w-[55ch] text-ui/[1.5]">{{ $item['summary'] }}</p>@endif</div>
                    <span class="flex items-center justify-end gap-6 pl-2"><span class="hidden translate-y-2.5 opacity-0 group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:translate-y-0 group-hover:opacity-100 motion-safe:transition lg:inline">See event</span><x-showcase.arrow /></span>
                </a>
            </article>
            @endforeach
        </div>
    </div>
</section>
@elseif (! $block['eventList'])
<x-showcase.card-section :heading="$block['heading'] ?: 'Explore more'" :cards="$block['cards']" />
@endif
