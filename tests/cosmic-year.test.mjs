// Anul cosmic: evenimentele proiectate într-un an calendaristic. Rulare: node tests/cosmic-year.test.mjs
import {createRequire} from 'module'; import path from 'node:path'; import {fileURLToPath} from 'node:url';
const require = createRequire(process.env.PW_ROOT || import.meta.url); const {chromium} = require('playwright');
const FILE = 'file://' + path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'index.html');
let ok = 0, bad = 0; const t = (n, c, x) => { if (c) { ok++; console.log('  ok  ', n); } else { bad++; console.log('  FAIL', n, x ?? ''); } };
const b = await chromium.launch({executablePath: process.env.CHROMIUM_PATH || undefined, args: ['--no-sandbox']});
const ctx = await b.newContext({viewport: {width: 1100, height: 900}});
const net = []; await ctx.route(/^https?:/, r => { net.push(r.request().url()); r.abort(); });
const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
await p.goto(FILE + '#en'); await p.waitForTimeout(3600);
t('fără erori/CSP, 0 cereri de rețea', errs.length === 0 && net.length === 0, [errs, net]);
const n = await p.$$eval('#cy-list li', a => a.length);
t('listă populată', n > 20, n);
const first = await p.$eval('#cy-list li:first-child time', e => e.textContent), last = await p.$eval('#cy-list li:last-child time', e => e.textContent);
t('primul eveniment la începutul anului', /^1 January.*00:00:0\d$/.test(first), first);
t('ultimul eveniment în ultima zi', /^31 December/.test(last), last);
const fs = await p.$$eval('#cy-list time', a => a.map(e => +e.dataset.f)); t('ordonat crescător', fs.every((v, i) => i === 0 || v >= fs[i - 1]));
t('Sistemul Solar ~ septembrie (4,6 mld. ani în urmă)', await p.evaluate(() => { const f = HZ_CY.rows().find(r => /Formarea Sistemului Solar/.test(HZ_CMP.events()[r.i].title)); return f && f.f > 0.64 && f.f < 0.68; }));
t('Sagan: 31 dec 23:59:59 = prezent', await p.evaluate(() => /31/.test(HZ_CY.fmt(0.99999999, 'en')) && /23:59:5/.test(HZ_CY.fmt(0.99999999, 'en'))));
import fs0 from 'node:fs';
for (const l of ['ro', 'fr', 'it', 'es', 'pt', 'de', 'hu', 'en']) {
  await p.goto(FILE + '#' + l); await p.reload(); await p.waitForTimeout(2500);
  const h = await p.textContent('#cy-h'); t('titlu ' + l + ': ' + h, h.length > 4 && (l === 'en') === /cosmic year/i.test(h), h);
}
if (process.env.AXE_PATH) { await p.evaluate(fs0.readFileSync(process.env.AXE_PATH, 'utf8')); const v = await p.evaluate(async () => (await axe.run('#cosmic-year-section')).violations.map(v => v.id)); t('axe: 0 încălcări în secțiune', v.length === 0, v); }
await b.close(); console.log(`${ok} reușite, ${bad} eșuate`); process.exit(bad ? 1 : 0);
