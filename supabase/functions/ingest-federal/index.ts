// Federal laws from the Congress.gov API (Library of Congress). Two modes:
//   list   - pages through every law of a Congress and upserts the basics (cheap: ~1 request per 250 laws)
//   enrich - fills policy area, the official CRS summary and links for laws that lack them (2 requests per law)
// Uses CONGRESS_API_KEY when set; otherwise the shared api.data.gov DEMO_KEY, which is heavily rate limited.
import { db, json, authorized, startRun, endRun, jurisdictionId, upsertLaw, topicId, topicFromText, stripHtml, setting, sleep } from '../_shared/util.ts';

const API = 'https://api.congress.gov/v3';
const KEY = Deno.env.get('CONGRESS_API_KEY') ?? 'DEMO_KEY';
const TYPE_LABEL: Record<string, string> = { HR: 'H.R.', S: 'S.', HJRES: 'H.J.Res.', SJRES: 'S.J.Res.', HCONRES: 'H.Con.Res.', SCONRES: 'S.Con.Res.', HRES: 'H.Res.', SRES: 'S.Res.' };
const TYPE_PATH: Record<string, string> = { HR: 'house-bill', S: 'senate-bill', HJRES: 'house-joint-resolution', SJRES: 'senate-joint-resolution' };
const POLICY: Record<string, string> = {
  'Housing and Community Development': 'housing', 'Taxation': 'taxes', 'Economics and Public Finance': 'government',
  'Transportation and Public Works': 'transportation', 'Health': 'health', 'Education': 'education',
  'Labor and Employment': 'labor', 'Environmental Protection': 'environment', 'Energy': 'environment',
  'Public Lands and Natural Resources': 'environment', 'Water Resources Development': 'infrastructure',
  'Crime and Law Enforcement': 'safety', 'Law': 'safety', 'Emergency Management': 'safety',
  'Armed Forces and National Security': 'safety', 'Science, Technology, Communications': 'infrastructure',
  'Commerce': 'business', 'Finance and Financial Sector': 'business', 'Foreign Trade and International Finance': 'business',
  'Government Operations and Politics': 'government', 'Congress': 'government', 'International Affairs': 'government',
  'Immigration': 'government', 'Native Americans': 'government', 'Civil Rights and Liberties, Minority Issues': 'government',
  'Agriculture and Food': 'business', 'Families': 'health', 'Social Welfare': 'health', 'Sports and Recreation': 'other',
  'Arts, Culture, Religion': 'other', 'Animals': 'environment', 'Social Sciences and History': 'other'
};
const ord = (n: number) => n + (n % 100 >= 11 && n % 100 <= 13 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] ?? 'th');

async function get(path: string) {
  const url = `${API}${path}${path.includes('?') ? '&' : '?'}format=json&api_key=${KEY}`;
  const res = await fetch(url);
  if (res.status === 429) throw new Error('rate limited by api.data.gov (429). Set CONGRESS_API_KEY.');
  if (!res.ok) throw new Error(`congress.gov ${res.status} for ${path}`);
  return res.json();
}

function govinfo(lawNumber: string, kind: string) {
  const [c, n] = lawNumber.split('-');
  return `https://www.govinfo.gov/app/details/PLAW-${c}${kind === 'Private Law' ? 'pvt' : 'publ'}${n}`;
}

Deno.serve(async (req) => {
  if (!(await authorized(req))) return json({ error: 'unauthorized' }, 401);
  const body = await req.json().catch(() => ({}));
  const mode = body.mode ?? 'list';
  const run = await startRun('congress', mode, { demoKey: KEY === 'DEMO_KEY' });
  let fetched = 0, upserted = 0;
  try {
    const us = await jurisdictionId('us');
    if (!us) throw new Error('jurisdiction "us" missing: run the seed function first');
    if (mode === 'list') {
      const congresses = (body.congresses ?? (await setting('federal_congresses', '119')).split(',')).map((x: string | number) => Number(x));
      const maxPages = body.maxPages ?? 4;
      for (const congress of congresses) {
        for (let page = 0; page < maxPages; page++) {
          const data = await get(`/law/${congress}?limit=250&offset=${page * 250}`);
          fetched++;
          const bills = data.bills ?? [];
          for (const b of bills) {
            const law = (b.laws ?? [])[0];
            if (!law) continue;
            const type = String(b.type).toUpperCase();
            const signed = b.latestAction?.actionDate ?? null;
            await upsertLaw({
              jurisdiction_id: us, source: 'congress', source_key: `${congress}-${type.toLowerCase()}-${b.number}`,
              identifier: `${law.type === 'Private Law' ? 'Priv. L.' : 'Pub. L.'} ${law.number}`,
              bill_identifier: `${TYPE_LABEL[type] ?? type} ${b.number}`,
              title: b.title, passed_on: signed, signed_on: signed, session: `${ord(congress)} Congress`,
              official_url: govinfo(law.number, law.type),
              text_url: TYPE_PATH[type] ? `https://www.congress.gov/bill/${ord(congress)}-congress/${TYPE_PATH[type]}/${b.number}/text` : null
            }, b, topicFromText(b.title), false);
            upserted++;
          }
          if (!data.pagination?.next || bills.length < 250) break;
        }
      }
    } else if (mode === 'enrich') {
      const limit = body.limit ?? (KEY === 'DEMO_KEY' ? 8 : 60);
      const { data: todo } = await db.from('law').select('id, source_key').eq('source', 'congress').is('enriched_at', null).order('signed_on', { ascending: false }).limit(limit);
      for (const t of todo ?? []) {
        const [congress, type, number] = t.source_key.split('-');
        const bill = (await get(`/bill/${congress}/${type}/${number}`)).bill;
        const sums = (await get(`/bill/${congress}/${type}/${number}/summaries`)).summaries ?? [];
        fetched += 2;
        const latest = sums.sort((a: any, b: any) => (a.updateDate < b.updateDate ? 1 : -1))[0];
        const summary = latest ? stripHtml(latest.text).replace(/^This (bill|joint resolution)/, 'This law') : null;
        const topic = /veteran/i.test(bill?.title ?? '') ? 'veterans' : (POLICY[bill?.policyArea?.name] ?? 'other');
        await db.from('law').update({
          summary: summary ? summary.slice(0, 1400) : null,
          summary_source: summary ? 'official' : null,
          needs_review: !summary,
          enriched_at: new Date().toISOString()
        }).eq('id', t.id);
        const tid = await topicId(topic);
        await db.from('law_topic').delete().eq('law_id', t.id).eq('is_primary', true).neq('topic_id', tid);
        await db.from('law_topic').upsert({ law_id: t.id, topic_id: tid, is_primary: true }, { onConflict: 'law_id,topic_id' });
        await db.from('source_record').update({ raw_json: { bill, summaries: sums } }).eq('source', 'congress').eq('external_id', t.source_key);
        upserted++;
        await sleep(KEY === 'DEMO_KEY' ? 1500 : 200);
      }
    }
    await endRun(run, { ok: true, fetched, upserted });
    return json({ ok: true, mode, fetched, upserted, demoKey: KEY === 'DEMO_KEY' });
  } catch (e) {
    await endRun(run, { ok: false, fetched, upserted, error: String(e) });
    return json({ ok: false, error: String(e), fetched, upserted }, 500);
  }
});
