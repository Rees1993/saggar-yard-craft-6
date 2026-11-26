<!DOCTYPE html>
<html lang="en-GB">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>{{ $status === 503 ? 'Back soon' : 'Something went wrong' }} · {{ config('showcase.name') }}</title>
    <meta name="robots" content="noindex, follow">
    <meta name="theme-color" content="#f6f0e6">
    @vite(['resources/css/app.css'])
</head>
<body class="bg-paper font-sans leading-normal text-ink antialiased">
    <header class="pt-4 md:pt-6"><div class="wrap flex min-h-18 items-center rounded bg-surface px-4 py-3 md:min-h-20 md:px-6"><a class="text-[clamp(1.125rem,5.6vw,1.375rem)] leading-[0.95] font-[650] tracking-[-0.03em] uppercase md:text-2xl lg:text-[1.625rem]" href="/">{{ config('showcase.name') }}</a></div></header>
    <main id="main" tabindex="-1">
        @if ($status === 503)<section class="wrap min-h-[65svh] py-24"><p class="mb-6 text-eyebrow uppercase">A little maintenance</p><h1 class="font-serif text-display text-balance">Back in the workshop.</h1><p class="mt-6">The museum website is temporarily unavailable. Please visit again shortly.</p></section>
        @else<section class="wrap min-h-[65svh] py-24"><p class="mb-6 text-eyebrow uppercase">{{ config('showcase.name') }}</p><h1 class="font-serif text-display text-balance">Something went wrong.</h1><p class="mt-6">Please try again in a moment.</p><x-showcase.button href="/" label="Back to the museum" class="mt-8" /></section>
        @endif
    </main>
</body>
</html>
