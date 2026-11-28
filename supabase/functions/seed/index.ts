// One-off loader: every US state, territory and county plus Georgia's cities from the Open Civic Data list,
// then state and county boundaries from the us-atlas package (Census cartographic boundaries).
import * as topojson from 'npm:topojson-client@3';
import { db, json, authorized, startRun, endRun } from '../_shared/util.ts';

const OCD_CSV = 'https://raw.githubusercontent.com/opencivicdata/ocd-division-ids/master/identifiers/country-us.csv';
const ATLAS = 'https://cdn.jsdelivr.net/npm/us-atlas@3';
const FIPS: Record<string, string> = { '01': 'al', '02': 'ak', '04': 'az', '05': 'ar', '06': 'ca', '08': 'co', '09': 'ct', '10': 'de', '11': 'dc', '12': 'fl', '13': 'ga', '15': 'hi', '16': 'id', '17': 'il', '18': 'in', '19': 'ia', '20': 'ks', '21': 'ky', '22': 'la', '23': 'me', '24': 'md', '25': 'ma', '26': 'mi', '27': 'mn', '28': 'ms', '29': 'mo', '30': 'mt', '31': 'ne', '32': 'nv', '33': 'nh', '34': 'nj', '35': 'nm', '36': 'ny', '37': 'nc', '38': 'nd', '39': 'oh', '40': 'ok', '41': 'or', '42': 'pa', '44': 'ri', '45': 'sc', '46': 'sd', '47': 'tn', '48': 'tx', '49': 'ut', '50': 'vt', '51': 'va', '53': 'wa', '54': 'wv', '55': 'wi', '56': 'wy', '60': 'as', '66': 'gu', '69': 'mp', '72': 'pr', '78': 'vi' };
// States whose cities get loaded now. Add more as coverage grows.
const CITY_STATES = new Set(['ga']);
const EXTRA_CITIES = new Set(['tx/place:austin']);

function parseCsvLine(line: string): string[] {
  const out: string[] = []; let cur = ''; let q = false;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (q) { if (c === '"' && line[i + 1] === '"') { cur += '"'; i++; } else if (c === '"') q = false; else cur += c; }
    else if (c === '"') q = true; else if (c === ',') { out.push(cur); cur = ''; } else cur += c;
  }
  out.push(cur); return out;
}

Deno.serve(async (req) => {
  if (!(await authorized(req))) return json({ error: 'unauthorized' }, 401);
  const body = await req.json().catch(() => ({}));
  const step = body.step ?? 'all';
  const run = await startRun('seed', step);
  const report: Record<string, unknown> = {};
  try {
    if (step === 'all' || step === 'places') {
      const text = await (await fetch(OCD_CSV)).text();
      const lines = text.split('\n');
      const hdr = parseCsvLine(lines[0]);
      const iId = hdr.indexOf('id'), iName = hdr.indexOf('name'), iVT = hdr.indexOf('validThrough'), iGeo = hdr.indexOf('census_geoid');
      const rows: Record<string, unknown>[] = [];
      for (const line of lines.slice(1)) {
        if (!line) continue;
        const c = parseCsvLine(line);
        const id = c[iId], name = c[iName], geo = (c[iGeo] || '').replace(/^place-/, '') || null;
        if (c[iVT]) continue;
        let m: RegExpMatchArray | null;
        if (id === 'ocd-division/country:us') rows.push({ ocd_id: id, slug: 'us', name: 'United States', short_name: 'Congress', level: 'nation', state_code: null, census_geoid: null });
        else if ((m = id.match(/^ocd-division\/country:us\/state:([a-z]{2})$/))) rows.push({ ocd_id: id, slug: m[1], name, short_name: name, level: 'state', state_code: m[1], census_geoid: Object.keys(FIPS).find((k) => FIPS[k] === m![1]) ?? null });
        else if ((m = id.match(/^ocd-division\/country:us\/state:([a-z]{2})\/(county|parish|borough):([^/]+)$/))) rows.push({ ocd_id: id, slug: `${m[1]}-${m[3].replace(/[_~.]/g, '-')}-${m[2]}`, name, short_name: name, level: 'county', state_code: m[1], census_geoid: geo });
        else if ((m = id.match(/^ocd-division\/country:us\/state:([a-z]{2})\/place:([^/]+)$/)) && (CITY_STATES.has(m[1]) || EXTRA_CITIES.has(`${m[1]}/place:${m[2]}`))) {
          const nm = name.replace(/ (city|town|village|CDP)$/i, '');
          rows.push({ ocd_id: id, slug: `${m[1]}-${m[2].replace(/[_~.]/g, '-')}`, name: nm, short_name: nm, level: 'city', state_code: m[1], census_geoid: geo });
        }
      }
      if (!rows.some((r) => r.slug === 'ga-tucker')) rows.push({ ocd_id: 'ocd-division/country:us/state:ga/place:tucker', slug: 'ga-tucker', name: 'Tucker', short_name: 'Tucker', level: 'city', state_code: 'ga', census_geoid: null });
      const seen = new Set<string>(); const uniq = rows.filter((r) => (seen.has(r.slug as string) ? false : (seen.add(r.slug as string), true)));
      for (let i = 0; i < uniq.length; i += 500) {
        const { error } = await db.from('jurisdiction').upsert(uniq.slice(i, i + 500), { onConflict: 'ocd_id', ignoreDuplicates: true });
        if (error) throw new Error('jurisdiction upsert: ' + error.message);
      }
      report.places = uniq.length;
    }
    if (step === 'all' || step === 'geoms') {
      const st = await (await fetch(`${ATLAS}/states-10m.json`)).json();
      const sf = (topojson.feature(st, st.objects.states) as any).features;
      const sItems = sf.filter((f: any) => FIPS[f.id]).map((f: any) => ({ slug: FIPS[f.id], gj: JSON.stringify(f.geometry) }));
      let n = 0;
      for (let i = 0; i < sItems.length; i += 20) { const { data, error } = await db.rpc('set_geoms', { items: sItems.slice(i, i + 20) }); if (error) throw new Error('state geoms: ' + error.message); n += data as number; }
      const co = await (await fetch(`${ATLAS}/counties-10m.json`)).json();
      const cf = (topojson.feature(co, co.objects.counties) as any).features;
      const cItems = cf.map((f: any) => ({ geoid: String(f.id), gj: JSON.stringify(f.geometry) }));
      for (let i = 0; i < cItems.length; i += 250) { const { data, error } = await db.rpc('set_geoms', { items: cItems.slice(i, i + 250) }); if (error) throw new Error('county geoms: ' + error.message); n += data as number; }
      report.geoms = n;
    }
    await endRun(run, { ok: true, upserted: (report.places as number) ?? 0, meta: report });
    return json({ ok: true, ...report });
  } catch (e) {
    await endRun(run, { ok: false, error: String(e) });
    return json({ ok: false, error: String(e) }, 500);
  }
});
