@props(['cards', 'headingLevel' => 3, 'empty' => 'There’s nothing here just yet. Please check back soon.'])
<div class="grid gap-12 md:grid-cols-2 md:gap-x-8 md:gap-y-16 lg:grid-cols-3">
    @forelse ($cards as $card)<x-showcase.card :card="$card" :heading-level="$headingLevel" />@empty<p>{{ $empty }}</p>@endforelse
</div>
