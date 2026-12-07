const fs = require('fs'), path = require('path'); const dir = path.resolve(__dirname, '../site'); const bad = [];
for (const f of fs.readdirSync(dir).filter(x => x.endsWith('.html'))) {
  const h = fs.readFileSync(path.join(dir, f), 'utf8'); const g = r => (h.match(r) || [])[1] || '';
  const title = g(/<title>([^<]*)<\/title>/), desc = g(/<meta name="description" content="([^"]*)"/), robots = g(/<meta name="robots" content="([^"]*)"/);
  const idx = robots.startsWith('index'), h1 = (h.match(/<h1[ >]/g) || []).length;
  const imgs = (h.match(/<img [^>]*>/g) || []); const noAlt = imgs.filter(i => !/ alt=/.test(i)).length; const noDim = imgs.filter(i => !/width=/.test(i) && !/class="(card__photo|summary__photo)/.test(i)).length;
  const ld = [...h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(m => { try { return JSON.parse(m[1])['@type']; } catch (e) { return 'INVALID'; } });
  const row = [f.padEnd(24), ('T' + title.length).padEnd(5), ('D' + desc.length).padEnd(5), 'h1=' + h1, idx ? 'index' : 'NOINDEX', 'canon=' + /rel="canonical"/.test(h), 'og=' + /og:image"/.test(h), 'ld=[' + ld.join(',') + ']', 'imgs=' + imgs.length, 'noAlt=' + noAlt];
  console.log(row.join('  '));
  if (title.length > 65 || title.length < (f === 'index.html' ? 1 : 20)) bad.push(f + ' title length ' + title.length);
  if (desc.length > 165 || desc.length < 50) bad.push(f + ' desc length ' + desc.length);
  if (f !== 'seller-shop.html' && h1 !== 1) bad.push(f + ' h1 count ' + h1);
  if (idx && !/rel="canonical"/.test(h)) bad.push(f + ' missing canonical'); if (noAlt) bad.push(f + ' images without alt: ' + noAlt); if (ld.includes('INVALID')) bad.push(f + ' invalid JSON-LD');
}
console.log('\nsitemap:\n' + fs.readFileSync(path.join(dir, 'sitemap.xml'), 'utf8').match(/<loc>[^<]*/g).join('\n').replace(/<loc>/g, ' '));
console.log('\nrobots.txt:\n' + fs.readFileSync(path.join(dir, 'robots.txt'), 'utf8'));
console.log(bad.length ? 'PROBLEMS:\n' + bad.join('\n') : 'No SEO problems found');
