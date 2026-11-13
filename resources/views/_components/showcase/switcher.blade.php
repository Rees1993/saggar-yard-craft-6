{{-- Renderer switcher. Same markup and classes as _twig/_partials/switcher.twig and resources/js/ui/Switcher.tsx. --}}
@php($showcase = \App\Support\Showcase::switcher())
@php($active = collect($showcase['renderers'])->firstWhere('key', $showcase['current']))
<nav class="sticky top-0 z-60 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 bg-ink px-4 py-2 text-[0.8125rem]/[1.43] text-paper md:justify-start md:px-[max(2rem,calc((100%-90rem)/2))]" aria-label="Renderer">
    <span class="text-eyebrow font-semibold uppercase">Craft CMS 6 showcase <span class="hidden font-normal tracking-normal normal-case opacity-80 md:inline">· same page, rendered with</span></span>
    <ul class="flex gap-1">
        @foreach ($showcase['renderers'] as $renderer)
            <li><a class="inline-flex min-h-9 items-center rounded px-2.5 hover:bg-paper/15 aria-[current=page]:bg-kiln md:px-3.5" href="{{ $renderer['url'].$showcase['path'] }}" @if ($renderer['key'] === $showcase['current']) aria-current="page" @endif>{{ $renderer['label'] }}</a></li>
        @endforeach
    </ul>
    @if ($active)<span class="ml-auto hidden text-xs opacity-80 md:inline">{{ $active['stack'] }}</span>@endif
</nav>
