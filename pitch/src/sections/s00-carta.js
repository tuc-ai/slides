(() => {
    const D = window.DECK;
    if (!D) return;
    const ID = 's00-carta';
    const EIO = 'cubic-bezier(0.77, 0, 0.175, 1)';
    let open = [];

    const reset = () => {
        open.forEach((a) => a.cancel());
        open = [];
    };

    D.onEnter(ID, () => reset());

    D.onLeave(ID, (slide) => {
        reset();
        const seal = slide.querySelector('.cv-seal');
        const l = slide.querySelector('.cv-l');
        const r = slide.querySelector('.cv-r');
        const fill = 'forwards';
        open = [
            seal.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'scale(0.94)' }],
                { duration: 320, easing: 'cubic-bezier(0.4, 0, 1, 1)', fill }),
            l.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-101%)' }],
                { duration: 860, delay: 160, easing: EIO, fill }),
            r.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(101%)' }],
                { duration: 860, delay: 160, easing: EIO, fill }),
        ];
        return Promise.all(open.map((a) => a.finished)).catch(() => {});
    });
})();
