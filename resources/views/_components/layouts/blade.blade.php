{{-- Blade renderer base layout. Markup must match the Twig/Inertia/Headless layouts (parity contract). --}}
@props(['title' => null])
<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>{{ $title ?? config('showcase.name') }} · Blade</title>
    @vite(['resources/css/app.css'])
    @craftHead
</head>
<body class="bg-paper font-sans leading-normal text-ink antialiased">
    @craftBeginBody
    <x-showcase.switcher />
    {{ $slot }}
    @craftEndBody
</body>
</html>
