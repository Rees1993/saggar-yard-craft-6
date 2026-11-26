<x-layouts.site :page="$page">
<section class="wrap min-h-[65svh] py-24">
    <p class="mb-6 text-eyebrow uppercase">404 · A wrong turn</p>
    <h1 class="font-serif text-display text-balance">This page isn’t<br>in the collection.</h1>
    <p class="mt-6">It may have moved, or the address may be incomplete.</p>
    <div class="mt-8 flex flex-col items-start gap-6 md:flex-row md:items-baseline"><x-showcase.button :href="\App\Support\Showcase::url('blade')" label="Back to the museum" /><a class="hover:underline" href="{{ \App\Support\Showcase::url('blade', 'search') }}">Search the site</a></div>
</section>
</x-layouts.site>
