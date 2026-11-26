@props(['href' => null, 'label', 'variant' => 'primary'])
@php($colours = ['primary' => 'bg-kiln text-paper hover:bg-ink', 'inverse' => 'bg-kiln text-paper hover:bg-paper hover:text-ink'][$variant])
@php($classes = 'group inline-flex min-h-12 items-center justify-center gap-2.5 rounded py-3 pr-5 pl-5.5 text-ui font-medium '.$colours)
@if ($href)
<a {{ $attributes->class($classes) }} href="{{ $href }}">{{ $label }}<x-showcase.arrow /></a>
@else
<button {{ $attributes->class($classes) }} type="submit">{{ $label }}<x-showcase.arrow /></button>
@endif
