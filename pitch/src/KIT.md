# Social App deck kit

The deck is built from parts in `src/`. `pitch.socialapp.html` is a build output. Do not hand-edit it.

## Wave rules

- Own only your `sections/sNN-<slug>.html|.css|.js` files. Never touch a shared file (`head.html`, `base.css`, `kit.css`, `sprite.html`, `stage-*.html`, `chrome.html`, `motion.html`, `engine.js`, `build.py`, `audit.js`, `KIT.md`). Need a token, icon or hook: say so in your return.
- Keep CSS and JS section-local: scope every rule under the slide id (`#my-slide .x {}`); register JS with `DECK.onEnter` / `DECK.onLeave` in your own `sNN-*.js`.
- Build to your own file: `python3 src/build.py --out <scratchpad>/<ticket>.html`. Only the foundation and the final integration write `pitch.socialapp.html`.
- Audit your slides: `node src/audit.js <built> <outdir> [slides]`, then again with `MOTION=1`. Done = your slides read `clean` and `ERRORS: none`.
- A wave that replaces a carried-over v1 slide deletes that `sNN-v1-*` file in the same ticket. Keep the Notas comment of every slide.

## Build and audit

```
python3 src/build.py                                   # writes ../pitch.socialapp.html
python3 src/build.py --out <scratch>/mine.html         # your own output
python3 src/build.py --only s05,s10 --out <scratch>/s.html      # filename-prefix tokens
python3 src/build.py --samples --only _kit,s01 --out <scratch>/kit.html  # include _* samples
node src/audit.js <built.html> <outdir> [1,4,9]        # reduced motion, layout findings + PNGs
MOTION=1 node src/audit.js ...                         # motion on, waits for the entrance
MOTION=1 STEP=2 node src/audit.js ...                  # presses ArrowRight 2 times first
PRINT=1 node src/audit.js ...                          # print media check + print.pdf
```

CSS order in the build: `base.css`, `kit.css`, then section CSS by filename. JS: `engine.js`, then section JS by filename. `--only` matches the start of the filename, so `_kit` matches the samples. The audit prints one block per slide (`off`, `clip`, `spill`, `orphan`, `wrap`, `blank`, `under`, `tiny`), `shots:` and `ERRORS:`. A slide with no finding prints `clean`.

Findings, all measured at 1920x1080 on visible elements:

- `off`: outside the slide. `clip`: content cut by `overflow` or an ellipsis. `spill`: text outside its framed parent. `orphan`: a last line with one word. `wrap`: a short label on two lines. `blank`: an invisible or empty panel.
- `under`: an element with text whose bottom edge is below the content box of the slide's `.k-body` (y 920). One line per outermost element, with its box `[left,top,right,bottom]`. The footer (`.k-foot`) does not count, nor does a decorative absolute (`position: absolute`, `aria-hidden="true"`, no text). A slide without `.k-body` is not checked.
- `tiny`: HTML text with a computed font size under 20px. Text inside `svg` is skipped. It reads the computed size: text inside a scaled ancestor is not corrected.
- `PRINT=1` waits for the print styles to settle before it counts and writes `print.pdf` (the reduced-motion rule of `base.css` turns the switch into a 0.2s transition). Expected: `0 hidden`. The `[data-b] below full opacity` count includes layers that end hidden by design (`data-a="out"`).

## Files

- `sections/sNN-<slug>.html` plus optional `.css` / `.js`, concatenated in filename order.
- The prefix orders the deck: `s0x` opening and why (carta, capa, problema, padronização, solução, quem usa, marcas), `s1x` Comunicação, `s2x` Marketplace, `s3x` CRM, `s4x` Helpdesk, `s60` segurança, `s8x` close (`s80b` por que, `s81` projeto, `s82` encerramento), `s83` to `s99` appendix (`s83` divider; `s84` to `s89b` product detail; `s90` to `s99` security blocks). A letter suffix (`s80b`, `s84b`) sorts right after its number.
- The slide id is the file name without extension. Renaming a file renames the id everywhere: section `id` and `data-id`, CSS selectors, `DECK.onEnter` / `onLeave`, every `k-jump` `href` that points to it, and Notas.
- `sections/sNN-v1-*`: v1 slides carried over as is, with their CSS moved next to them.
- `sections/_*`: samples, built only with `--samples` (`_kit-sample` shows every class, the logo and the icon set).

## Tokens

`base.css` (v1 palette, reuse, never redefine):
- Color: `--blue #004C9E`, `--navy #002D72`, `--navy-deep`, `--yellow #F6BE00`, `--paper`, `--paper-2`, `--ink`, `--muted`, `--rule-on-dark`, `--on-blue`, `--on-blue-soft`.
- Type: `--f-display` (Archivo), `--f-body`, `--f-serif`, `--f-mono`.
- The global `.band` and `.cover .band` rules were removed from `base.css`.

`kit.css`:
- Tints: `--k-tint #EAF1F9`, `--k-tint-line #BCD0E8`, `--k-warm #FFF6D6`, `--k-warm-line` (= `--yellow`), `--k-warm-ink #6B4E00`.
- Radius: `--k-r-sm 12px`, `--k-r 20px`, `--k-r-lg 40px`.
- Shadow: `--k-shadow-window 0 24px 48px -32px rgba(0, 45, 114, 0.45)`, `--k-shadow-card 0 24px 60px -32px rgba(0, 45, 114, 0.35)`, `--k-shadow-mark inset 4px 0 0 var(--blue)`.
- Font size: `--k-fs-micro 20px`, `--k-fs-entity 40px`.
- Phone frame: `--k-phone-border`, `--k-phone-radius`, `--k-phone-bg`, `--k-phone-shadow`, `--k-phone-pad`, `--k-phone-screen-radius`. See "Device frames".
- Plus the `--k-*` scale for spacing, radius and type defined at the top of the file. A missing token goes to `kit.css` through the foundation owner, never inline.

## Slide skeleton

```html
<section class="slide k" id="my-slide" data-id="my-slide" aria-roledescription="slide"
    aria-label="Título curto">
    <div class="k-body">
        <div class="k-head">
            <p class="k-eyebrow" data-b="0" data-a="up">Seção</p>
            <h2 class="k-h2" data-b="0" data-a="up">Frase com <em>ênfase</em></h2>
            <p class="k-lede" data-b="0" data-a="up">Uma frase de apoio.</p>
        </div>
        ...
    </div>
    <div class="k-foot"><span class="k-foot-brand">Social App</span><span><span class="k-foot-num"></span> / <span data-pages></span></span></div>
    <!-- Notas: Fala: ... Transição: ... Se perguntarem: ... Fontes: ... -->
</section>
```

- Page numbers are automatic: `.k-foot-num` / `[data-page]` get the 2-digit page, `[data-pages]` the total, and `aria-label` becomes `"<n> de <N>: <title>"`.
- Footer numbers go in `span`, never `p`: edit mode makes every `p` editable.
- Notas stay inside the slide as a `<!-- Notas: ... -->` comment, right before `</section>`. Format in "Notas".
- Content ends at or above y 920, the bottom of the `.k-body` content box. The audit reports anything lower as `under`.
- Add `k-dark` for a dark slide: cover, close and emphasis only.

## Appendix numbering: `data-appendix`

Put `data-appendix` on the first appendix slide (the divider `s83`). From that slide on, footers read `A01 / A21` and the main flow counts only itself (`01 / 20`); `aria-label` becomes `Apêndice N de M: title`.

## Unnumbered slides: `data-nonum`

Put `data-nonum` on the `<section>` (for example the carta or a cover interstitial). The slide keeps its place in navigation, but it gets no page number, its footer number stays empty, its `aria-label` is the plain title, it does not count in `[data-pages]`, and the numbered slides after it are not shifted. The `#count` navigation counter still shows the position among all slides.

## Step timeline

- `data-b="n"`: step index. 0 enters with the slide; each click reveals the next index.
- `data-a`: preset, one of `up` (default), `down`, `left`, `right`, `scale`, `pop`, `fade`, `out`, `draw`, `wipe`.
- `data-t`: delay in seconds inside the step (default `i * 0.07`). `data-d`: duration.
- `data-split`: animates per character. It strips inline markup, so never use it on a heading with `em`.
- The final state lives in CSS. Motion only animates toward it, so print, reduced motion and edit mode show the finished slide.

## Hooks: `DECK.onEnter` and `DECK.onLeave`

`window.DECK = { onEnter(id, fn), onLeave(id, fn), go(n), index, total, reduced }`. `go` is 1-based. `id` matches the slide `data-id` or `id`.

```js
window.DECK.onEnter('my-slide', (slide, ctx) => {
    if (ctx.reduced || ctx.atEnd) return;
    const a = slide.querySelector('.x').animate([{ opacity: 0 }, { opacity: 1 }], { duration: 400 });
    return () => a.cancel();
});

window.DECK.onLeave('my-slide', (slide) => {
    const a = slide.querySelector('.x').animate([{ transform: 'none' }, { transform: 'translateY(-40px)' }], { duration: 600, fill: 'forwards' });
    return a.finished;
});
```

- `onEnter(slide, ctx)` runs each time the slide becomes active, after the step-0 entrance started; `ctx = { reduced, atEnd, motion, scale }`. With reduced motion, edit mode or no Motion it runs at once with `reduced: true` and must only set the final state. A returned function is the cleanup, called on leave.
- `onLeave(slide)` runs when navigation leaves the slide. Return a Promise (or nothing). The engine waits for it before showing the next slide, capped at 1500 ms, and ignores further navigation while it waits. It is skipped entirely under reduced motion, in edit mode and on forced jumps, so the next slide must never depend on it. Animate only `transform` and `opacity`.

## Navigation by hash and jump links: `k-jump`

- `file.html#N` opens position N: 1-based, counting every slide. `file.html#s90-acesso` opens the slide with that id. Both work on load and on `hashchange`. An unknown hash opens the first slide on load and is ignored afterwards. After any navigation the URL shows `#N` again.
- A link that opens another slide is an anchor with the slide id, nothing else:

```html
<a class="k-jump" href="#s90-acesso">Ver o bloco de acesso</a>
<a class="k-pill k-jump" href="#s92-auditoria"><svg class="i" aria-hidden="true"><use href="#i-file-check"/></svg>Auditoria</a>
<a class="k-tile k-jump" href="#s90-acesso"><svg class="i" aria-hidden="true"><use href="#i-user-round"/></svg><span><b>Acesso</b><small>Login e sessões</small></span></a>
```

- Behaviour: the click sets the hash and the engine opens the slide as a direct jump. No leave animation, no click-to-advance, nothing in edit mode. The target plays its entrance. A jump adds one history entry, so the browser Back returns to the slide of the link. Enter on a focused link does the same.
- PDF: every section carries its id, so the same `href` is a native internal link in the exported PDF. Never use a `div` with a click handler, and never `display: contents` on the link: without a box it takes no focus and gets no link area in the PDF.
- Look: it takes the look of what it wraps. Colour and font are inherited, no underline, pointer cursor. Hover dims it (`filter: opacity(0.8)`; not `opacity`, because Motion holds `opacity` and `transform` on `[data-b]` elements). `:focus-visible` draws a 3px outline in the text colour.
- Around words: wrap the words. Pill or tile: put `k-jump` on the element itself, as an `a`; the reset has zero specificity, so the component class wins. A link that has to wrap a block (a tile that stays an `li`) becomes the layout box of that block: give it `display` and the radius of what it wraps in the slide CSS, and `outline-offset: -3px` when a parent clips (`overflow: hidden`).
- Slide ids start with a letter (the `sNN-` file scheme): a hash that starts with a digit is read as a position.

## Logo: `.k-logo`

```html
<span class="k-logo" role="img" aria-label="Social App" data-play>
    <svg viewBox="0 0 64 48" aria-hidden="true">
        <use class="k-logo-l" href="#logo-sa-l"/><use class="k-logo-r" href="#logo-sa-r"/><use class="k-logo-h" href="#logo-sa-h"/>
    </svg>
    <span class="k-logo-word" aria-hidden="true">Social App</span>
</span>
```

- Sizes: `k-logo--sm` 32px, default 96px, `k-logo--lg` 240px, `k-logo--xl` 480px, or set `--k-logo-size`. Works from 32 to 480px.
- Art: mint figure left (`logo-sa-l`), blue figure right (`logo-sa-r`, a crescent so the mint body sits in front), mint arm across the blue body (`logo-sa-h`, with a darker edge stroke).
- Color: tokens on `.k-logo`: `--k-logo-mint`, `--k-logo-blue`, `--k-logo-arm`, `--k-logo-edge`, with brighter values inside `.k-dark` / `.on-dark` (or `.k-logo.on-dark`). The soft light-to-shade gradient is the theme-neutral overlay `#logo-sa-sheen`: gradient stops do not inherit custom properties through `<use>`, so color stays in the token fills. The word uses `currentColor` (`--navy` on paper, `--on-blue` on dark).
- `k-logo-word` is optional. Keep `role="img"` and the aria-label on the wrapper.
- `data-play` plays the entrance (figures slide together, the arm pops, then the word). `data-b` / `data-t` place it on the step timeline. Without JS or under reduced motion the static markup is the final state.
- `#logo-sa` is the whole mark as one symbol for a plain `<svg><use href="#logo-sa"/></svg>`.
- To swap the art, edit only the symbols `logo-sa-l`, `logo-sa-r`, `logo-sa-h` and `logo-sa` in `sprite.html`.
- v1 slides were not changed to use it.

## Icons

`<svg class="i" aria-hidden="true"><use href="#i-NAME"/></svg>`. Ids follow the Lucide name, solid style:

messages-square, network, store, users-round, life-buoy, landmark, calendar-days, megaphone, flag, message-circle, gauge, package, file-check (Lucide file-check-2), tags, shopping-bag, star, message-circle-question, map-pinned, warehouse, chart-pie, id-card, users, kanban, folder-tree, settings (Lucide settings-2), key-round, shield-check, lock, sparkles, cloud, user-round, bot, search, corner-down-right, plus, chevron-right, image-plus, git-branch, heart, bookmark, share-2, layout-list, map-pin, ticket.

- `#i-ticket` is now the Lucide ticket; the legacy v1 ticket is `i-v1-ticket` (used by s04).
- Also usable from v1 (`#i-bell` and `#i-check` stay): `check`, `x`, `bell`, `plug`, `server`, `arrow`, `left`, `right`, `clock`, `mail`, `phone`, `calendar`, `chart`.
- v1 ids that clashed were renamed: `i-v1-users`, `i-v1-network`, `i-v1-landmark`, `i-v1-lock`. Use them only in carried-over v1 slides.
- Status icons: `i-st-live`, `i-st-rollout`, `i-st-proposed`, for the `k-chip k-st-*` chips.
- Backoffice icons (for `k-bo`): `chevron-left`, `ellipsis`, `ellipsis-vertical`, `circle`, `contrast`, `circle-check`, `circle-pause`, `folder`, `sliders-horizontal`, `user-check`, `alarm-clock`, `layout-dashboard`.
- Need a new icon: ask the foundation owner to add it to `sprite.html`.

## Kit classes

- Layout: `k-body`, `k-head`, `k-fill`, `k-grid` (3 col), `k-g2`, `k-g4`, `k-row`, `k-split`.
- Type: `k-eyebrow`, `k-h1`, `k-h2` (`em` takes the accent), `k-sub`, `k-lede`, `k-tag`.
- Cover: `k-cover` (with `k-dark`), `k-cover-card`.
- Cards and tiles: `k-card` > `k-card-ic` + `h3.k-card-h` + text, optional `k-card-top`; `k-tile` icon + `b` + `small`.
- Status chips (copy fixed, never upgrade a status): `k-chip k-st-live` "Produto", `k-st-rollout` "Customização", `k-st-proposed` "Implantação" (renamed 2026-11-30 from Em produção / Na implantação / Proposto; meanings unchanged). `k-chip--sm` is the small variant for a chip inside a card or list.
- Slide status slot: `div.k-chip-slot` with one `k-chip`, or `span.k-chip-label` + `k-chip` pairs. See "Status slot".
- Jump link: `a.k-jump`. See "Navigation by hash and jump links".
- IA panel: `aside.k-ia` > `k-ia-head` (`k-ia-badge` + `h3.k-ia-h`), `ul.k-ia-list`, `p.k-ia-note`. One per slide at most.
- Flow and layers: `ol.k-flow > li.k-flow-card` with `span.k-flow-n` (max 5 per row); `k-layers > span.k-rail + .k-layer-list > .k-layer`.
- Callouts and bands: `k-callout` (+ `k-warn`), `k-band` with `k-pills > span.k-pill`.
- Footer: `k-foot`, `k-foot-brand`, `k-foot-num`.
- Security bloco (s90-s99, in kit.css): `sec-head` (`sec-ic` + `k-head`), `sec-main` > `sec-col-risk` / `svg.sec-wires` / `sec-col-ctrl`, each `ul.sec-list > li.sec-risk|sec-ctrl > .sec-txt (b.sec-name + span.sec-line)`, `ol.sec-index` with `li.sec-index-on[aria-current=step]`. Slide CSS only overrides (s98: 4-column `sec-main`, 100px wires).

## Status slot: `k-chip-slot`

One place for the status of a slide: the top right, on the eyebrow row.

```html
<div class="k-chip-slot" data-b="0" data-a="pop" data-t="1.4">
    <span class="k-chip k-st-live"><svg class="i" aria-hidden="true"><use href="#i-st-live"/></svg>Produto</span>
    <span class="k-chip-label">Ingresso pago</span>
    <span class="k-chip k-st-rollout"><svg class="i" aria-hidden="true"><use href="#i-st-rollout"/></svg>Customização</span>
</div>
```

- One slot per slide, a direct child of `.k-body`: it is placed against `.k-body`, top 128 and right 128. A chip is 44px high, so the slot ends at y 172 and the title starts at y 178.
- It holds one chip, or label and chip pairs when the slide has two statuses. A chip with no label is the status of the slide; a `k-chip-label` names what the next chip is about. `k-chip-label` is 20px (`--k-fs-micro`) in `--muted`, `--on-blue-soft` inside `k-dark`.
- Chips enter last: `data-a="pop"` on the slot, with a `data-t` after the content.
- The slot is out of flow, so the head under it keeps its width and a title never reflows. It owns at most the right half of the eyebrow row (`max-width: 960px`, so it never starts before x 832); the longest eyebrow of the deck ends near x 700. Past 960px a label wraps onto two lines and the audit reports it as `wrap`: shorten the labels.
- Item-level chips that sit beside their own item (rows, tiles, appendix blocks) stay where they are.

## Device frames

One frame per device. Do not draw a fourth.

- Phone (the member's app): the frame of s10 to s12, as tokens. `--k-phone-border` (`8px solid var(--ink)`), `--k-phone-radius` (44px), `--k-phone-bg` (`var(--app-bg)`), `--k-phone-shadow`, `--k-phone-pad` (`22px 16px`, the inset of the screen), `--k-phone-screen-radius` (36px, the radius minus the border width, for a screen drawn as a child of the frame).

```css
#sNN-slug .sNN-phone {
    box-sizing: border-box;
    border: var(--k-phone-border);
    border-radius: var(--k-phone-radius);
    background: var(--k-phone-bg);
    box-shadow: var(--k-phone-shadow);
    padding: var(--k-phone-pad);
}
```

- Simple backoffice window: the `win` / `win-bar` of s10 to s12, three dots and a title ("Backoffice · Página", never a URL path in the main flow).
- Full backoffice screen: the `k-bo` kit below.

## Backoffice kit: `k-bo`

A copy of the real backoffice (apps/backoffice-web-next) for slides that show the product: shell, sidebar with the Boards tree, top bar, board header, toolbar, kanban columns and cards. Reference: s30-crm. Block `/* k-bo: backoffice UI */` in kit.css.

```html
<div class="k-bo sNN-win" role="img" aria-label="What the screen shows, in one sentence">
  <nav class="k-bo-side" aria-hidden="true">
    <div class="k-bo-brand"><span class="k-logo k-logo--sm">...</span>Social App</div>
    <ul class="k-bo-nav"><li class="k-bo-nav-item [k-bo-nav-item--on]"><svg class="i">...</svg>Painel</li></ul>
    <div class="k-bo-group">
      <div class="k-bo-group-head"><svg class="i">kanban</svg>Boards<svg class="i k-bo-caret">chevron-right</svg></div>
      <ul class="k-bo-tree">
        <li class="k-bo-folder"><svg class="i">folder</svg><span>Captação</span><b class="k-bo-count">3</b></li>
        <li class="k-bo-leaf k-bo-leaf--on"><svg class="i">kanban</svg><span>Board name</span></li>
      </ul>
    </div>
    <div class="k-bo-user"><span class="k-bo-avatar k-bo-avatar--lg">RF</span><span><b>Name</b><small>Org</small></span></div>
  </nav>
  <div class="k-bo-main" aria-hidden="true">
    <div class="k-bo-top"><span class="k-bo-crumb">CRM<svg class="i">chevron-right</svg><b>Boards</b></span><span class="k-bo-org"><i>SA</i>Social App</span><span class="k-bo-avatar">RF</span></div>
    <div class="k-bo-head">
      <span class="k-bo-back"><svg class="i">chevron-left</svg></span><b class="k-bo-title">Board</b><span class="k-bo-key">CAP</span>
      <span class="k-bo-meta">7 abertos • <span class="k-bo-late">1 atrasado</span></span>
      <span class="k-bo-tools"><span class="k-bo-tool">icon</span><span class="k-bo-seg"><span class="on">icon</span><span>icon</span></span><span class="k-bo-tool k-bo-tool--add">plus</span></span>
    </div>
    <div class="k-bo-board">
      <div class="k-bo-col">
        <div class="k-bo-col-head"><svg class="i k-bo-glyph [--blue|--purple|--done|--hold]">circle</svg><span>Lead</span><span class="k-bo-sla"><i class="ok"></i><i></i><i></i></span><b class="k-bo-pill">2</b></div>
        <div class="k-bo-card">
          <span class="k-bo-card-key">CAP-0004<svg class="i k-bo-prio">flag</svg><svg class="i k-bo-more">ellipsis</svg></span>
          <p class="k-bo-card-title">Title</p>
          <p class="k-bo-card-desc">Optional description</p>
          <span class="k-bo-card-foot"><span class="k-bo-tag k-bo-tag--hot">quente</span><span class="k-bo-date k-bo-date--late">Atrasado</span><span class="k-bo-end"><span class="k-bo-comments">message-circle 1</span><span class="k-bo-avatar">M</span></span></span>
        </div>
        <div class="k-bo-drop"></div>
      </div>
    </div>
  </div>
</div>
```

- Tokens (on `.k-bo, .k-bo-scope`): `--bo-side`, `--bo-canvas`, `--bo-lane`, `--bo-line`, `--bo-ink`, `--bo-muted`, `--bo-faint`, `--bo-blue`, `--bo-purple`, `--bo-green`, `--bo-green-tint`, `--bo-red`, `--bo-red-tint`, `--bo-amber`, `--bo-amber-strong`, `--bo-dark`, `--bo-side-w` (288px), `--bo-fs` (`--k-fs-micro`, 20px). `--bo-cols` is not declared: `.k-bo-board` reads `var(--bo-cols, 5)`.
- Column glyphs follow the real phase icons: open `circle`, in progress `contrast` (`--blue` or `--purple`), done `circle-check` (`--done`), paused `circle-pause` (`--hold`). SLA dots: `i.ok`, `i.warn`, `i.bad`, empty `i`.
- Card parts: `k-bo-tag--hot` "quente", `k-bo-tag--cold` "frio", `k-bo-date` (+ `--late`), `k-bo-avatar--empty` for no owner, `k-bo-drop` is the dashed drop slot, `k-bo-card--lift` is the dragged look.
- Slides override only `--bo-cols` and `--bo-side-w`, plus size and position of their own `sNN-win` wrapper. No restyling of `k-bo-*` from slide CSS.
- All text is 20px. Nothing truncates (the audit flags ellipsis and line-clamp), so copy must be short: card titles fit 3 lines, tree labels 2. Bind the last two words with `&nbsp;` to avoid orphans.
- The window is one image to screen readers: `role="img"` with an `aria-label` on `.k-bo`, `aria-hidden="true"` on `k-bo-side` and `k-bo-main`. No focusable elements inside.
- Copy comes from seed data or real screens, cited path:line in `Notas`. Never invent counts, names or dates.
- Motion: `data-a` on columns and cards for the entrance; a card that moves column uses `DECK.onEnter` with WAAPI transform from the source slot (see `s30-crm.js`), skipped when `ctx.reduced || ctx.atEnd`. The status chip enters last.

## v2 additions

Added in the v2 feedback round (2026-11-27). Everything here is in `kit.css` or `sprite.html`; slides consume it, never redefine it.

### Icons moved to the sprite

Eleven stroke glyphs that were section-local in v1 now live in `sprite.html` (24x24 lucide outline, stroke set on the `<symbol>` so hosts without `.i` still render). Use `<svg class="i"><use href="#i-NAME"/></svg>`.

| Icon | Used on |
|---|---|
| `#i-check-check` | s13 |
| `#i-mic` | s13 |
| `#i-arrow-left` | s13 |
| `#i-scan-face` | s86 |
| `#i-qr-code` | s86 |
| `#i-circle-alert` | s32 |
| `#i-unlink` | s32 |
| `#i-grip-vertical` | s32 |
| `#i-trash` | s32 |
| `#i-type` | s32 |
| `#i-hash` | s32 |

New icons still start section-local as `<sNN>-i-<name>`; QA moves them here.

### Backoffice kit

- Token scope: the `--bo-*` tokens are declared on `.k-bo, .k-bo-scope`. An element outside a board window that needs board colors (for example the s22 phone) adds `k-bo-scope` instead of copying values.
- `.k-bo-org i`: the organization badge has `min-width: 36px` (one badge size for any initials).
- `.k-bo-prio--amber`: priority glyph in `--bo-amber-strong`.
- `.k-bo-tag--vip`: purple outline tag (`--bo-purple` border and text).
- `--bo-amber-strong` (`#D97706`): the amber of the API board presets. `--bo-amber` (`#E0A100`) stays for the SLA warn dot (`.k-bo-sla .warn`).
- Override contract: a slide overrides only `--bo-cols`, `--bo-side-w` and the size and position of its own `sNN-win`. Everything else (colors, type, spacing, card parts) comes from the kit. Board column and phase names are seed data and are never renamed to fit.

### Mobile app tokens

The `--app-*` tokens for phone screens are defined once in the `kit.css` `:root`. Slides read them; they do not redeclare them.

- Color: `--app-primary`, `--app-primary-surface`, `--app-soft`, `--app-bg`, `--app-card`, `--app-border`, `--app-border-strong`, `--app-fg`, `--app-muted`, `--app-success`, `--app-success-strong`, `--app-success-tint`, `--app-like`.
- Elevation: `--app-shadow`.
- Radius: `--app-r-lg` (14px), `--app-r-xl` (16px), `--app-r-2xl` (24px).

## Copy rules

- pt-BR. Never the em dash; use "-" or rewrite.
- "Social App" in visible text, never "Flock" or "Orbi". "comunidade", never "rede social".
- No invented numbers, clients or dates. No illustrative labels in visible text ("ilustrativo" and the like); provenance goes in the `Notas` comment with path:line.
- Statuses are never upgraded.
- Proof grep on every section file, expected to print nothing (run it ignoring case, so the lower-case names also catch capitals): the em dash character, and `rede social|Flock|Orbi|sesc|senac|sesi|senai|sistema s\b|edital|\blicita|back office|teknisa`. `\blicita` carries the word boundary because plain `licita` matched "Solicitações".

## Glossary

One vocabulary in every visible text, redrawn product UI included.

- organização (the client) > marca (one brand of the organization) > unidade (a place) > comunidade (a group; subcomunidade under it). Never "label", never "cliente" for a brand or tenant.
- membro, titular, dependente, equipe.
- board (never "quadro"), card, modelo (never "preset"), plano (never "tier"), urgência (never "prioridade" or P1 to P4).
- chamado for helpdesk (never "ticket", never "pedido" for a request). pedido only for a marketplace order. requisição for an HTTP request, appendix only.
- revendedor, revendedores. "segmento" only for the helpdesk routing of a chamado.
- Two surfaces: "app" (the member's, drawn as a phone) and "backoffice" (the teams', drawn as a window). "backoffice" is one word, lower case in running text.
- Where the real product screen says "label", "preset", "tier" or "ticket", the slide shows the glossary word and the Notas say what the product screen says. Board, column and card names that come from seed data stay as they are.

## Notas

One format on every slide, inside the section, right before `</section>`:

```html
<!-- Notas: Fala: <what the presenter says, two to four spoken sentences, benefit first>. Transição: <one sentence that leads to the next slide>. Se perguntarem: <honest answers to the likely questions: limits, what is not ready>. Fontes: <code paths with lines>. -->
```

- Written in pt-BR. No client is named, file paths included.
- Keep every true fact and path of older notes: facts and paths under "Fontes", caveats under "Se perguntarem".
- A caveat that would expose a weakness goes under "Se perguntarem", never on the slide, and the slide never claims the opposite.

## Editorial rules

- Light content theme; dark only for cover, close and emphasis.
- One accent color. No giant numerals. Many items go in a tile grid.
- Motion on every slide (at least a step-0 entrance), and the slide reads complete with motion off.
- Titles fit in 2 lines, card titles in 1. Fix orphans by shortening copy.

## Caveats

- `data-split` drops inline `em`.
- No JS: the `<noscript>` fallback in `head.html` shows every slide in its final state, stacked.
- Edit mode (E, save with Ctrl+S) stores edits under the `social-app-deck-edits:` localStorage prefix. Do not rename ids of existing slides or saved edits are lost.
- Ctrl+S downloads `pitch.socialapp.html`, in or out of edit mode. The engine first drops the animation state of the current slide (Motion parks the hidden "from" state inline on `[data-b]` elements), so the copy opens complete under reduced motion. Out of edit mode the slide on screen then shows its final state, steps included.
- The close (`s82-encerramento`) ships without a contact: `p.s82-contact` is empty in the file, hidden while empty, and shows the hint "Nome · e-mail · telefone" only under `body.editing`. `s82-encerramento.js` is a plain `input` listener, not a `DECK` hook: it empties the `p` for real when its text is deleted, because Chrome leaves a `<br>` in a cleared editable and `:empty` would stop matching. To fill it: E, click the hint, type, Esc, then Ctrl+S on that slide.
