// State laws from the Open States v3 API (run by Plural). Pages through bills with recent actions in each
// configured state and keeps only those whose actions show they became law: signed by the governor,
// passed over a veto, or became law without a signature. Needs OPENSTATES_API_KEY.
import { json, authorized, startRun, endRun, jurisdictionId, upsertLaw, topicFromText, setting, saveSetting, sleep } from '../_shared/util.ts';

const API = 'https://v3.openstates.org';
const KEY = Deno.env.get('OPENSTATES_API_KEY');
const ENACTED = ['became-law', 'executive-signature', 'veto-override-passage'];

Deno.serve(async (req) => {
  if (!(await authorized(req))) return json({ error: 'unauthorized' }, 401);
  const body = await req.json().catch(() => ({}));
  const run = await startRun('openstates', 'sync');
  let fetched = 0, upserted = 0;
  try {
    if (!KEY) throw new Error('OPENSTATES_API_KEY is not set. Add it under Edge Functions > Secrets.');
    const states: string[] = body.states ?? (await setting('openstates_states', 'ga')).split(',').map((s) => s.trim()).filter(Boolean);
    const maxPages = body.maxPages ?? 15;
    for (const st of states) {
      const jid = await jurisdictionId(st);
      if (!jid) continue;
      const since = body.since ?? (await setting(`openstates_since_${st}`, '2026-01-01'));
      let newest = since;
      for (let page = 1; page <= maxPages; page++) {
        const q = new URLSearchParams({ jurisdiction: st, action_since: since, sort: 'latest_action_desc', per_page: '20', page: String(page) });
        for (const inc of ['actions', 'abstracts', 'sources']) q.append('include', inc);
        const res = await fetch(`${API}/bills?${q}`, { headers: { 'X-API-KEY': KEY } });
        if (res.status === 429) { await sleep(5000); page--; continue; }
        if (!res.ok) throw new Error(`openstates ${res.status}: ${(await res.text()).slice(0, 200)}`);
        const data = await res.json();
        fetched++;
        for (const b of data.results ?? []) {
          const acts = (b.actions ?? []).slice().sort((a: any, c: any) => (a.date < c.date ? -1 : 1));
          const done = acts.filter((a: any) => (a.classification ?? []).some((k: string) => ENACTED.includes(k)));
          if (!done.length) continue;
          const vetoedAfter = acts.some((a: any) => (a.classification ?? []).includes('executive-veto') && a.date > done[done.length - 1].date);
          if (vetoedAfter) continue;
          const when = String(done[done.length - 1].date).slice(0, 10);
          if (when > newest) newest = when;
          const abstract = (b.abstracts ?? [])[0]?.abstract ?? null;
          await upsertLaw({
            jurisdiction_id: jid, source: 'openstates', source_key: b.id,
            identifier: b.identifier, title: b.title, summary: abstract, summary_source: abstract ? 'official' : null,
            passed_on: when, signed_on: when, session: b.session,
            official_url: (b.sources ?? [])[0]?.url ?? b.openstates_url, text_url: b.openstates_url,
            needs_review: !abstract
          }, b, topicFromText((b.subject ?? []).join(' '), b.title));
          upserted++;
        }
        if (page >= (data.pagination?.max_page ?? 1)) break;
        await sleep(2100);
      }
      await saveSetting(`openstates_since_${st}`, newest);
    }
    await endRun(run, { ok: true, fetched, upserted });
    return json({ ok: true, fetched, upserted });
  } catch (e) {
    await endRun(run, { ok: false, fetched, upserted, error: String(e) });
    return json({ ok: false, error: String(e), fetched, upserted }, 500);
  }
});
