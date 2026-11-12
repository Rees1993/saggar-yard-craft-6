{{-- Showcase landing page (root host): explains the project and links to each renderer. --}}
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>{{ $name }} · Craft 6 Showcase</title>
    @vite(['resources/css/app.css'])
</head>
<body>
    <main class="placeholder">
        <p class="eyebrow">Craft CMS 6 · Laravel 13</p>
        <h1 class="display">{{ $name }}</h1>
        <p class="lede">One Craft 6 site, one set of content, rendered four different ways. Pick a renderer, then use the switcher bar to flip any page between them.</p>

        <div class="renderer-grid">
            @foreach ($renderers as $renderer)
                <a class="renderer-card" href="{{ $renderer['url'] }}/">
                    <span class="renderer-card__title">{{ $renderer['label'] }}</span>
                    <p class="renderer-card__stack">{{ $renderer['stack'] }}</p>
                </a>
            @endforeach
        </div>

        <p class="lede"><a class="underline" href="{{ url('/admin') }}">Control panel</a> · <a class="underline" href="{{ $renderers['twig']['url'] }}/api">GraphQL API</a></p>
    </main>
</body>
</html>
