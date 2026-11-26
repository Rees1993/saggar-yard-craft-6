<section class="wrap py-16 md:py-30">
    <div class="md:grid md:grid-cols-[1.5fr_1fr] md:items-start md:gap-x-16 md:gap-y-6">
        <h2 class="mb-6 font-serif text-title text-balance md:row-span-2 md:mb-0">{{ $block['heading'] }}</h2>
        @if ($block['summary'])<p class="text-xl">{{ $block['summary'] }}</p>@endif
        @if ($block['link'])<x-showcase.button :href="$block['link']['url']" :label="$block['link']['label']" class="mt-8 md:mt-0 md:justify-self-start" />@endif
    </div>
</section>
