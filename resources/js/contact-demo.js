/** Attach a local-only demo: inputs deliberately have no submission names. */
export function mountContactDemo(form) {
    const fields = form.querySelector('fieldset');
    const send = form.querySelector('[data-demo-send]');
    const toast = form.querySelector('[data-demo-toast]');
    const status = form.querySelector('[data-demo-status]');
    const feedback = form.querySelector('[data-demo-feedback]');
    const dismiss = form.querySelector('[data-demo-dismiss]');
    const message = 'Demo complete. Your message wasn’t sent or saved.';
    function show(event) {
        event.preventDefault();
        if (!form.reportValidity()) return;
        feedback.textContent = message;
        toast.hidden = false;
        status.textContent = message;
    }
    function hide() {
        if (toast.contains(document.activeElement)) send.focus();
        toast.hidden = true;
        status.textContent = '';
    }
    form.addEventListener('submit', show);
    send.addEventListener('click', show);
    dismiss.addEventListener('click', hide);
    fields.disabled = false;
    return () => {
        fields.disabled = true;
        form.removeEventListener('submit', show);
        send.removeEventListener('click', show);
        dismiss.removeEventListener('click', hide);
    };
}
