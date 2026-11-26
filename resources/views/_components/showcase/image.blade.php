@props(['image', 'sizes' => '100vw', 'eager' => false])
@if ($image)
<img src="{{ $image['src'] }}" srcset="{{ $image['srcset'] }}" sizes="{{ $sizes }}" width="{{ $image['width'] }}" height="{{ $image['height'] }}" style="{{ $image['style'] }}" alt="{{ $image['alt'] }}" loading="{{ $eager ? 'eager' : 'lazy' }}" @if ($eager) fetchpriority="high" @endif decoding="async" {{ $attributes->class('bg-cover') }}>
@endif
