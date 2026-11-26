<section class="wrap py-16 md:py-30" aria-labelledby="contact-demo-heading"><div class="mx-auto max-w-190">
<h2 id="contact-demo-heading" class="mb-6 font-serif text-title text-balance">Try a message</h2>
<p id="contact-demo-note" class="mb-8 max-w-[65ch]">This is a demo. Nothing you enter is sent or saved.</p>
<form data-demo-contact aria-describedby="contact-demo-note">
<fieldset disabled="" class="grid gap-6">
<div><label for="contact-name" class="mb-2 block">Name</label><input id="contact-name" autocomplete="name" required maxlength="120" class="w-full border border-ink bg-transparent p-3" /></div>
<div><label for="contact-email" class="mb-2 block">Email</label><input id="contact-email" type="email" autocomplete="email" required maxlength="254" class="w-full border border-ink bg-transparent p-3" /></div>
<div><label for="contact-message" class="mb-2 block">Message</label><textarea id="contact-message" required maxlength="2000" rows="5" class="w-full border border-ink bg-transparent p-3"></textarea></div>
<button type="button" data-demo-send class="justify-self-start border border-ink bg-ink px-6 py-3 text-paper disabled:opacity-50">Try demo</button>
</fieldset>
<noscript><p class="mt-4">Enable JavaScript to try the local form demo.</p></noscript>
<p class="sr-only" role="status" aria-atomic="true" data-demo-status></p>
<div data-demo-toast hidden class="mt-4 border border-ink bg-paper p-6 shadow-lg md:fixed md:right-4 md:bottom-4 md:z-50 md:mt-0 md:max-w-110"><p data-demo-feedback aria-hidden="true"></p><button type="button" data-demo-dismiss class="mt-4 underline underline-offset-5">Dismiss</button></div>
</form></div></section>
