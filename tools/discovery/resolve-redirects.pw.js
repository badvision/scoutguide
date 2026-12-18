// Run via the preview browser: resolves where each unmatched event URL redirects; posts results to the receiver log.
async (page) => {
  page.setDefaultTimeout(15000);
  const api = page.context().request;
  const list = await (await api.get('http://127.0.0.1:3355/list?name=unmatched-event-detail', { timeout: 15000 })).json();
  const out = [];
  for (const url of list) {
    try {
      const r = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 });
      out.push([url, r && r.status(), page.url()]);
    } catch (e) { out.push([url, 'err', String(e).slice(0, 60)]); }
  }
  await api.post('http://127.0.0.1:3355/result?name=event-redirects', { data: JSON.stringify(out), timeout: 15000 });
  const by = {}; out.forEach((o) => { by[o[1]] = (by[o[1]] || 0) + 1; });
  await page.goto('about:blank');
  return { n: out.length, by, sample: out.slice(0, 3) };
}
