{{-- Renderer switcher. Same markup as _twig/_partials/switcher.twig and resources/js/ui/Switcher.tsx. --}}
@php($showcase = \App\Support\Showcase::switcher())
@php($active = collect($showcase['renderers'])->firstWhere('key', $showcase['current']))
<nav class="switcher" aria-label="Renderer">
    <span class="switcher__brand">{{ $showcase['name'] }}</span>
    <ul class="switcher__list">
        @foreach ($showcase['renderers'] as $renderer)
            <li>
                <a class="switcher__link" href="{{ $renderer['url'].$showcase['path'] }}" @if ($renderer['key'] === $showcase['current']) aria-current="page" @endif>{{ $renderer['label'] }}</a>
            </li>
        @endforeach
    </ul>
    @if ($active)<span class="switcher__stack">{{ $active['stack'] }}</span>@endif
</nav>
