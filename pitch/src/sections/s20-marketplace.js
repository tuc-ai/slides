window.DECK.onEnter('s20-marketplace', (slide, ctx) => {
    if (ctx.reduced || ctx.atEnd) return;
    const prev = slide.querySelector('.s20-pub-old');
    const next = slide.querySelector('.s20-pub-new');
    if (!prev || !next) return;
    const timing = { duration: 520, delay: 900, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' };
    const anims = [
        prev.animate([
            { opacity: 1, transform: 'none' },
            { opacity: 0, transform: 'translateY(-8px)' }
        ], { ...timing, fill: 'both' }),
        next.animate([
            { opacity: 0, transform: 'translateY(8px) scale(.92)' },
            { opacity: 1, transform: 'none' }
        ], timing)
    ];
    return () => anims.forEach((a) => a.cancel());
});
