// Builds the stratified representative sample for template discovery (user-approved 2026-12-16).
// Deterministic: evenly spaced picks from each sitemap family / URL shape.
// Usage: node build-sample.js <familiesDir> <locationTermsJson> <out.txt>
const fs = require('fs');
const path = require('path');

const [famDir, locJson, outFile] = process.argv.slice(2);
const read = (f) => fs.readFileSync(path.join(famDir, `${f}.txt`), 'utf8').trim().split('\n');
const segs = (u) => new URL(u).pathname.split('/').filter(Boolean);
const spread = (list, n) => {
  if (list.length <= n) return [...list];
  const out = [];
  for (let i = 0; i < n; i += 1) out.push(list[Math.floor((i * list.length) / n)]);
  return out;
};

const picks = {};
picks.page = read('page'); // all 68 statics (includes homepage)
picks.category = read('category'); // all 32

const markets = read('markets');
const marketRoots = markets.filter((u) => segs(u).length === 1);
const chosenMarkets = new Set(spread(marketRoots, 10).map((u) => segs(u)[0]));
picks.markets = markets.filter((u) => chosenMarkets.has(segs(u)[0])); // 10 x 7

const post = read('post');
picks.post_bare = spread(post.filter((u) => segs(u).length === 1), 25);
picks.post_market_editorial = spread(post.filter((u) => segs(u).length === 3 && segs(u)[1] === 'editorial'), 30);
picks.post_franchise_blog = post.filter((u) => segs(u)[0] === 'franchise'); // all 11
const postOther = post.filter((u) => !(segs(u).length === 1 || (segs(u).length === 3 && segs(u)[1] === 'editorial') || segs(u)[0] === 'franchise'));
picks.post_other = postOther;

const ev = read('tribe_events');
picks.event_market = spread(ev.filter((u) => segs(u).length === 3 && segs(u)[1] === 'events'), 40);
picks.event_global = spread(ev.filter((u) => segs(u)[0] === 'event'), 20);
picks.event_other = ev.filter((u) => !(segs(u).length === 3 && segs(u)[1] === 'events') && segs(u)[0] !== 'event');

picks.directory = spread(read('directory'), 60);
picks.post_tag = spread(read('post_tag'), 10);
picks['directory-category'] = spread(read('directory-category'), 10);
const loc = fs.readFileSync(locJson, 'utf8').trim().split('\n').map((l) => JSON.parse(l).link);
picks.location = spread(loc, 10);

const all = [...new Set(Object.values(picks).flat())];
fs.writeFileSync(outFile, `${all.join('\n')}\n`);
const counts = Object.fromEntries(Object.entries(picks).map(([k, v]) => [k, v.length]));
console.log(JSON.stringify({ total: all.length, counts, markets: [...chosenMarkets] }, null, 1));
