"""For flagged pages, list the longest source text runs (main content of the catalog page.html)
that are absent from the imported .plain.html — to triage why a page scores low.
Usage: python3 -I missing-text.py <page-validation.json> [max_pages]"""
import html
import json
import os
import re
import sys

REPO = '/backups/badvision/scoutguide/repo'
val = json.load(open(sys.argv[1]))
limit = int(sys.argv[2]) if len(sys.argv) > 2 else 30
slugs = {}
pages_dir = os.path.join(REPO, 'catalog/.pages')
for d in os.listdir(pages_dir):
    pc = os.path.join(pages_dir, d, 'page-catalog.json')
    if os.path.exists(pc):
        slugs[json.load(open(pc))['url']] = d


def text_of(h):
    h = re.sub(r'(?is)<(script|style|noscript|template)\b.*?</\1>', ' ', h)
    h = re.sub(r'(?s)<[^>]+>', '\n', h)
    return [' '.join(html.unescape(t).split()) for t in h.split('\n')]


for p in [x for x in val['pages'] if x['status'] != 'pass'][:limit]:
    src = open(os.path.join(pages_dir, slugs[p['url']], 'page.html'), encoding='utf-8', errors='ignore').read()
    m = re.search(r'(?s)fl-builder-content-primary(.*?)(<footer|fl-builder-content-93)', src)
    runs = [t for t in text_of(m.group(1) if m else src) if len(t) >= 25]
    out = ' '.join(text_of(open(os.path.join(REPO, 'content', p['path'] + '.plain.html'), encoding='utf-8').read())).lower()
    miss = [t for t in runs if t.lower()[:60] not in out]
    print(f"== {p['score']:.2f} {p['path']}  missing {len(miss)}/{len(runs)} runs")
    for t in sorted(set(miss), key=len, reverse=True)[:3]:
        print('   -', t[:140])
