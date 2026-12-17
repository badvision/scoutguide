"""Text/structure parity between two imported .plain.html files (capture-based vs REST-based).
Usage: python3 -I parity.py <a.plain.html> <b.plain.html>"""
import difflib
import html
import re
import sys


def txt(path):
    h = open(path, encoding='utf-8').read()
    h = re.sub(r'(?s)<div class="metadata">.*', '', h)
    return ' '.join(html.unescape(re.sub(r'<[^>]+>', ' ', h)).split())


def shape(path):
    h = open(path, encoding='utf-8').read()
    return {'imgs': h.count('<img'), 'blocks': re.findall(r'<div class="([a-z][a-z-]+)', h)}


a, b = sys.argv[1], sys.argv[2]
ta, tb = txt(a), txt(b)
print(f"{a.split('content/')[-1]}: capture {len(ta)} chars, rest {len(tb)} chars, text similarity {difflib.SequenceMatcher(None, ta, tb, autojunk=False).ratio():.3f}")
print('  capture', shape(a))
print('  rest   ', shape(b))
