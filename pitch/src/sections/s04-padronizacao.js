window.DECK.onEnter('s04-padronizacao', (slide, ctx) => {
    if (ctx.reduced || ctx.atEnd) return;
    const recs = [...slide.querySelectorAll('.s04-rec')];
    const arrow = slide.querySelector('.s04-mark svg');
    const runs = [];

    recs.forEach((rec, i) => {
        const cs = getComputedStyle(rec);
        const r = cs.getPropertyValue('--r').trim() || '0deg';
        const x = cs.getPropertyValue('--x').trim() || '0px';
        const off = `translateX(${x}) rotate(${r})`;
        runs.push(rec.animate(
            [
                { opacity: 0, transform: `translateX(-48px) rotate(${r})`, offset: 0 },
                { opacity: 1, transform: off, offset: 0.2 },
                { transform: `translateX(calc(${x} - 8px)) rotate(calc(${r} - 2deg))`, offset: 0.34 },
                { transform: `translateX(calc(${x} + 8px)) rotate(calc(${r} + 2deg))`, offset: 0.46 },
                { transform: `translateX(calc(${x} - 5px)) rotate(${r})`, offset: 0.56 },
                { transform: off, offset: 0.64 },
                { opacity: 1, transform: 'none', offset: 1 }
            ],
            { duration: 1500, delay: 150 + i * 90, easing: 'ease-in-out', fill: 'backwards' }
        ));
    });

    if (arrow) {
        runs.push(arrow.animate(
            [
                { transform: 'none' },
                { transform: 'translateX(14px) scale(1.06)', offset: 0.4 },
                { transform: 'translateX(-3px)', offset: 0.75 },
                { transform: 'none' }
            ],
            { duration: 700, delay: 2350, easing: 'cubic-bezier(0.23, 1, 0.32, 1)' }
        ));
    }

    return () => { runs.forEach((a) => { a.cancel(); }); };
});
