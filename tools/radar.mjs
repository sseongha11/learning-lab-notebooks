/* radar.mjs: collects the research page's data into one file, radar.json.

   Conferences  the open list kept by Hugging Face (github.com/huggingface/ai-deadlines, MIT licence): name, dates,
                place and the next deadline of AI, vision, language and robotics conferences.
   Papers       OpenAlex (openalex.org, CC0 data): recent papers for a few fixed topics. Title, authors, venue, link.

   Without a key OpenAlex shares a small daily allowance between everyone on the same network, so a run can be
   refused (HTTP 429); set OPENALEX_KEY (free, from openalex.org) to avoid that.
   Only facts and links are kept; no abstracts or full text. A source that fails keeps what the old file had.
   Run:  node scripts/radar.mjs [output file]      (default public/radar.json)
   A copy of this script runs once a week in the public notebooks repository (see its .github/workflows/radar.yml). */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import YAML from 'yaml';

const out = path.resolve(process.argv[2] || path.join(import.meta.dirname, '../public/radar.json'));
const old = (() => { try { return JSON.parse(fs.readFileSync(out, 'utf8')); } catch { return {}; } })();
const today = new Date().toISOString().slice(0, 10);
const day = v => { const m = /^(\d{4}-\d{2}-\d{2})/.exec(String(v || '')); return m ? m[1] : null; };

const TOPIC = { 'computer-vision': 'Vision', 'natural-language-processing': 'Language', robotics: 'Robotics', 'machine-learning': 'Machine learning',
  'data-mining': 'Data', 'reinforcement-learning': 'Machine learning', 'human-computer-interaction': 'People and AI', 'signal-processing': 'Signals', 'speech': 'Language' };

async function conferences() {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'radar-'));
  const tar = path.join(tmp, 'd.tgz');
  const r = await fetch('https://codeload.github.com/huggingface/ai-deadlines/tar.gz/refs/heads/main');
  if (!r.ok) throw new Error('conference list: HTTP ' + r.status);
  fs.writeFileSync(tar, Buffer.from(await r.arrayBuffer()));
  execFileSync('tar', ['-xzf', tar, '-C', tmp, '--strip-components=1']);
  const dir = path.join(tmp, 'src/data/conferences'), rows = [];
  for (const f of fs.readdirSync(dir).filter(x => x.endsWith('.yml'))) {
    let list; try { list = YAML.parse(fs.readFileSync(path.join(dir, f), 'utf8')); } catch { continue; }
    for (const c of Array.isArray(list) ? list : []) {
      const end = day(c.end) || day(c.start);
      if (!c.title || !end || end < today) continue;                      // only conferences still to come
      const dl = (Array.isArray(c.deadlines) ? c.deadlines : []).map(d => ({ label: String(d.label || d.type || 'Deadline'), date: day(d.date), type: d.type }))
        .concat(c.abstract_deadline ? [{ label: 'Abstract', date: day(c.abstract_deadline), type: 'abstract' }] : [], c.deadline ? [{ label: 'Paper submission', date: day(c.deadline), type: 'paper' }] : [])
        .filter(d => d.date && d.date >= today && !/notification|camera|rebuttal|review|decision/i.test(d.type + ' ' + d.label)).sort((a, b) => a.date.localeCompare(b.date));
      const topics = [...new Set((c.tags || []).map(t => TOPIC[t]).filter(Boolean))].slice(0, 2);
      rows.push({ name: String(c.title), year: c.year || null, full: c.full_name || '', link: /^https?:\/\//.test(c.link || '') ? c.link : '', start: day(c.start), end,
        place: [c.city, c.country].filter(Boolean).join(', '), topics: topics.length ? topics : ['Machine learning'], deadline: dl[0] ? dl[0].date : null, deadlineLabel: dl[0] ? dl[0].label.slice(0, 60) : '' });
    }
  }
  fs.rmSync(tmp, { recursive: true, force: true });
  if (rows.length < 5) throw new Error('conference list: only ' + rows.length + ' rows');
  // open deadlines first (soonest first), then the rest by start date
  return rows.sort((a, b) => (a.deadline ? 0 : 1) - (b.deadline ? 0 : 1) || (a.deadline || a.start).localeCompare(b.deadline || b.start));
}

const PAPERS = [
  ['AI in construction', 'artificial intelligence construction project site'],
  ['Infrastructure inspection', 'deep learning defect detection infrastructure inspection'],
  ['Vision-language models', 'vision-language model'],
  ['Document AI', 'document understanding large language model'],
  ['Geospatial AI', 'geospatial deep learning remote sensing'],
  ['Robotics', 'robot learning manipulation navigation'],
  ['Multi-agent systems', 'large language model multi-agent system'],
  ['Digital twins', 'digital twin built environment']
];
async function papers() {
  const from = new Date(Date.now() - 120 * 864e5).toISOString().slice(0, 10), groups = [];
  for (const [topic, q] of PAPERS) {
    const url = 'https://api.openalex.org/works?search=' + encodeURIComponent(q) + '&filter=from_publication_date:' + from + ',to_publication_date:' + today + ',type:article|preprint,has_doi:true&per-page=6&select=title,publication_date,doi,authorships,primary_location' + (process.env.OPENALEX_KEY ? '&api_key=' + process.env.OPENALEX_KEY : '');
    const r = await fetch(url, { headers: { 'User-Agent': 'learning-lab-radar' } });
    if (!r.ok) throw new Error('papers: HTTP ' + r.status);
    const items = ((await r.json()).results || []).filter(w => w.title && w.doi && !/zenodo|research square|ssrn|preprints\.org|figshare/i.test((w.primary_location && w.primary_location.source && w.primary_location.source.display_name) || '')).map(w => ({
      title: String(w.title).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim().slice(0, 220),
      authors: (w.authorships || []).slice(0, 3).map(a => a.author && a.author.display_name).filter(Boolean).join(', ') + ((w.authorships || []).length > 3 ? ' et al.' : ''),
      date: w.publication_date, venue: (w.primary_location && w.primary_location.source && w.primary_location.source.display_name) || '', url: w.doi }));
    groups.push({ topic, items });
    await new Promise(ok => setTimeout(ok, 1200));
  }
  if (!groups.some(g => g.items.length)) throw new Error('papers: nothing found');
  return groups;
}

const res = { updated: new Date().toISOString(), conferences: old.conferences || [], papers: old.papers || [] };
let good = 0;
for (const [k, f] of [['conferences', conferences], ['papers', papers]]) {
  try { res[k] = await f(); good++; console.log('radar: ' + k + ' ok (' + res[k].length + ')'); }
  catch (e) { console.warn('radar: kept the old ' + k + ' (' + e.message + ')'); }
}
if (good || !fs.existsSync(out)) { if (!good) res.updated = old.updated || null; fs.mkdirSync(path.dirname(out), { recursive: true }); fs.writeFileSync(out, JSON.stringify(res)); }
