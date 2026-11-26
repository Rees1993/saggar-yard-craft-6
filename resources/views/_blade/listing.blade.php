@craftPaginate($page['query'])
@php($page = $finishPagination($page, $paginate, $paginatedItems))
<x-layouts.site :page="$page">
    <header class="wrap py-12 motion-safe:animate-enter md:pt-16 md:pb-20"><p class="mb-6 text-eyebrow uppercase">{{ $page['site']['name'] }}</p><h1 class="mb-6 font-serif text-display text-balance">{{ $page['title'] }}</h1><p class="max-w-[65ch] text-xl">{{ $page['intro'] }}</p></header>
    <section class="wrap pb-30" aria-label="{{ $page['title'] }}">
        <x-showcase.card-grid :cards="$page['cards']" :heading-level="2" />
        <x-showcase.pagination :pagination="$page['pagination']" />
    </section>
</x-layouts.site>
