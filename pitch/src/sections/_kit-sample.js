        window.DECK.onEnter('kit-layers', (slide, ctx) => {
            const rail = slide.querySelector('.k-rail');
            if (!rail || ctx.reduced || ctx.atEnd) return;
            const a = rail.animate([{ transform: 'scaleY(0)' }, { transform: 'scaleY(1)' }], {
                duration: 700,
                easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            });
            return () => a.cancel();
        });
