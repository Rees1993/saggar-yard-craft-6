@props(['pagination'])
@if ($pagination->totalPages > 1)
    @php($link = 'group inline-flex items-center gap-1.5 rounded border border-ink/15 px-4.5 py-3 hover:underline aria-[current=page]:bg-ink aria-[current=page]:text-paper')
    <nav class="flex flex-wrap items-center justify-center gap-3 pt-16" aria-label="Pagination">
        @if ($pagination->getPrevUrl())<a class="{{ $link }}" href="{{ $pagination->getPrevUrl() }}" rel="prev"><x-showcase.arrow direction="left" /> Previous</a>@endif
        @foreach ($pagination->getDynamicRangeUrls(5) as $number => $url)<a class="{{ $link }}" href="{{ $url }}" @if ($number == $pagination->currentPage) aria-current="page" @endif aria-label="Page {{ $number }}">{{ $number }}</a>@endforeach
        @if ($pagination->getNextUrl())<a class="{{ $link }}" href="{{ $pagination->getNextUrl() }}" rel="next">Next <x-showcase.arrow /></a>@endif
    </nav>
@endif
