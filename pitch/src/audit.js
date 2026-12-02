// Layout audit for the built deck.
// node audit.js <html> <outdir> [1,4,9]
// env: MOTION=1 (motion on, waits for entrance), STEP=n (press ArrowRight n times), PRINT=1 (print media check)
const { chromium } = require('playwright-core');
const path = require('node:path');
const fs = require('node:fs');

const CHROME =
  process.env.CHROME ||
  (process.platform === 'win32'
    ? 'C:/Program Files/Google/Chrome/Application/chrome.exe'
    : '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome');
const FILE = path.resolve(process.argv[2] || path.join(__dirname, '..', 'pitch.socialapp.html'));
const OUT = path.resolve(process.argv[3] || path.join(process.cwd(), 'audit-shots'));
const only = process.argv[4] ? process.argv[4].split(',').map(Number) : null;
const motion = process.env.MOTION === '1';
const step = Number(process.env.STEP || 0);
fs.mkdirSync(OUT, { recursive: true });

function audit() {
  const s = document.querySelector('.slide.active');
  const sr = s.getBoundingClientRect();
  const out = { off: [], clip: [], spill: [], orphan: [], wrap: [], blank: [], under: [], tiny: [] };
  // Content floor: the bottom of the content box of .k-body, y 920 at 1920x1080.
  const kb = s.querySelector('.k-body');
  const floor = kb ? kb.getBoundingClientRect().bottom - parseFloat(getComputedStyle(kb).paddingBottom) : Infinity;
  const low = [];
  const label = (el) => {
    const c = typeof el.className === 'string' ? el.className : el.className?.baseVal || '';
    const txt = (el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 40);
    return `${el.tagName.toLowerCase()}${c ? `.${c.trim().split(/\s+/).join('.')}` : ''} "${txt}"`;
  };
  const visible = (el) => {
    const cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden') return false;
    let p = el;
    while (p && p !== s) {
      if (parseFloat(getComputedStyle(p).opacity) === 0) return false;
      p = p.parentElement;
    }
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0;
  };
  const all = [...s.querySelectorAll('*')].filter((el) => !el.closest('svg') || el.tagName.toLowerCase() === 'svg');
  for (const el of all) {
    if (!visible(el)) continue;
    const cs = getComputedStyle(el);
    if (cs.position === 'absolute' && el.getAttribute('aria-hidden') === 'true' && !el.textContent.trim()) continue;
    const r = el.getBoundingClientRect();
    const box = `[${Math.round(r.left)},${Math.round(r.top)},${Math.round(r.right)},${Math.round(r.bottom)}]`;
    if (r.left < sr.left - 1 || r.top < sr.top - 1 || r.right > sr.right + 1 || r.bottom > sr.bottom + 1) {
      if (el.textContent.trim()) out.off.push(`${label(el)} ${box}`);
    }
    // under: content that runs below the floor. One line per outermost element; the footer does not count.
    if (r.bottom > floor + 1 && el.textContent.trim() && !el.contains(kb) && !el.closest('.k-foot') && !low.some((p) => p.contains(el))) {
      low.push(el);
      out.under.push(`${label(el)} ${box}`);
    }
    const ox = cs.overflowX;
    const oy = cs.overflowY;
    if (
      (ox !== 'visible' && el.scrollWidth > el.clientWidth + 1) ||
      (oy !== 'visible' && el.scrollHeight > el.clientHeight + 1)
    ) {
      if (el.textContent.trim())
        out.clip.push(`${label(el)} sw${el.scrollWidth}/cw${el.clientWidth} sh${el.scrollHeight}/ch${el.clientHeight}`);
    }
    if (cs.textOverflow === 'ellipsis' && el.scrollWidth > el.clientWidth + 1) out.clip.push(`ELLIPSIS ${label(el)}`);
    const hasText = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
    if (!hasText) continue;
    // tiny: HTML text under 20px (svg text never gets here).
    // ponytail: computed font-size; text inside a scaled ancestor is not corrected. Multiply by the ancestor scale if a slide ever scales a mock.
    if (parseFloat(cs.fontSize) < 20) out.tiny.push(`${label(el)} ${cs.fontSize}`);
    let p = el.parentElement;
    while (p && p !== s) {
      const pc = getComputedStyle(p);
      const framed =
        (pc.backgroundColor !== 'rgba(0, 0, 0, 0)' && pc.backgroundColor !== 'transparent') ||
        parseFloat(pc.borderTopWidth) > 0 ||
        parseFloat(pc.borderLeftWidth) > 0;
      if (framed) {
        const pr = p.getBoundingClientRect();
        if (r.right > pr.right + 2 || r.left < pr.left - 2 || r.bottom > pr.bottom + 2 || r.top < pr.top - 2)
          out.spill.push(`${label(el)} outside ${label(p).slice(0, 60)}`);
        break;
      }
      p = p.parentElement;
    }
    const range = document.createRange();
    const lines = [];
    for (const n of el.childNodes) {
      if (n.nodeType !== 3) continue;
      for (const m of n.textContent.matchAll(/\S+/g)) {
        range.setStart(n, m.index);
        range.setEnd(n, m.index + m[0].length);
        const rr = range.getClientRects()[0];
        if (!rr) continue;
        let L = lines.find((l) => Math.abs(l.top - rr.top) < rr.height * 0.5);
        if (!L) {
          L = { top: rr.top, words: [] };
          lines.push(L);
        }
        L.words.push(m[0]);
      }
    }
    if (lines.length > 1) {
      lines.sort((a, b) => a.top - b.top);
      const last = lines[lines.length - 1];
      const txt = el.textContent.trim().replace(/\s+/g, ' ');
      if (last.words.length === 1 && !el.children.length)
        out.orphan.push(`${label(el)} last="${last.words[0]}" lines=${lines.length}`);
      if (txt.length < 34 && !/^(p|li|h1|h2|h3)$/i.test(el.tagName)) out.wrap.push(`${label(el)} lines=${lines.length}`);
    }
  }
  for (const p of s.querySelectorAll('.k-card, .k-ia, .k-band, .k-flow-card, .k-layer, .panel, [class*="panel"]')) {
    if (!visible(p)) {
      out.blank.push(`INVISIBLE ${label(p)}`);
      continue;
    }
    if (![...p.querySelectorAll('*')].some(visible) && !p.textContent.trim()) out.blank.push(`EMPTY ${label(p)}`);
  }
  return out;
}

(async () => {
  const browser = await chromium.launch({ executablePath: CHROME, headless: true });
  const ctx = await browser.newContext({
    viewport: { width: 1920, height: 1080 },
    reducedMotion: motion ? 'no-preference' : 'reduce',
  });
  const errors = [];
  const report = {};
  const url = require('node:url').pathToFileURL(FILE).href;

  const probe = await ctx.newPage();
  probe.on('pageerror', (e) => errors.push(`#probe pageerror: ${e.message}`));
  await probe.goto(`${url}#1`, { waitUntil: 'networkidle' });
  const N = await probe.evaluate(() => document.querySelectorAll('.slide').length);
  const meta = await probe.evaluate(() => ({
    count: document.querySelector('#count')?.textContent || '',
    deck: !!window.DECK,
    total: window.DECK?.total,
  }));
  console.log(`slides: ${N} | #count "${meta.count}" | DECK ${meta.deck} total=${meta.total}`);
  if (process.env.PRINT === '1') {
    await probe.emulateMedia({ media: 'print' });
    // The reduced-motion rule of base.css turns the switch to the print styles into a 0.2s transition:
    // let it end, or the slides still measure hidden and the PDF prints them half faded.
    await probe.evaluate(() => {
      document.body.getBoundingClientRect();
      return Promise.all(document.getAnimations().filter((a) => a instanceof CSSTransition).map((a) => a.finished.catch(() => {})));
    });
    const pr = await probe.evaluate(() => {
      const ss = [...document.querySelectorAll('.slide')];
      const hidden = ss.filter((s) => getComputedStyle(s).visibility === 'hidden' || getComputedStyle(s).display === 'none');
      const ghost = [...document.querySelectorAll('.slide [data-b]')].filter((el) => parseFloat(getComputedStyle(el).opacity) < 1);
      return { slides: ss.length, hidden: hidden.length, ghost: ghost.length };
    });
    console.log(`print: ${pr.slides} slides, ${pr.hidden} hidden, ${pr.ghost} [data-b] below full opacity`);
    await probe.pdf({ path: path.join(OUT, 'print.pdf'), width: '1920px', height: '1080px', printBackground: true });
    console.log(`print pdf: ${path.join(OUT, 'print.pdf')}`);
  }
  await probe.close();

  for (let i = 1; i <= N; i++) {
    if (only && !only.includes(i)) continue;
    const page = await ctx.newPage();
    page.on('console', (m) => {
      if (m.type() === 'error' || m.type() === 'warning') errors.push(`#${i} console.${m.type()}: ${m.text()}`);
    });
    page.on('pageerror', (e) => errors.push(`#${i} pageerror: ${e.message}`));
    page.on('requestfailed', (r) => errors.push(`#${i} requestfailed: ${r.url()} ${r.failure()?.errorText}`));
    await page.goto(`${url}#${i}`, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(motion ? 6000 : 600);
    for (let k = 0; k < step; k++) {
      await page.keyboard.press('ArrowRight');
      await page.waitForTimeout(2500);
    }
    if (i === 1 || (only && i === only[0])) {
      const fonts = await page.evaluate(() =>
        [...document.fonts]
          .filter((f) => f.status === 'loaded')
          .map((f) => `${f.family} ${f.weight}`)
          .join(', '),
      );
      console.log(`fonts loaded: ${fonts || 'NONE'}`);
    }
    report[i] = await page.evaluate(audit);
    const name = `s${String(i).padStart(2, '0')}${motion ? `_motion${step}` : ''}.png`;
    await page.screenshot({ path: path.join(OUT, name) });
    await page.close();
  }
  for (const [k, v] of Object.entries(report)) {
    const lines = Object.entries(v)
      .filter(([, a]) => a.length)
      .map(([n, a]) => `  ${n}: ${a.join('\n    | ')}`);
    console.log(`#${k} ${lines.length ? `\n${lines.join('\n')}` : 'clean'}`);
  }
  console.log(`shots: ${OUT}`);
  console.log(`ERRORS: ${errors.length ? `\n${errors.join('\n')}` : 'none'}`);
  await browser.close();
})();
