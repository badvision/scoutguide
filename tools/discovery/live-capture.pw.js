// Run via the preview browser (Playwright MCP run_code): captures queued live pages and posts them to the local receiver.
async (page) => {
  page.setDefaultTimeout(15000);
  const api = page.context().request;
  const start = Date.now(); const done = []; const failed = [];
  const q = await (await api.get('http://127.0.0.1:3355/next?n=160', { timeout: 15000 })).json();
  for (const url of q.urls) {
    if (Date.now() - start > 570000) break;
    try {
      const r = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 });
      await page.waitForLoadState('load', { timeout: 10000 }).catch(() => {});
      await page.waitForTimeout(1500);
      let html = await page.content();
      if (/Just a moment|challenge-platform/i.test(html.slice(0, 8000))) {
        await page.waitForTimeout(8000); html = await page.content();
      }
      if (/Just a moment|challenge-platform/i.test(html.slice(0, 8000))) { failed.push(['cf', url]); continue; }
      const final = page.url();
      if (final.replace(/\/$/, '') !== url.replace(/\/$/, '')) { failed.push(['redirect', url, final]); continue; }
      const s = await api.post('http://127.0.0.1:3355/save?url=' + encodeURIComponent(url), { data: html, headers: { 'content-type': 'text/html' }, timeout: 15000 });
      if (s.status() === 200 && r && r.status() < 400) done.push(url); else failed.push([r && r.status(), url]);
    } catch (e) { failed.push(['err', url, String(e).slice(0, 80)]); }
  }
  await page.goto('about:blank');
  return { remainingBefore: q.remaining, done: done.length, failed, secs: Math.round((Date.now() - start) / 1000) };
}
