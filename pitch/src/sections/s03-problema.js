window.DECK.onEnter('s03-problema', (slide, ctx) => {
    if (ctx.reduced || ctx.atEnd) return;
    const ease = 'cubic-bezier(0.23, 1, 0.32, 1)';
    const runs = [];
    slide.querySelectorAll('.s03-id .i').forEach((el, i) => {
        runs.push(el.animate(
            [
                { transform: 'translateX(0)' },
                { transform: 'translateX(-7px) rotate(-4deg)' },
                { transform: 'translateX(7px) rotate(4deg)' },
                { transform: 'translateX(-5px) rotate(-2deg)' },
                { transform: 'translateX(4px)' },
                { transform: 'translateX(0)' }
            ],
            { duration: 520, delay: 800 + i * 90, iterations: 2, easing: 'ease-in-out' }
        ));
    });
    const gear = slide.querySelector('.s03-gear');
    if (gear) {
        runs.push(gear.animate(
            [{ transform: 'rotate(-180deg)' }, { transform: 'rotate(0deg)' }],
            { duration: 1100, delay: 450, easing: ease, fill: 'backwards' }
        ));
    }
    return () => runs.forEach((a) => { a.cancel(); });
});
