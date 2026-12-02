window.DECK.onEnter('s07-marcas', (slide, ctx) => {
    if (ctx.reduced || ctx.atEnd) return;
    const base = slide.querySelector('.s51-platform');
    const cards = [...slide.querySelectorAll('.s51-card')];
    if (!base || !cards.length) return;
    const out = 'cubic-bezier(0.23, 1, 0.32, 1)';
    const b = base.getBoundingClientRect();
    const k = base.offsetWidth ? b.width / base.offsetWidth : 1;
    const bx = b.left + b.width / 2;
    const by = b.top + b.height / 2;

    const runs = cards.map((card, i) => {
        const r = card.getBoundingClientRect();
        const dx = (bx - (r.left + r.width / 2)) / k;
        const dy = (by - (r.top + r.height / 2)) / k;
        return card.animate(
            [
                { opacity: 0, transform: `translate(${dx}px, ${dy}px) scale(0.4)` },
                { opacity: 1, transform: 'none' }
            ],
            { duration: 700, delay: 350 + i * 90, easing: out, fill: 'backwards' }
        );
    });

    return () => { runs.forEach((a) => { a.cancel(); }); };
});
