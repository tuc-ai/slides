window.DECK.onEnter('s84-conversas', (slide, ctx) => {
    if (ctx.reduced || ctx.atEnd) return;
    const el = slide.querySelector('.s13-cipher');
    if (!el) return;
    const final = el.textContent;
    const pool = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz0123456789#!@&%';
    const t0 = performance.now();
    const id = setInterval(() => {
        const k = Math.min(1, (performance.now() - t0) / 1200);
        const keep = Math.floor(final.length * k);
        el.textContent = final.slice(0, keep) + Array.from(final.slice(keep), () => pool[(Math.random() * pool.length) | 0]).join('');
        if (k >= 1) clearInterval(id);
    }, 60);
    return () => { clearInterval(id); el.textContent = final; };
});
