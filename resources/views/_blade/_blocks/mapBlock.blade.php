<section class="wrap py-16 md:py-30">
    <h2 class="mb-8 font-serif text-title text-balance">Find us</h2>
    <p class="text-[1.375rem]">{{ $block['location'] }}</p>
    <div class="my-6 h-105 empty:invisible" data-museum-map data-latitude="{{ $block['latitude'] }}" data-longitude="{{ $block['longitude'] }}" data-label="{{ $block['location'] }}" role="region" aria-label="Map showing {{ $block['location'] }}"></div>
    <p><a class="group inline-flex items-center gap-2 hover:underline" href="https://www.openstreetmap.org/?mlat={{ $block['latitude'] }}&amp;mlon={{ $block['longitude'] }}#map=16/{{ $block['latitude'] }}/{{ $block['longitude'] }}">Get directions on OpenStreetMap<x-showcase.arrow /></a></p>
</section>
