@php($heading = $block['heading'] ?: 'Opening hours')
<section class="wrap py-16 md:py-30">
    <div class="mx-auto max-w-190">
        <h2 class="mb-8 font-serif text-title text-balance">{{ $heading }}</h2>
        <table class="w-full border-collapse"><caption class="sr-only">{{ $heading }}</caption><tbody>@foreach ($block['hours'] as $row)<tr class="border-b border-ink/15"><th class="py-5 pr-6 text-left font-medium" scope="row">{{ $row['days'] }}</th><td class="py-5 text-right">{{ $row['hours'] }}</td></tr>@endforeach</tbody></table>
    </div>
</section>
