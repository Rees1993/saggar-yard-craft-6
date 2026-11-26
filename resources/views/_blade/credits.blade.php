<x-layouts.site :page="$page">
<header class="wrap py-12 motion-safe:animate-enter md:pt-16 md:pb-20"><p class="mb-6 text-eyebrow uppercase">The showcase</p><h1 class="mb-6 font-serif text-display text-balance">Photography & credits</h1><p class="max-w-[65ch] text-xl">Openly licensed photographs from Wikimedia Commons illustrate this fictional museum. They do not depict its staff, collection or premises.</p></header>
<section class="wrap pb-30">
    <ul class="grid gap-8">@foreach ($page['credits'] as $image)<li><h2 class="mb-3 font-serif text-[1.625rem] leading-[1.1] tracking-[-0.045em] text-balance">{{ $image['title'] }}</h2><p class="wrap-anywhere">{{ $image['credit'] }}</p><a class="group mt-2 inline-flex items-center gap-2 hover:underline" href="{{ $image['url'] }}">View image<x-showcase.arrow /></a></li>@endforeach</ul>
    @foreach ($page['films'] as $film)<p class="mt-8">Film: {{ $film }}</p>@endforeach
</section>
</x-layouts.site>
