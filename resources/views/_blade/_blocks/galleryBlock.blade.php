<section class="wrap py-16 md:py-30">
    @if ($block['heading'])<h2 class="mb-8 font-serif text-title text-balance">{{ $block['heading'] }}</h2>@endif
    <div class="grid gap-6 md:grid-cols-2">@foreach ($block['images'] as $image)<x-showcase.image :image="$image" sizes="(min-width: 768px) 50vw, 100vw" class="aspect-4/3 max-h-140 size-full rounded object-cover" />@endforeach</div>
</section>
