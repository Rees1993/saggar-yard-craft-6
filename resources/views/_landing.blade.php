{{-- Showcase landing page (root host): explains the project and links to each renderer. --}}
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>{{ $name }} · Craft 6 Showcase</title>
    @vite(['resources/css/app.css'])
</head>
<body class="bg-paper font-sans leading-normal text-ink antialiased">
    <main class="wrap flex min-h-[80vh] max-w-3xl flex-col justify-center gap-6 py-16">
        <p class="text-eyebrow text-kiln uppercase">Craft CMS 6 · Laravel 13</p>
        <h1 class="font-serif text-display text-balance">{{ $name }}</h1>
        <p class="text-lg text-muted">One Craft 6 site, one set of content, rendered four different ways. Pick a renderer, then use the switcher bar to flip any page between them.</p>

        <div class="grid gap-4 sm:grid-cols-2">
            @foreach ($renderers as $renderer)
                <a class="block rounded border border-ink/15 p-6 hover:border-kiln motion-safe:transition-colors" href="{{ $renderer['url'] }}/">
                    <span class="font-serif text-card">{{ $renderer['label'] }}</span>
                    <p class="mt-1 text-sm text-muted">{{ $renderer['stack'] }}</p>
                </a>
            @endforeach
        </div>

        <p class="text-lg text-muted"><a class="underline underline-offset-5" href="{{ url('/admin') }}">Control panel</a> · <a class="underline" href="{{ $renderers['twig']['url'] }}/api">GraphQL API</a></p>
    </main>
</body>
</html>
