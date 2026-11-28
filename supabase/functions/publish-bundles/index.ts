// Writes the public files every device downloads into the public "bundles" bucket:
//   index.json, federal.json and state-<code>.json for each state that has laws.
// They are the same for every reader, so fetching one reveals nothing about what someone follows.
import { db, json, authorized, startRun, endRun } from '../_shared/util.ts';

async function put(path: string, data: unknown) {
  const bytes = new TextEncoder().encode(JSON.stringify(data));
  const { error } = await db.storage.from('bundles').upload(path, bytes, { contentType: 'application/json', upsert: true, cacheControl: '300' });
  if (error) throw new Error(`upload ${path}: ${error.message}`);
  return bytes.length;
}

Deno.serve(async (req) => {
  if (!(await authorized(req))) return json({ error: 'unauthorized' }, 401);
  const run = await startRun('publish', 'bundles');
  try {
    const files: Record<string, number> = {};
    const { data: index, error: e1 } = await db.rpc('bundle_index');
    if (e1) throw new Error(e1.message);
    const { data: fed, error: e2 } = await db.rpc('bundle_federal');
    if (e2) throw new Error(e2.message);
    files['federal.json'] = await put('federal.json', fed);
    const states = (index.states ?? []).filter((s: any) => s.laws > 0 || s.state === 'ga');
    for (const s of states) {
      const { data, error } = await db.rpc('bundle_state', { code: s.state });
      if (error) throw new Error(error.message);
      files[s.path] = await put(s.path, data);
    }
    files['index.json'] = await put('index.json', { ...index, states: index.states.filter((s: any) => states.some((x: any) => x.state === s.state)) });
    await endRun(run, { ok: true, upserted: Object.keys(files).length, meta: files });
    return json({ ok: true, files });
  } catch (e) {
    await endRun(run, { ok: false, error: String(e) });
    return json({ ok: false, error: String(e) }, 500);
  }
});
