window.DECK.onEnter('s85-revendedores', (slide, ctx) => {
    if (ctx.reduced || ctx.atEnd) return;
    const add = slide.querySelector('.s21-add');
    const row = slide.querySelector('.s21-new');
    if (!add || !row) return;
    const ease = 'cubic-bezier(.2,.8,.2,1)';
    const anims = [
        add.animate([
            { transform: 'none' },
            { transform: 'scale(.94)', offset: 0.45 },
            { transform: 'none' }
        ], { duration: 320, delay: 620, easing: ease }),
        row.animate([
            { opacity: 0, transform: 'translateY(-16px)' },
            { opacity: 1, transform: 'none' }
        ], { duration: 420, delay: 880, easing: ease, fill: 'backwards' })
    ];
    return () => anims.forEach((a) => a.cancel());
});
