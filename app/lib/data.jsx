'use client';
// Loads the public law bundles (identical for every reader) and exposes them to the pages.
// Nothing about the reader is sent: the same files are fetched no matter what someone follows.
import React, { useEffect, useState } from 'react';

const BASE = process.env.NEXT_PUBLIC_BUNDLES_URL || 'https://wyyuexutrypxqyrgigbl.supabase.co/storage/v1/object/public/bundles';
const STORE_KEY = 'enacted.app.v1';

// The page templates use short place keys from the mockup. Live data uses Open Civic Data based slugs;
// this maps the ones the templates know about, and leaves every other slug as it is.
const ALIAS = {
  'ga-dekalb-county': 'dekalb', 'ga-decatur': 'decatur', 'ga-tucker': 'tucker', 'ga-atlanta': 'atlanta', 'ga-savannah': 'savannah',
  'ga-fulton-county': 'fulton', 'ga-chatham-county': 'chatham', 'il-cook-county': 'cook', 'tx-travis-county': 'travis', 'tx-austin': 'austin'
};
const short = (slug) => ALIAS[slug] || slug;
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const fmt = (d) => (d ? MON[Number(d.slice(5, 7)) - 1] + ' ' + Number(d.slice(8, 10)) : '');

function toCard(l) {
  const sentences = (l.summary || '').split(/(?<=[.!?])\s+(?=[A-Z])/).filter(Boolean);
  const lead = sentences.slice(0, 2).join(' ');
  return {
    key: l.key, pk: short(l.pk), level: l.level, place: l.place,
    id: l.identifier || l.bill_identifier || '', bill: l.bill_identifier,
    title: l.title, summary: lead || 'Plain-language summary coming. The official text is linked on the law page.',
    passed: l.passed, eff: l.eff, topic: l.topic, sub: l.topic, cov: l.cov || 0,
    passedLabel: (l.level === 'Nation' || l.level === 'State' ? 'Signed ' : 'Adopted ') + fmt(l.passed),
    vote: l.bill_identifier ? `Passed Congress as ${l.bill_identifier}` : 'Vote record coming',
    changes: sentences.length ? sentences.slice(0, 3) : ['Details are in the official text'],
    officialUrl: l.official_url, textUrl: l.text_url, summarySource: l.summary_source
  };
}

function followedStates() {
  try {
    const d = JSON.parse(window.localStorage.getItem(STORE_KEY) || 'null');
    const out = new Set();
    for (const f of (d && d.follows) || []) {
      const k = f.pk || f.area;
      if (typeof k === 'string' && /^[a-z]{2}(-|$)/.test(k) && k !== 'us') out.add(k.slice(0, 2));
    }
    return [...out];
  } catch (e) { return []; }
}

let loading = null;
async function load() {
  const get = async (f) => { const r = await fetch(`${BASE}/${f}`, { cache: 'no-cache' }); if (!r.ok) throw new Error(`${f}: ${r.status}`); return r.json(); };
  const index = await get('index.json');
  const want = new Set(['ga', ...followedStates()]);
  const files = ['federal.json', ...(index.states || []).filter((s) => want.has(s.state)).map((s) => s.path)];
  const parts = await Promise.all(files.map(get));
  const laws = []; const anc = { us: [] };
  for (const p of parts) {
    for (const l of p.laws || []) laws.push(toCard(l));
    for (const pl of p.places || []) anc[short(pl.slug)] = (pl.ancestors || []).map(short);
  }
  laws.sort((a, b) => ((a.passed || '') < (b.passed || '') ? 1 : -1));
  window.__enacted = { live: laws.length > 0, laws, anc, generatedAt: index.generated_at, states: index.states };
}

export function DataGate({ children }) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (window.__enacted) { setReady(true); return; }
    loading = loading || load().catch((e) => { window.__enacted = { live: false, error: String(e) }; });
    loading.then(() => setReady(true));
  }, []);
  if (!ready) {
    return (
      <div className="boot" role="status" aria-live="polite">
        <span className="boot-dots" aria-hidden="true"><i /><i /><i /><i /></span>
        <span>Loading the latest laws</span>
      </div>
    );
  }
  return children;
}
