@props(['page'])
<!DOCTYPE html>
<html lang="{{ $page['site']['language'] }}">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>{{ $page['title'] }}@if ($page['title'] !== $page['site']['name']) · {{ $page['site']['name'] }}@endif</title>
    <meta name="description" content="{{ $page['description'] }}">
    <link rel="canonical" href="{{ $page['canonical'] }}">
    <meta property="og:title" content="{{ $page['title'] }}">
    <meta property="og:description" content="{{ $page['description'] }}">
    <meta property="og:type" content="{{ $page['socialType'] }}">
    <meta property="og:url" content="{{ $page['canonical'] }}">
    <meta property="og:site_name" content="{{ $page['site']['name'] }}">
    @if ($page['socialImage'])<meta property="og:image" content="{{ $page['socialImage']['url'] }}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="{{ $page['socialImage']['alt'] }}">@endif
    @if ($page['noindex'])<meta name="robots" content="noindex, follow">@endif
    <meta name="twitter:card" content="summary_large_image">
    <meta name="theme-color" content="#f6f0e6">
    <link rel="icon" href="/favicon.ico">
    <link rel="preload" href="{{ Vite::asset('node_modules/@fontsource-variable/inter-tight/files/inter-tight-latin-wght-normal.woff2') }}" as="font" type="font/woff2" crossorigin="anonymous">
    <link rel="preload" href="{{ Vite::asset('node_modules/@fontsource-variable/playfair-display/files/playfair-display-latin-wght-normal.woff2') }}" as="font" type="font/woff2" crossorigin="anonymous">
    @vite(['resources/css/app.css', 'resources/js/museum.js'])
    @craftHead
</head>
<body class="bg-paper font-sans leading-normal text-ink antialiased has-[dialog[open]]:overflow-hidden">
    @craftBeginBody
    <a class="fixed top-3 left-8 z-100 -translate-y-[200%] bg-paper px-6 py-4 text-ink focus:translate-y-0" href="#main">Skip to content</a>
    <x-showcase.switcher />
    <x-showcase.header :site="$page['site']" />
    <main id="main" tabindex="-1">{{ $slot }}</main>
    <x-showcase.footer :site="$page['site']" />
    @craftEndBody
</body>
</html>
