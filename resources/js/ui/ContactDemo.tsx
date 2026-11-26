import { useEffect, useRef } from 'react';
import { mountContactDemo } from '../contact-demo.js';

export function ContactDemo() {
    const formRef = useRef<HTMLFormElement>(null);
    useEffect(() => formRef.current ? mountContactDemo(formRef.current) : undefined, []);

    return <section className="wrap py-16 md:py-30" aria-labelledby="contact-demo-heading">
        <div className="mx-auto max-w-190">
            <h2 id="contact-demo-heading" className="mb-6 font-serif text-title text-balance">Try a message</h2>
            <p id="contact-demo-note" className="mb-8 max-w-[65ch]">This is a demo. Nothing you enter is sent or saved.</p>
            <form ref={formRef} data-demo-contact="" aria-describedby="contact-demo-note">
                <fieldset disabled className="grid gap-6">
                    <div>
                        <label htmlFor="contact-name" className="mb-2 block">Name</label>
                        <input id="contact-name" autoComplete="name" required maxLength={120} className="w-full border border-ink bg-transparent p-3" />
                    </div>
                    <div>
                        <label htmlFor="contact-email" className="mb-2 block">Email</label>
                        <input id="contact-email" type="email" autoComplete="email" required maxLength={254} className="w-full border border-ink bg-transparent p-3" />
                    </div>
                    <div>
                        <label htmlFor="contact-message" className="mb-2 block">Message</label>
                        <textarea id="contact-message" required maxLength={2000} rows={5} className="w-full border border-ink bg-transparent p-3" />
                    </div>
                    <button type="button" data-demo-send="" className="justify-self-start border border-ink bg-ink px-6 py-3 text-paper disabled:opacity-50">Try demo</button>
                </fieldset>
                <noscript><p className="mt-4">Enable JavaScript to try the local form demo.</p></noscript>
                <p className="sr-only" role="status" aria-atomic="true" data-demo-status="" />
                <div data-demo-toast="" hidden className="mt-4 border border-ink bg-paper p-6 shadow-lg md:fixed md:right-4 md:bottom-4 md:z-50 md:mt-0 md:max-w-110">
                    <p data-demo-feedback="" aria-hidden="true" />
                    <button type="button" data-demo-dismiss="" className="mt-4 underline underline-offset-5">Dismiss</button>
                </div>
            </form>
        </div>
    </section>;
}
