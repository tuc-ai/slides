window.DECK.onEnter('s40-helpdesk', (slide, ctx) => {
    if (ctx.reduced || ctx.atEnd) return;
    const card = slide.querySelector('.s40-move');
    const from = slide.querySelector('.s40-from');
    if (!card || !from) return;
    const scale = ctx.scale || 1;
    const a = from.getBoundingClientRect();
    const b = card.getBoundingClientRect();
    const dx = (a.left - b.left) / scale;
    const dy = (a.bottom + 8 * scale - b.top) / scale;
    const at = (lift) => `translate(${dx}px, ${dy - lift}px) rotate(${lift ? -2 : 0}deg)`;
    const anim = card.animate([
        { transform: at(0), opacity: 0 },
        { transform: at(0), opacity: 1, offset: 0.2 },
        { transform: at(10), opacity: 1, offset: 0.38 },
        { transform: 'none', opacity: 1 }
    ], { duration: 1150, delay: 350, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' });
    return () => anim.cancel();
});
