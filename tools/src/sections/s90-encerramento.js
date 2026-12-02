// The contact line ships empty. Chrome leaves a <br> in a cleared editable, so the line would never
// match :empty again: no hint in edit mode, a blank row on the slide. Empty it for real.
document.querySelector('#s90-encerramento .s90-contact')?.addEventListener('input', (e) => {
    if (!e.target.textContent.trim()) e.target.replaceChildren();
});
