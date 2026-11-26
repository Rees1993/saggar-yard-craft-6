@props(['site'])
<header class="pt-4 md:pt-6">
    <div class="group wrap flex min-h-18 flex-wrap items-center justify-between gap-3 rounded bg-surface px-4 py-3 md:min-h-20 md:flex-nowrap md:gap-8 md:px-6 md:py-4.5" data-menu-root>
        <a class="shrink-0 text-[clamp(1.125rem,5.6vw,1.375rem)] leading-[0.95] font-[650] tracking-[-0.03em] uppercase md:text-2xl lg:text-[1.625rem]" href="{{ $site['homeUrl'] }}" aria-label="{{ $site['name'] }} — home">{{ $site['name'] }}</a>
        <nav class="flex flex-wrap items-center gap-x-4 max-md:group-data-[menu-ready]:hidden lg:gap-x-6" aria-label="Main navigation">
            @foreach ($site['navigation'] as $link)<a class="inline-flex min-h-11 items-center text-sm underline-offset-5 hover:underline aria-[current=page]:underline lg:text-ui/[1.5]" href="{{ $link['url'] }}"@if ($link['current']) aria-current="page" @endif>{{ $link['title'] }}</a>@endforeach
        </nav>
        <button class="inline-flex min-h-11 items-center gap-2 rounded border border-current px-3 py-2.5 text-sm md:hidden" type="button" aria-controls="mobile-menu" aria-expanded="false" data-menu-toggle hidden>Menu <span aria-hidden="true">☰</span></button>
    </div>
</header>
<dialog id="mobile-menu" class="m-0 h-dvh max-h-none w-full max-w-none border-0 bg-ink p-6 text-paper backdrop:bg-ink" aria-labelledby="mobile-menu-title">
    <div class="flex items-center justify-between gap-4"><h2 id="mobile-menu-title" class="font-serif text-[1.625rem] leading-[1.1] tracking-[-0.045em]">{{ $site['name'] }}</h2><button class="min-h-11 rounded border border-current px-4 py-2.5" type="button" data-menu-close autofocus>Close <span aria-hidden="true">×</span></button></div>
    <nav class="mt-10 grid" aria-label="Mobile navigation">
        @foreach ($site['navigation'] as $link)<a class="group flex items-center justify-between border-b border-paper/25 py-4 font-serif text-[2rem] leading-[1.2] hover:underline" href="{{ $link['url'] }}"@if ($link['current']) aria-current="page" @endif>{{ $link['title'] }}<x-showcase.arrow /></a>@endforeach
    </nav>
</dialog>
