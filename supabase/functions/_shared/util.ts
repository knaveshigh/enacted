import { createClient } from 'npm:@supabase/supabase-js@2';

export const db = createClient(
  Deno.env.get('SUPABASE_URL')!,
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,
  { auth: { persistSession: false } }
);

export const json = (o: unknown, status = 200) =>
  new Response(JSON.stringify(o, null, 2), { status, headers: { 'content-type': 'application/json' } });

// Ingest functions only run for pg_cron or an operator holding the shared secret stored in app_setting.
export async function authorized(req: Request): Promise<boolean> {
  const got = req.headers.get('x-enacted-key');
  if (!got) return false;
  const { data } = await db.from('app_setting').select('value').eq('key', 'cron_secret').single();
  return !!data && data.value === got;
}

export async function setting(key: string, fallback = ''): Promise<string> {
  const { data } = await db.from('app_setting').select('value').eq('key', key).maybeSingle();
  return data?.value ?? fallback;
}

export async function saveSetting(key: string, value: string) {
  await db.from('app_setting').upsert({ key, value });
}

export async function startRun(source: string, mode: string, meta: Record<string, unknown> = {}) {
  const { data } = await db.from('ingest_run').insert({ source, mode, meta }).select('id').single();
  return data!.id as number;
}

export async function endRun(id: number, patch: Record<string, unknown>) {
  await db.from('ingest_run').update({ ...patch, finished_at: new Date().toISOString() }).eq('id', id);
}

export async function jurisdictionId(slug: string): Promise<number | null> {
  const { data } = await db.from('jurisdiction').select('id').eq('slug', slug).maybeSingle();
  return data?.id ?? null;
}

const topicCache = new Map<string, number>();
export async function topicId(slug: string): Promise<number> {
  if (topicCache.size === 0) {
    const { data } = await db.from('topic').select('id, slug');
    for (const t of data ?? []) topicCache.set(t.slug, t.id);
  }
  return topicCache.get(slug) ?? topicCache.get('other')!;
}

// Upserts a law plus its raw source record and primary topic. Returns the law id.
export async function upsertLaw(law: Record<string, unknown>, raw: unknown, topicSlug: string | null, replaceTopic = true) {
  const { data, error } = await db.from('law').upsert(law, { onConflict: 'source,source_key' }).select('id').single();
  if (error) throw new Error('law upsert: ' + error.message);
  const id = data.id as number;
  await db.from('source_record').upsert(
    { source: law.source, external_id: law.source_key, law_id: id, raw_json: raw, fetched_at: new Date().toISOString() },
    { onConflict: 'source,external_id' }
  );
  if (topicSlug && !replaceTopic) {
    const { count } = await db.from('law_topic').select('law_id', { count: 'exact', head: true }).eq('law_id', id).eq('is_primary', true);
    if (count) return id;
  }
  if (topicSlug) {
    const tid = await topicId(topicSlug);
    await db.from('law_topic').delete().eq('law_id', id).eq('is_primary', true).neq('topic_id', tid);
    await db.from('law_topic').upsert({ law_id: id, topic_id: tid, is_primary: true }, { onConflict: 'law_id,topic_id' });
  }
  return id;
}

// Keyword rules that map a source's subject words to Enacted's topics.
const RULES: [string, RegExp][] = [
  ['veterans', /veteran/i],
  ['government', /appropriat|continuing|post office|postal|commemorat|designat|naming|election|government operations|federal officials|congress/i],
  ['housing', /\bhousing|\brent(al|er|s)?\b|landlord|tenant|zoning|homeless|mortgage|eviction|dwelling/i],
  ['taxes', /\btax|revenue|\bfees?\b|taxation/i],
  ['transportation', /transport|traffic|vehicle|highway|\broads?\b|transit|motor|driv|aviation|\brail/i],
  ['health', /health|medic|hospital|\bdrugs?\b|insurance|mental|disease/i],
  ['education', /educat|school|college|universit|student/i],
  ['labor', /labor|employ|wage|worker|workforce|\bunions?\b/i],
  ['environment', /environment|climate|energy|pollut|conservation|wildlife|natural resources|\btrees?\b|public lands/i],
  ['safety', /crime|law enforcement|police|safety|\bcourts?\b|criminal|firearm|emergenc|\bfire\b|armed forces|national security/i],
  ['infrastructure', /infrastructure|broadband|utilit|\bwater|sewer|public works|communication|technology/i],
  ['business', /commerce|business|licens|permit|trade|consumer|\bbank|financ|economic/i],
];
export function topicFromText(...parts: (string | null | undefined)[]): string {
  const s = parts.filter(Boolean).join(' ');
  for (const [slug, re] of RULES) if (re.test(s)) return slug;
  return 'other';
}

export const stripHtml = (h: string) =>
  h.replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\s+/g, ' ').trim();

export const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
