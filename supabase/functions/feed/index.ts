// Public per-place feeds: /feed?place=ga-dekalb-county&format=rss|ics
// One feed per place, identical for everyone, so subscribing says nothing about what else a reader follows.
import { db } from '../_shared/util.ts';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const icsText = (s: string) => s.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');

Deno.serve(async (req) => {
  const u = new URL(req.url);
  const place = (u.searchParams.get('place') ?? '').toLowerCase();
  const format = u.searchParams.get('format') ?? 'rss';
  if (!/^[a-z0-9-]{2,80}$/.test(place)) return new Response('place is required, e.g. ?place=ga-dekalb-county', { status: 400 });
  const { data: j } = await db.from('jurisdiction').select('slug, name, level').eq('slug', place).maybeSingle();
  if (!j) return new Response('unknown place', { status: 404 });
  const { data: laws } = await db.from('law_card').select('key, title, summary, identifier, passed, eff, official_url').eq('pk', place).order('passed', { ascending: false }).limit(100);
  const cache = { 'cache-control': 'public, max-age=900' };
  if (format === 'ics') {
    const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+Z$/, 'Z');
    const ev = (laws ?? []).filter((l) => l.eff).map((l) => [
      'BEGIN:VEVENT', `UID:${l.key}@enacted`, `DTSTAMP:${stamp}`, `DTSTART;VALUE=DATE:${String(l.eff).replace(/-/g, '')}`,
      `SUMMARY:${icsText('Takes effect: ' + l.title)}`, `DESCRIPTION:${icsText((l.identifier ? l.identifier + '. ' : '') + (l.summary ?? ''))}`,
      l.official_url ? `URL:${l.official_url}` : '', 'END:VEVENT'].filter(Boolean).join('\r\n'));
    const body = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Enacted//Effective dates//EN', `X-WR-CALNAME:Enacted: ${icsText(j.name)}`, ...ev, 'END:VCALENDAR'].join('\r\n');
    return new Response(body, { headers: { 'content-type': 'text/calendar; charset=utf-8', ...cache } });
  }
  const items = (laws ?? []).map((l) => `<item><title>${esc(l.title)}</title><guid isPermaLink="false">${esc(l.key)}</guid>${l.official_url ? `<link>${esc(l.official_url)}</link>` : ''}<pubDate>${new Date(l.passed + 'T12:00:00Z').toUTCString()}</pubDate><description>${esc((l.identifier ? l.identifier + '. ' : '') + (l.summary ?? ''))}</description></item>`).join('');
  const body = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>Enacted: ${esc(j.name)}</title><link>https://enacted.example/${place}</link><description>Laws passed in ${esc(j.name)}</description>${items}</channel></rss>`;
  return new Response(body, { headers: { 'content-type': 'application/rss+xml; charset=utf-8', ...cache } });
});
