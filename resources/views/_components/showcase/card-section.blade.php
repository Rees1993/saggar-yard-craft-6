@props(['heading', 'cards'])
@if (count($cards))
<section class="wrap py-16 md:py-30">
    <h2 class="mb-8 font-serif text-title text-balance">{{ $heading }}</h2>
    <x-showcase.card-grid :cards="$cards" />
</section>
@endif
