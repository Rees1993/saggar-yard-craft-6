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
    <main class="wrap flex max-w-6xl flex-col gap-8 py-16 md:py-24">
        <p class="text-eyebrow text-kiln uppercase">Craft CMS 6 · Laravel 13</p>
        <h1 class="font-serif text-display text-balance">{{ $name }}</h1>
        <p class="font-serif text-lead">{{ $subtitle }}</p>
        <p class="text-lg text-muted">One Craft 6 site, one set of content, rendered four different ways. Pick a renderer, then use the switcher bar to flip any page between them.</p>

        <div class="grid gap-4 sm:grid-cols-2">
            @foreach ($renderers as $renderer)
                <a class="block rounded border border-ink/15 p-6 hover:border-kiln motion-safe:transition-colors" href="{{ $renderer['url'] }}/">
                    <span class="font-serif text-card">{{ $renderer['label'] }}</span>
                    <p class="mt-1 text-sm text-muted">{{ $renderer['stack'] }}</p>
                </a>
            @endforeach
        </div>

        <section aria-labelledby="approaches-heading" class="border-t border-ink/20 pt-10">
            <h2 id="approaches-heading" class="mb-6 font-serif text-title">Four routes to the same museum</h2>
            <dl class="grid gap-6 sm:grid-cols-2">
                <div><dt class="font-semibold">Twig</dt><dd>Craft owns routing and renders the page. A small JavaScript module handles the menu, map and demo form.</dd></div>
                <div><dt class="font-semibold">Blade</dt><dd>Laravel controllers query Craft elements and pass plain view data to Blade. Navigation uses normal page loads.</dd></div>
                <div><dt class="font-semibold">Inertia</dt><dd>Laravel keeps routing and content queries. React renders the interface, with Node SSR for the first response and client navigation afterwards.</dd></div>
                <div><dt class="font-semibold">Headless</dt><dd>TanStack Start runs its own Node server and reads Craft through GraphQL. React components are shared with Inertia; API credentials stay on the server.</dd></div>
            </dl>
        </section>
        @if (($metrics['mode'] ?? null) === 'built')
        <section aria-labelledby="performance-heading" class="border-t border-ink/20 pt-10">
            <h2 id="performance-heading" class="mb-4 font-serif text-title">Measured here</h2>
            <p class="mb-6 max-w-[75ch]">Local lab results for the same home page, using built assets. Medians of {{ $metrics['conditions']['samples'] }} runs on a {{ $metrics['conditions']['viewport']['width'] }}px viewport, with 4× CPU slowdown, 150ms latency and 1.6 Mbit/s download. Application caches are warm; browser caches are cold. These measurements describe this setup, not framework performance everywhere.</p>
            <div class="overflow-x-auto" role="region" aria-label="Renderer performance comparison" tabindex="0">
                <table class="w-full text-left text-sm">
                    <caption class="pb-4 text-left text-muted">Captured {{ substr($metrics['generatedAt'], 0, 10) }}. HTML gzip is calculated locally; payload excludes response headers.</caption>
                    <thead><tr class="border-b border-ink"><th scope="col" class="p-3">Renderer</th><th scope="col" class="p-3">TTFB</th><th scope="col" class="p-3">HTML / gzip</th><th scope="col" class="p-3">LCP</th><th scope="col" class="p-3">CLS</th></tr></thead>
                    <tbody>@foreach ($metrics['renderers'] as $key => $result)
                        <tr class="border-b border-ink/20"><th scope="row" class="p-3">{{ $renderers[$key]['label'] }}</th><td class="p-3">{{ number_format($result['ttfbMs']['median']) }} ms</td><td class="p-3">{{ number_format($result['htmlBytes']['raw']['median'] / 1024, 1) }} / {{ number_format($result['htmlBytes']['gzip']['median'] / 1024, 1) }} KiB</td><td class="p-3">{{ number_format($result['lcpMs']['median'] / 1000, 2) }} s</td><td class="p-3">{{ number_format($result['cls']['median'], 3) }}</td></tr>
                    @endforeach</tbody>
                </table>
            </div>
            <p class="mt-4 text-sm text-muted">LCP and CLS are synthetic observations, not field Core Web Vitals. See the repository README and docs/phase6-quality.md for methodology, JavaScript payloads, accessibility evidence and limits.</p>
        </section>
        @endif
        <p class="text-lg text-muted"><a class="underline underline-offset-5" href="{{ url('/admin') }}">Control panel</a> · <a class="underline" href="{{ $renderers['twig']['url'] }}/api">GraphQL API</a></p>
    </main>
</body>
</html>
