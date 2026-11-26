@if (isset($page['query'])) @craftPaginate($page['query'])
@php($page = $finishPagination($page, $paginate, $paginatedItems)) @endif
<x-layouts.site :page="$page">
<header class="wrap py-12 motion-safe:animate-enter md:pt-16 md:pb-20">
    <p class="mb-6 text-eyebrow uppercase">Explore the museum</p><h1 class="mb-6 font-serif text-display text-balance">Search</h1>
    <form class="mt-10 max-w-190" action="{{ \App\Support\Showcase::url('blade', 'search') }}" method="get">
        <label class="mb-3 block" for="search-query">Search exhibitions, events, makers and stories</label>
        <div class="flex flex-col gap-4 md:flex-row"><input class="w-full min-w-0 flex-1 rounded border border-current bg-transparent p-4" id="search-query" name="q" type="search" value="{{ $page['q'] }}" maxlength="200" placeholder="Try ceramics or glass"><x-showcase.button label="Search" /></div>
    </form>
</header>
<section class="wrap pb-30" aria-label="Search results">
@if ($page['q'] !== '')
    <h2 class="mb-8 font-serif text-card leading-[1.1] text-balance">{{ $page['pagination']->total }} {{ $page['pagination']->total == 1 ? 'result' : 'results' }} for “{{ $page['q'] }}”</h2>
    <x-showcase.card-grid :cards="$page['cards']" empty="No matches yet. Try a maker’s name, a material or a shorter search." />
    <x-showcase.pagination :pagination="$page['pagination']" />
@else
    <p>Enter a word or phrase to explore the collection.</p>
@endif
</section>
</x-layouts.site>
