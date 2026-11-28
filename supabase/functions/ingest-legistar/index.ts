// City and county ordinances from the Legistar Web API (Granicus).
//   probe - checks which <client>.legistar.com names exist and whether they need a token
//   sync  - for enabled clients, pulls matters that passed since the last sync and keeps ordinances
import { db, json, authorized, startRun, endRun, upsertLaw, topicFromText, sleep } from '../_shared/util.ts';

const API = 'https://webapi.legistar.com/v1';
// Candidate client names for Georgia pilots, with the jurisdiction each would feed.
const CANDIDATES: [string, string][] = [
  ['atlanta', 'ga-atlanta'], ['atlantaga', 'ga-atlanta'], ['atlantacityga', 'ga-atlanta'],
  ['dekalbcountyga', 'ga-dekalb-county'], ['dekalbcounty', 'ga-dekalb-county'], ['dekalb', 'ga-dekalb-county'],
  ['fulton', 'ga-fulton-county'], ['fultoncountyga', 'ga-fulton-county'], ['fultoncounty', 'ga-fulton-county'],
  ['cobbcounty', 'ga-cobb-county'], ['cobbcountyga', 'ga-cobb-county'], ['gwinnettcounty', 'ga-gwinnett-county'], ['gwinnett', 'ga-gwinnett-county'],
  ['savannah', 'ga-savannah'], ['savannahga', 'ga-savannah'], ['chathamcounty', 'ga-chatham-county'],
  ['decatur', 'ga-decatur'], ['decaturga', 'ga-decatur'], ['tucker', 'ga-tucker'], ['tuckerga', 'ga-tucker'],
  ['augusta', 'ga-augusta-richmond-county-consolidated-government-balance'], ['columbusga', 'ga-columbus'], ['maconbibb', 'ga-macon-bibb-county'],
  ['athensclarke', 'ga-athens-clarke-county-unified-government-balance'], ['accgov', 'ga-athens-clarke-county-unified-government-balance'],
  ['sandysprings', 'ga-sandy-springs'], ['roswell', 'ga-roswell'], ['johnscreek', 'ga-johns-creek'], ['alpharetta', 'ga-alpharetta'],
  ['marietta', 'ga-marietta'], ['brookhaven', 'ga-brookhaven'], ['dunwoody', 'ga-dunwoody'], ['southfulton', 'ga-south-fulton'],
  ['austintexas', 'tx-austin'], ['austin', 'tx-austin']
];

async function probe(client: string) {
  try {
    const res = await fetch(`${API}/${client}/bodies?$top=1`, { headers: { accept: 'application/json' } });
    const text = await res.text();
    let note = text.slice(0, 160);
    let ok = res.ok;
    if (ok) { try { const j = JSON.parse(text); ok = Array.isArray(j); note = ok ? `${j.length ? 'bodies found' : 'empty'}` : note; } catch { ok = false; } }
    const needsToken = res.status === 401 || res.status === 403;
    return { status: res.status, ok, needsToken, note };
  } catch (e) { return { status: 0, ok: false, needsToken: false, note: String(e).slice(0, 160) }; }
}

Deno.serve(async (req) => {
  if (!(await authorized(req))) return json({ error: 'unauthorized' }, 401);
  const body = await req.json().catch(() => ({}));
  const mode = body.mode ?? 'sync';
  const run = await startRun('legistar', mode);
  let fetched = 0, upserted = 0;
  try {
    if (mode === 'probe') {
      const list: [string, string][] = body.candidates ?? CANDIDATES;
      const out: Record<string, unknown>[] = [];
      for (const [client, slug] of list) {
        const r = await probe(client);
        fetched++;
        const { data: j } = await db.from('jurisdiction').select('id').eq('slug', slug).maybeSingle();
        if (r.ok || r.needsToken) {
          await db.from('legistar_client').upsert({ client, jurisdiction_id: j?.id ?? null, needs_token: r.needsToken, last_probe_at: new Date().toISOString(), last_probe_status: r.status, last_probe_note: r.note });
        }
        out.push({ client, slug, ...r });
        await sleep(250);
      }
      await endRun(run, { ok: true, fetched, meta: { results: out } });
      return json({ ok: true, results: out });
    }
    const { data: clients } = await db.from('legistar_client').select('client, jurisdiction_id, last_synced_at').eq('enabled', true).not('jurisdiction_id', 'is', null);
    for (const c of clients ?? []) {
      const since = (c.last_synced_at ?? '2026-01-01T00:00:00Z').slice(0, 10);
      const filter = encodeURIComponent(`MatterPassedDate ge datetime'${since}'`);
      const token = Deno.env.get(`LEGISTAR_TOKEN_${c.client.toUpperCase()}`);
      const url = `${API}/${c.client}/matters?$filter=${filter}&$top=1000${token ? `&token=${token}` : ''}`;
      const res = await fetch(url, { headers: { accept: 'application/json' } });
      fetched++;
      if (!res.ok) throw new Error(`legistar ${c.client} ${res.status}`);
      const matters = await res.json();
      for (const m of matters) {
        const type = String(m.MatterTypeName ?? '');
        const status = String(m.MatterStatusName ?? '');
        if (!/ordinance/i.test(type) || !m.MatterPassedDate || /fail|veto|withdraw/i.test(status)) continue;
        const passed = String(m.MatterPassedDate).slice(0, 10);
        await upsertLaw({
          jurisdiction_id: c.jurisdiction_id, source: 'legistar', source_key: `${c.client}:${m.MatterId}`,
          identifier: m.MatterEnactmentNumber || m.MatterFile || `Matter ${m.MatterId}`,
          title: String(m.MatterTitle || m.MatterName || '').replace(/\s+/g, ' ').trim().slice(0, 400) || `Ordinance ${m.MatterFile}`,
          passed_on: passed, signed_on: m.MatterEnactmentDate ? String(m.MatterEnactmentDate).slice(0, 10) : null,
          official_url: `https://${c.client}.legistar.com/LegislationDetail.aspx?ID=${m.MatterId}&GUID=${m.MatterGuid}`,
          needs_review: true
        }, m, topicFromText(m.MatterTitle, m.MatterName));
        upserted++;
      }
      await db.from('legistar_client').update({ last_synced_at: new Date().toISOString() }).eq('client', c.client);
    }
    await endRun(run, { ok: true, fetched, upserted });
    return json({ ok: true, fetched, upserted });
  } catch (e) {
    await endRun(run, { ok: false, fetched, upserted, error: String(e) });
    return json({ ok: false, error: String(e), fetched, upserted }, 500);
  }
});
