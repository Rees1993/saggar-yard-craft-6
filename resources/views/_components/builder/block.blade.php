@props(['block'])
@switch($block['type'])
    @case('textBlock') @include('_blade._blocks.textBlock') @break
    @case('imageBlock') @include('_blade._blocks.imageBlock') @break
    @case('galleryBlock') @include('_blade._blocks.galleryBlock') @break
    @case('quoteBlock') @include('_blade._blocks.quoteBlock') @break
    @case('ctaBlock') @include('_blade._blocks.ctaBlock') @break
    @case('relatedBlock') @include('_blade._blocks.relatedBlock') @break
    @case('videoBlock') @include('_blade._blocks.videoBlock') @break
    @case('mapBlock') @include('_blade._blocks.mapBlock') @break
    @case('hoursBlock') @include('_blade._blocks.hoursBlock') @break
@endswitch
