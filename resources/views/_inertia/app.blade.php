{{-- Root view for the front-end Inertia renderer (inertia.* host). Never name it "app" — that's Craft's CP root view.
     Uses Inertia v3's Blade components (recommended over @inertiaHead/@inertia; supports SSR head fallback). --}}
<!DOCTYPE html>
<html lang="{{ $page['props']['page']['site']['language'] ?? $page['props']['page']['language'] ?? str_replace('_', '-', app()->getLocale()) }}">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <link rel="preload" href="{{ Vite::asset('node_modules/@fontsource-variable/inter-tight/files/inter-tight-latin-wght-normal.woff2') }}" as="font" type="font/woff2" crossorigin="anonymous">
    <link rel="preload" href="{{ Vite::asset('node_modules/@fontsource-variable/playfair-display/files/playfair-display-latin-wght-normal.woff2') }}" as="font" type="font/woff2" crossorigin="anonymous">
    @viteReactRefresh
    @vite(['resources/css/app.css', 'resources/js/inertia/app.tsx'])
    <x-inertia::head>
        <title>{{ config('showcase.name') }} · Inertia</title>
    </x-inertia::head>
</head>
<body class="bg-paper font-sans leading-normal text-ink antialiased has-[dialog[open]]:overflow-hidden">
    <x-inertia::app />
</body>
</html>
