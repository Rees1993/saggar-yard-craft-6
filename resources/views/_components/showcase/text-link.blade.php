@props(['href', 'label'])
<a {{ $attributes->class('group mt-6 inline-flex min-h-11 items-center gap-2 text-ui/[1.5] font-medium underline decoration-1 underline-offset-5') }} href="{{ $href }}">{{ $label }}<x-showcase.arrow /></a>
