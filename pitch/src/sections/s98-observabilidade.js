window.DECK.onEnter('s98-observabilidade', (slide, ctx) => {
    if (ctx.reduced || ctx.atEnd) return;
    const ease = 'cubic-bezier(0.23, 1, 0.32, 1)';
    const runs = [];
    slide.querySelectorAll('.obs-hot').forEach((bar, i) => {
        runs.push(bar.animate(
            [{ transform: 'scaleY(1)' }, { transform: 'scaleY(1.12)' }, { transform: 'scaleY(1)' }],
            { duration: 520, delay: i * 70, easing: ease }
        ));
    });
    const alert = slide.querySelector('.obs-alert');
    if (alert) {
        runs.push(alert.animate(
            [
                { transform: 'translateX(0)' },
                { transform: 'translateX(-6px)' },
                { transform: 'translateX(5px)' },
                { transform: 'translateX(-3px)' },
                { transform: 'translateX(0)' },
            ],
            { duration: 420, delay: 200, easing: 'ease-out' }
        ));
    }
    return () => runs.forEach((a) => { a.cancel(); });
});
