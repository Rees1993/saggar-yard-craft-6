@props(['heading' => null, 'body'])
<div class="mx-auto max-w-190 text-lg md:text-[1.1875rem] [&>*+*]:mt-6 [&_a]:underline [&_a]:underline-offset-5 [&_blockquote]:border-l-2 [&_blockquote]:border-current [&_blockquote]:pl-6 [&_h2]:mb-8 [&_h2]:font-serif [&_h2]:text-title [&_h2]:text-balance [&_h3]:font-serif [&_h3]:text-card [&_h3]:text-balance [&_ol]:list-decimal [&_ol]:pl-6 [&_ul]:list-disc [&_ul]:pl-6">
    @if ($heading)<h2>{{ $heading }}</h2>@endif{{ $body }}
</div>
