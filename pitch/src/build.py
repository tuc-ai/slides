#!/usr/bin/env python3
"""Concatenate the deck parts in src/ into one self-contained HTML file.

Usage:
  python3 build.py                      -> ../pitch.socialapp.html
  python3 build.py --out /tmp/x.html    -> any path
  python3 build.py --only s01,s09       -> only sections whose filename starts with a token
  python3 build.py --samples            -> also include _*.html / _*.css / _*.js sections
  python3 build.py --sections DIR --title T --out X
                                        -> another document on the same kit: sections from DIR, <title> and
                                           stage label set to T (the feature catalog in ../../funcionalidades)
"""
import argparse
import re
from pathlib import Path

HERE = Path(__file__).resolve().parent


def read(p):
    return p.read_text(encoding='utf-8') if p.exists() else ''


def resolve_refs(doc):
    """[[slide-id]] in speaker notes becomes the page the presenter sees in the footer: "slide 07" in the
    main flow, "A05" from the first data-appendix slide on. Notes stay right when slides move."""
    labels, n, a, app = {}, 0, 0, False
    for m in re.finditer(r'<section class="slide[^>]*>', doc):
        tag = m.group(0)
        sid = re.search(r'data-id="([^"]+)"', tag)
        if not sid:
            continue
        if 'data-nonum' in tag:
            labels[sid.group(1)] = 'a carta de abertura'
            continue
        if 'data-appendix' in tag:
            app = True
        if app:
            a += 1
            labels[sid.group(1)] = f'A{a:02d}'
        else:
            n += 1
            labels[sid.group(1)] = f'slide {n:02d}'
    return re.sub(r'\[\[(s[0-9a-z-]+)\]\]', lambda m: labels.get(m.group(1), m.group(0)), doc)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--out', default=str(HERE.parent / 'pitch.socialapp.html'))
    ap.add_argument('--only', default='')
    ap.add_argument('--samples', action='store_true')
    ap.add_argument('--src', default=str(HERE))
    ap.add_argument('--sections', default='')
    ap.add_argument('--title', default='')
    a = ap.parse_args()

    src = Path(a.src)
    sec = Path(a.sections) if a.sections else src / 'sections'
    only = [t.strip() for t in a.only.split(',') if t.strip()]

    def pick(ext):
        files = sorted(sec.glob('*.' + ext), key=lambda p: p.name) if sec.is_dir() else []
        keep = []
        for p in files:
            if p.name.startswith('_') and not a.samples:
                continue
            if only and not any(p.name.startswith(t) for t in only):
                continue
            keep.append(p)
        return keep

    html, css, js = pick('html'), pick('css'), pick('js')

    out = [read(src / 'head.html'), '    <style>\n', read(src / 'base.css'), read(src / 'kit.css')]
    out += [read(p) for p in css]
    out += ['    </style>\n</head>\n\n<body>\n', read(src / 'sprite.html'), '\n', read(src / 'stage-open.html')]
    out.append('\n'.join(read(p) for p in html))
    out += ['\n', read(src / 'stage-close.html'), '\n', read(src / 'chrome.html'), read(src / 'motion.html')]
    out += ['    <script>\n', read(src / 'engine.js'), '    </script>\n']
    for p in js:
        out += ['    <script>\n', read(p), '    </script>\n']
    out.append('</body>\n\n</html>')

    doc = ''.join(out)
    doc = resolve_refs(doc)
    if a.title:
        # head.html and stage-open.html carry the same title: swap both.
        doc = doc.replace(re.search(r'<title>(.*?)</title>', doc).group(1), a.title)
    dest = Path(a.out).resolve()
    dest.parent.mkdir(parents=True, exist_ok=True)
    dest.write_text(doc, encoding='utf-8')
    slides = len(re.findall(r'<section class="slide[\s"]', doc))
    print(f'built {dest} ({len(doc.encode("utf-8"))} bytes, {slides} slides)')
    print('sections: ' + (', '.join(p.name for p in html + css + js) or 'none'))


if __name__ == '__main__':
    main()
