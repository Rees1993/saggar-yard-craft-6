{{-- Root view for the front-end Inertia renderer (inertia.* host). Never name it "app" — that's Craft's CP root view.
     Uses Inertia v3's Blade components (recommended over @inertiaHead/@inertia; supports SSR head fallback). --}}
<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    @viteReactRefresh
    @vite(['resources/css/app.css', 'resources/js/inertia/app.tsx'])
    <x-inertia::head>
        <title>{{ config('showcase.name') }} · Inertia</title>
    </x-inertia::head>
</head>
<body class="bg-paper font-sans leading-normal text-ink antialiased">
    <x-inertia::app />
</body>
</html>
