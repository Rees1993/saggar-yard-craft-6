<x-layouts.blade>
    <main class="wrap flex min-h-[80vh] max-w-3xl flex-col justify-center gap-6 py-16">
        <p class="text-eyebrow text-kiln uppercase">Rendered with Blade</p>
        <h1 class="font-serif text-display text-balance">{{ config('showcase.name') }}</h1>
        <p class="text-lg text-muted">Phase 0 placeholder for <code class="rounded bg-surface px-1.5 py-0.5 text-ink">{{ $path }}</code>. Laravel routes → Blade components.</p>
    </main>
</x-layouts.blade>
