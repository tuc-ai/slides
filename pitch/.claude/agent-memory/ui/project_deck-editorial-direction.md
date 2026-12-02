---
name: deck-editorial-direction
description: Sesc Social App deck (index.html) editorial template on slides 2-21 - serif/mono, yellow-only accent, no watermarks/big numerals, paper-2 stage surface, light-only, #cover scoping
metadata:
  type: project
---

The opening slides of the Sesc presentation (cover, Roteiro, Funcionalidades gerais, App do associado) use an editorial direction. Playfair Display (`--f-serif`) is used for titles, with the key word in italic. JetBrains Mono (`--f-mono`) is used for the band, eyebrows and captions. Yellow is the only accent: the eyebrow dash, the bar and the italic "App". As of 2026-11-23 the `.slide.ed` template covers slides 2–21. Only `#cover` and `#close` keep the old blue `.band`, so the legacy `.band/.panel/.num` CSS must stay. The user asked for no watermarks and no big numerals ("sem aquele 3 enorme"). The slide number appears only in the `ed-head` ("NN / Seção"), and kickers carry no number prefix. Panel slides are an editorial split: the left column holds `.panel` (no fill) and `.pts` hairline rows with yellow dashes. The visual sits on a `.stage-r::before` paper-2 surface with a gray hairline that bleeds off the right edge. `.ph-c` gets a paper-2 ring so the phone stack blends into that surface.

**Why:** the user approved the Motion animations as they were ("mantendo as animações isso está perfeito"), so only the static look changed. Motion animates FROM the hidden state, so the CSS default must stay the final state.

Slide 21 (`#all`) is a bento mosaic: a navy hero with "8 públicos" and 8 chips, a paper-2 base column (ERP/BI/IA), and a white service column with a blue top border (CRM/Help Desk/IA). Each click reveals one tile, using scale/pop only.

**Why (slide 21):** the user rejected both the layered diagram and the radial diagram ("não quero em linha"). The reference image only supplied data, so no connectors, arrows or spokes.

**How to apply:**
- When asked for an overview or ecosystem slide, use tiles and chips. Never use lines or connectors.
- Cover CSS must stay scoped to `#cover`, because `HERO.cover` is shared with the `#close` slide. Verify that close is unchanged against `index.backup.html`.
- The deck is light-only by design, so the both-themes rule does not apply here.
- Other sessions edit `index.html` concurrently and the slide total has changed under me. Grep the total ("de NN", `1 / NN`, band-tags) before renumbering.
