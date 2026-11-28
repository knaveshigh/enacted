'use client';
/* Generated from the mockup's MobileOnboard.dc.html by convert.mjs. Edit the mockup template, then regenerate. */
/* eslint-disable */
import React from 'react';
import { DCLogic } from '../lib/dc';

const CSS = "\nbody{margin:0;background:#FAFAF7}\na{color:#16181D;text-decoration:none}a:hover{color:#3E3EA8}\nbutton,input,select{font-family:inherit}button{cursor:pointer}\n.ic{display:inline-block;flex:none;width:18px;height:18px;background:currentColor;border-radius:50%;opacity:.35;-webkit-mask:center/contain no-repeat;mask:center/contain no-repeat}\n.ph{background:#E9E7E0 center/cover no-repeat}\n.i-nation{-webkit-mask-image:url(/assets/icons/nation.png);mask-image:url(/assets/icons/nation.png);opacity:1;border-radius:0}\n.i-state{-webkit-mask-image:url(/assets/icons/state.png);mask-image:url(/assets/icons/state.png);opacity:1;border-radius:0}\n.i-county{-webkit-mask-image:url(/assets/icons/county.png);mask-image:url(/assets/icons/county.png);opacity:1;border-radius:0}\n.i-city{-webkit-mask-image:url(/assets/icons/city.png);mask-image:url(/assets/icons/city.png);opacity:1;border-radius:0}\n.i-housing{-webkit-mask-image:url(/assets/icons/housing.png);mask-image:url(/assets/icons/housing.png);opacity:1;border-radius:0}\n.i-taxes{-webkit-mask-image:url(/assets/icons/taxes.png);mask-image:url(/assets/icons/taxes.png);opacity:1;border-radius:0}\n.i-transportation{-webkit-mask-image:url(/assets/icons/transportation.png);mask-image:url(/assets/icons/transportation.png);opacity:1;border-radius:0}\n.i-environment{-webkit-mask-image:url(/assets/icons/environment.png);mask-image:url(/assets/icons/environment.png);opacity:1;border-radius:0}\n.i-labor{-webkit-mask-image:url(/assets/icons/labor.png);mask-image:url(/assets/icons/labor.png);opacity:1;border-radius:0}\n.i-health{-webkit-mask-image:url(/assets/icons/health.png);mask-image:url(/assets/icons/health.png);opacity:1;border-radius:0}\n.i-infrastructure{-webkit-mask-image:url(/assets/icons/infrastructure.png);mask-image:url(/assets/icons/infrastructure.png);opacity:1;border-radius:0}\n.i-veterans{-webkit-mask-image:url(/assets/icons/veterans.png);mask-image:url(/assets/icons/veterans.png);opacity:1;border-radius:0}\n.i-business{-webkit-mask-image:url(/assets/icons/business.png);mask-image:url(/assets/icons/business.png);opacity:1;border-radius:0}\n.i-safety{-webkit-mask-image:url(/assets/icons/safety.png);mask-image:url(/assets/icons/safety.png);opacity:1;border-radius:0}\n.i-education{-webkit-mask-image:url(/assets/icons/education.png);mask-image:url(/assets/icons/education.png);opacity:1;border-radius:0}\n.i-renters{-webkit-mask-image:url(/assets/icons/renters.png);mask-image:url(/assets/icons/renters.png);opacity:1;border-radius:0}\n.i-builders{-webkit-mask-image:url(/assets/icons/builders.png);mask-image:url(/assets/icons/builders.png);opacity:1;border-radius:0}\n.ph-georgia{background-image:url(/assets/photos/georgia.jpg)}\n.ph-rural{background-image:url(/assets/photos/rural.jpg)}\n.ph-cottage{background-image:url(/assets/photos/cottage.jpg)}\n.ph-street{background-image:url(/assets/photos/street.jpg)}\n.ph-meeting{background-image:url(/assets/photos/meeting.jpg)}\n.i-law{-webkit-mask-image:url(/assets/icons/law.png);mask-image:url(/assets/icons/law.png);opacity:1;border-radius:0}\n.i-hide{-webkit-mask-image:url(/assets/icons/hide.png);mask-image:url(/assets/icons/hide.png);opacity:1;border-radius:0}\n.chev{transition:transform .2s ease}.tile{transition:transform .15s ease}.tile:hover{transform:translateY(-2px)}\n.frail{display:flex;flex-wrap:wrap;gap:8px}.mi:hover{background:#F3F1EA}\n/* Motion: small, purposeful, and off when the reader asks for reduced motion. */\n@keyframes rise{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}\n@keyframes pageIn{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}\n@keyframes dotIn{0%{opacity:0;transform:translateY(-7px) scale(.4)}70%{transform:translateY(1px) scale(1.15)}100%{opacity:1;transform:none}}\n@keyframes dotHop{0%,100%{transform:none}40%{transform:translateY(-5px)}}\n@keyframes popA{0%{transform:scale(1)}40%{transform:scale(1.35)}100%{transform:scale(1)}}\n@keyframes popB{0%{transform:scale(1)}40%{transform:scale(1.35)}100%{transform:scale(1)}}\n@keyframes toastIn{from{opacity:0;translate:0 18px}to{opacity:1;translate:0 0}}\n@keyframes accIn{from{opacity:0;transform:translateY(-5px)}to{opacity:1;transform:none}}\n@keyframes menuIn{from{opacity:0;transform:translateY(-4px) scale(.97)}to{opacity:1;transform:none}}\n@keyframes sheetUp{from{transform:translateY(100%)}to{transform:none}}\n@keyframes fadeIn{from{opacity:0}to{opacity:1}}\n@keyframes grow{from{transform:scaleX(0)}to{transform:none}}\n@keyframes mark{to{background-size:100% 100%}}\n@keyframes develop{from{filter:saturate(.15) brightness(1.08);transform:scale(1.035)}to{filter:none;transform:none}}\n@keyframes drawA{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}\n@keyframes drawB{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}\n@keyframes chipA{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:none}}\n@keyframes chipB{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:none}}\n@keyframes ring{0%{box-shadow:0 0 0 0 rgba(22,24,29,.35)}100%{box-shadow:0 0 0 9px rgba(22,24,29,0)}}\nmain{animation:pageIn .45s cubic-bezier(.2,.7,.2,1) backwards}\n.dots>span{animation:dotIn .5s cubic-bezier(.3,1.4,.5,1) both}.dots>span:nth-child(2){animation-delay:.07s}.dots>span:nth-child(3){animation-delay:.14s}.dots>span:nth-child(4){animation-delay:.21s}\na:hover>.dots>span,a:focus-visible>.dots>span{animation:dotHop .5s ease both}a:hover>.dots>span:nth-child(2){animation-delay:.06s}a:hover>.dots>span:nth-child(3){animation-delay:.12s}a:hover>.dots>span:nth-child(4){animation-delay:.18s}\n.fc{display:inline-block;animation:popA .45s cubic-bezier(.3,1.6,.5,1)}.fc1,.fc3,.fc5,.fc7,.fc9,.fc11,.fc13,.fc15,.fc17,.fc19,.fc21,.fc23,.fc25,.fc27,.fc29,.fc31,.fc33,.fc35,.fc37,.fc39,.fc41,.fc43,.fc45,.fc47,.fc49,.fc51,.fc53,.fc55,.fc57,.fc59,.fc61,.fc63,.fc65,.fc67,.fc69,.fc71,.fc73,.fc75,.fc77,.fc79{animation-name:popB}\nbutton{transition:background-color .18s ease,color .18s ease,border-color .18s ease,box-shadow .18s ease,transform .12s ease,opacity .18s ease}button:active{transform:scale(.97)}\n.lcard,.card,.tcard,.tile{animation:rise .5s cubic-bezier(.2,.7,.2,1) backwards;animation-delay:calc(min(var(--i,0),8) * 45ms)}\n.lcard,.card{transition:transform .2s ease,box-shadow .2s ease,border-color .2s ease}.lcard:hover,.card:hover{transform:translateY(-2px);box-shadow:0 12px 28px -16px rgba(22,24,29,.35);border-color:#D8D6CE!important}\n.lc-ph,.card .ph{transition:transform .6s cubic-bezier(.2,.7,.2,1)}.lcard:hover .lc-ph,.card:hover .ph{transform:scale(1.04)}\n.feat-ph{transition:transform 1.2s cubic-bezier(.2,.7,.2,1)}.feat:hover .feat-ph{transform:scale(1.04)}\n.hero-ph{animation:develop 1.2s cubic-bezier(.2,.7,.2,1) both}\n.toast{animation:toastIn .35s cubic-bezier(.2,.9,.3,1.25) both}\n[aria-expanded=\"true\"]+*{animation:accIn .28s cubic-bezier(.2,.7,.2,1) both}\n.chev{transition:transform .28s cubic-bezier(.3,1.5,.5,1)}\n[role=\"menu\"]{transform-origin:top right;animation:menuIn .18s ease-out both}\n.sheet{animation:sheetUp .34s cubic-bezier(.2,.9,.3,1) both}.scrim{animation:fadeIn .25s ease both}.fsheet{animation:menuIn .22s ease-out both}\n.bar{transition:width .55s cubic-bezier(.2,.8,.2,1)}.tc-bar>span,.grow{transform-origin:left center;animation:grow .7s cubic-bezier(.2,.8,.2,1) both;animation-delay:calc(min(var(--i,0),8) * 45ms + .15s)}\n.mp{transition:fill .45s ease,opacity .12s ease}\n.sel-line{stroke-dasharray:1;stroke-dashoffset:0}.drawA{animation:drawA .7s cubic-bezier(.3,.7,.2,1) both}.drawB{animation:drawB .7s cubic-bezier(.3,.7,.2,1) both}\n.swapA .cal-chip{animation:chipA .35s ease both}.swapB .cal-chip{animation:chipB .35s ease both}.cal-cell{transition:background-color .15s ease,box-shadow .2s ease}.today{animation:ring 1.4s .6s ease-out 2}\nmark.hl{background:linear-gradient(#FCE7A8,#FCE7A8) no-repeat 0 0/0% 100%;animation:mark .6s .3s cubic-bezier(.2,.8,.2,1) forwards}\n.knob{transition:transform .22s cubic-bezier(.3,1.5,.5,1)}.track{transition:background-color .2s ease}\n.lp{position:relative;overflow:hidden}.lp::after{content:\"\";position:absolute;left:0;right:0;bottom:0;height:3px;background:#F5B83D;transform:scaleX(0);transform-origin:left}.lp:active::after{transform:scaleX(1);transition:transform .45s linear}\n.obar{transition:background-color .35s ease}\n@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:.01ms!important;animation-delay:0s!important;animation-iteration-count:1!important;transition-duration:.01ms!important}}\n.frail{flex-wrap:nowrap;overflow-x:auto;padding:0 16px;scrollbar-width:none}.frail::-webkit-scrollbar{display:none}.frail>*{flex:none}\n.lp{-webkit-touch-callout:none;-webkit-user-select:none;user-select:none;transition:transform .15s ease}.lp:active{transform:scale(.98)}\n";

class MobileOnboardPage extends DCLogic {
  constructor(props) {
    super(props);
    const st = Number(props.step || 1);
    this.state = { step: st, query: st > 1 ? 'Decatur, GA' : '', located: true, picked: { decatur: true, dekalb: true, ga: true, us: true }, topics: st > 2 ? { Housing: true, Transportation: true } : {}, alerts: 'passed' };
  }
  seed() {
    return { follows: [
      { id: 'p-dekalb', kind: 'place', pk: 'dekalb', name: 'DeKalb County', level: 'County', scope: 'applies', alerts: 'passed', topics: [] },
      { id: 'p-decatur', kind: 'place', pk: 'decatur', name: 'Decatur', level: 'City', scope: 'only', alerts: 'effect', topics: [] },
      { id: 't-housing-ga', kind: 'topic', topic: 'Housing', area: 'ga', areaName: 'Georgia', alerts: 'feed' },
      { id: 't-labor-us', kind: 'topic', topic: 'Labor', area: 'us', areaName: 'anywhere', alerts: 'feed' },
      { id: 'l-ck-debt', kind: 'law', key: 'ck-debt', name: 'Medical debt relief program', level: 'County', alerts: 'changes' }
    ], muted: [], hidden: [] };
  }
  loadStore() {
    try { const s = JSON.parse(window.localStorage.getItem('enacted.app.v1') || 'null'); if (s && Array.isArray(s.follows)) return { follows: s.follows, muted: s.muted || [], hidden: s.hidden || [] }; } catch (e) {}
    return this.seed();
  }
  saveStore(d) { try { window.localStorage.setItem('enacted.app.v1', JSON.stringify(d)); } catch (e) {} }
  matches(f, l) {
    const ANC = (typeof window !== 'undefined' && window.__enacted && window.__enacted.anc) || { us: [], ga: ['us'], tx: ['us'], il: ['us'], mi: ['us'], dekalb: ['ga', 'us'], fulton: ['ga', 'us'], chatham: ['ga', 'us'], decatur: ['dekalb', 'ga', 'us'], tucker: ['dekalb', 'ga', 'us'], atlanta: ['fulton', 'ga', 'us'], savannah: ['chatham', 'ga', 'us'], cook: ['il', 'us'], travis: ['tx', 'us'], austin: ['travis', 'tx', 'us'] };
    const up = ANC[l.pk] || [];
    if (f.kind === 'law') return l.key === f.key;
    if (f.kind === 'topic') return l.topic === f.topic && (f.area === 'us' || l.pk === f.area || up.includes(f.area));
    if (f.kind === 'place') {
      if (f.topics && f.topics.length && !f.topics.includes(l.topic)) return false;
      if (f.scope === 'only') return l.pk === f.pk;
      if (f.scope === 'inside') return l.pk === f.pk || up.includes(f.pk);
      return l.pk === f.pk || (ANC[f.pk] || []).includes(l.pk);
    }
    return false;
  }
  label(f) { return f.kind === 'topic' ? f.topic + (f.area === 'us' ? ' anywhere' : ' in ' + f.areaName) : f.name; }
  change(text, fn) {
    const prev = JSON.parse(JSON.stringify(this.state.data));
    const next = JSON.parse(JSON.stringify(prev));
    fn(next);
    this.saveStore(next);
    clearTimeout(this._tt);
    this._tt = setTimeout(() => this.setState({ toast: null }), 6000);
    this.setState({ data: next, toast: { text, prev }, menu: null, sheet: null });
  }
  undoChange() { const t = this.state.toast; if (!t) return; this.saveStore(t.prev); clearTimeout(this._tt); this.setState({ data: t.prev, toast: null }); }
  componentDidMount() { this._onStorage = (e) => { if (e.key === 'enacted.app.v1') this.setState({ data: this.loadStore() }); }; try { window.addEventListener('storage', this._onStorage); } catch (e) {} }
  componentWillUnmount() { try { window.removeEventListener('storage', this._onStorage); } catch (e) {} clearTimeout(this._tt); clearTimeout(this._t); }
  renderVals() {
    const LV = { Nation: { solid: '#5B5BD6', ink: '#FFFFFF', icon: 'nation' }, State: { solid: '#0B7F72', ink: '#FFFFFF', icon: 'state' }, County: { solid: '#F5B83D', ink: '#16181D', icon: 'county' }, City: { solid: '#C93A6E', ink: '#FFFFFF', icon: 'city' } };
    const PL = [
      { pk: 'decatur', name: 'Decatur', level: 'City', count: 14 },
      { pk: 'dekalb', name: 'DeKalb County', level: 'County', count: 31 },
      { pk: 'ga', name: 'Georgia', level: 'State', count: 212 },
      { pk: 'us', name: 'Congress', level: 'Nation', count: 168 }
    ];
    const TI = { Housing: 'housing', Taxes: 'taxes', Transportation: 'transportation', Environment: 'environment', Labor: 'labor', Health: 'health', Education: 'education', Safety: 'safety', Business: 'business', Veterans: 'veterans' };
    const AL = [['feed', 'Just my feed', 'No notifications'], ['passed', 'When something passes', 'One alert per new law'], ['effect', 'When it takes effect', 'A heads-up on the start date']];
    const s = this.state;
    const pickedN = PL.filter((p) => s.picked[p.pk]).length;
    const topicN = Object.keys(s.topics).length;
    const places = PL.map((p) => { const on = !!s.picked[p.pk]; const c = LV[p.level]; return { ...p, ...c, checked: on ? 'true' : 'false', border: on ? '1px solid #16181D' : '1px solid #E7E6E1', boxBorder: on ? '#16181D' : '#C9C7BF', boxBg: on ? '#16181D' : '#FFFFFF', tick: on ? '1' : '0', pick: () => this.setState({ picked: { ...this.state.picked, [p.pk]: !on } }) }; });
    const topics = Object.keys(TI).map((name) => { const on = !!s.topics[name]; return { name, icon: TI[name], pressed: on ? 'true' : 'false', border: on ? '#16181D' : '#E7E6E1', bg: on ? '#16181D' : '#FFFFFF', fg: on ? '#FFFFFF' : '#16181D', pick: () => { const x = { ...this.state.topics }; if (x[name]) delete x[name]; else x[name] = true; this.setState({ topics: x }); } }; });
    const alertOpts = AL.map(([k, title, desc]) => { const on = s.alerts === k; return { title, desc, checked: on ? 'true' : 'false', border: on ? '2px solid #16181D' : '1px solid #E7E6E1', dot: on ? '5px solid #16181D' : '2px solid #C9C7BF', pick: () => this.setState({ alerts: k }) }; });
    const blocked = s.step === 1 && pickedN === 0;
    const finish = () => {
      const tl = Object.keys(this.state.topics);
      const follows = PL.filter((p) => this.state.picked[p.pk]).map((p) => ({ id: 'p-' + p.pk, kind: 'place', pk: p.pk, name: p.name, level: p.level, scope: 'only', alerts: this.state.alerts, topics: tl }));
      this.saveStore({ follows, muted: [], hidden: [] });
    };
    return {
      step: s.step,
      bars: [1, 2, 3].map((i) => ({ bg: i <= s.step ? '#16181D' : '#E2E0D9' })),
      backVis: s.step > 1 ? 'visible' : 'hidden',
      back: () => this.setState({ step: Math.max(1, this.state.step - 1) }),
      s1: s.step === 1, s2: s.step === 2, s3: s.step === 3,
      query: s.query,
      setQuery: (e) => this.setState({ query: e && e.target ? e.target.value : '' }),
      locate: () => this.setState({ located: true, query: 'Decatur, GA' }),
      located: s.located,
      home: 'Decatur, GA',
      places,
      pickedCount: pickedN,
      topics,
      topicNote: topicN ? topicN + (topicN === 1 ? ' topic' : ' topics') + ' from your places. Change it any time.' : 'Nothing picked: you’ll see every topic.',
      alertOpts,
      storedLine: pickedN + (pickedN === 1 ? ' place, ' : ' places, ') + (topicN ? topicN + (topicN === 1 ? ' topic, ' : ' topics, ') : 'all topics, ') + 'your alert choice',
      downloadLine: 'Public law updates for Georgia and Congress, about 2 MB a month',
      notLast: s.step < 3, isLast: s.step === 3,
      nextLabel: blocked ? 'Pick at least one place' : 'Continue',
      nextBg: blocked ? '#9A9CA5' : '#16181D',
      nextDisabled: blocked ? 'true' : 'false',
      next: () => { if (!blocked) this.setState({ step: this.state.step + 1 }); },
      finish
    };
  }
  render() {
    const v = this.renderVals();
    return (<>
<style>{CSS}</style>
{' '}
<div style={{width: "390px", height: "844px", boxSizing: "border-box", position: "relative", overflow: "hidden", display: "flex", flexDirection: "column", background: "#FAFAF7", color: "#16181D", fontFamily: "Inter, system-ui, sans-serif", fontSize: "14px"}}><header style={{flex: "none", display: "flex", alignItems: "center", gap: "8px", height: "52px", padding: "0 16px 0 6px"}}><button onClick={v.back} aria-label="Back" style={{width: "44px", height: "44px", border: "0", background: "none", display: "grid", placeItems: "center", visibility: v.backVis}}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#16181D" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg></button>
{' '}
<div role="progressbar" aria-label="Setup progress" aria-valuemin="1" aria-valuemax="3" aria-valuenow={v.step} style={{flex: "1", display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "6px"}}>{(v.bars || []).map((b, i1) => (<React.Fragment key={i1}>
<span className="obar" style={{height: "4px", borderRadius: "2px", background: b?.bg}} />
</React.Fragment>))}</div>
{' '}
<a href="/" style={{padding: "10px 0 10px 10px", fontSize: "13px", fontWeight: "600", color: "#6B7080"}}>Skip</a></header>
{' '}
<div style={{flex: "1", minHeight: "0", overflowY: "auto", padding: "8px 16px 96px"}}>{(v.s1) ? (<>
<h1 style={{margin: "0", fontFamily: "'Instrument Serif', serif", fontWeight: "400", fontSize: "34px", lineHeight: "1.05"}}>Where do laws reach you?</h1>
{' '}
<p style={{margin: "8px 0 16px", fontSize: "13.5px", lineHeight: "1.5", color: "#3D404A"}}>Pick a place and we’ll suggest every government that makes laws for it. No account needed.</p>
{' '}
<div style={{display: "flex", alignItems: "center", gap: "8px", height: "46px", padding: "0 14px", border: "1px solid #E7E6E1", borderRadius: "12px", background: "#FFFFFF", position: "relative"}}><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#6B7080" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7" />
<path d="M20 20l-3.5-3.5" /></svg>
{' '}
<label htmlFor="oq" style={{position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)"}}>City, county, state or ZIP</label>
{' '}
<input id="oq" value={v.query} onChange={v.setQuery} placeholder="City, county, state or ZIP" style={{flex: "1", minWidth: "0", border: "0", outline: "none", background: "transparent", fontSize: "14px", color: "#16181D"}} /></div>
{' '}
<button onClick={v.locate} style={{width: "100%", marginTop: "8px", minHeight: "48px", padding: "8px 14px", border: "0", borderRadius: "12px", background: "#EEEEFB", display: "flex", alignItems: "center", gap: "10px", textAlign: "left", color: "#3E3EA8"}}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#3E3EA8" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="3" />
<path d="M12 2v3M12 19v3M2 12h3M19 12h3" />
<circle cx="12" cy="12" r="7" /></svg>
{' '}
<span style={{flex: "1"}}><span style={{display: "block", fontSize: "13.5px", fontWeight: "600"}}>Use my location</span>
<span style={{display: "block", fontSize: "11.5px", color: "#5B5BD6"}}>Matched on this phone. Your location is never sent.</span></span></button>
{' '}
{(v.located) ? (<>
<div style={{display: "flex", justifyContent: "space-between", alignItems: "baseline", margin: "20px 0 8px"}}><h2 style={{margin: "0", fontSize: "11px", fontWeight: "600", letterSpacing: "0.08em", textTransform: "uppercase", color: "#6B7080"}}>Makes laws for {v.home}</h2>
{' '}
<span style={{fontSize: "11.5px", color: "#6B7080"}}>{v.pickedCount} of 4</span></div>
{' '}
<div style={{display: "flex", flexDirection: "column", gap: "6px"}}>{(v.places || []).map((p, i2) => (<React.Fragment key={i2}>
<button role="checkbox" aria-checked={p?.checked} onClick={p?.pick} style={{display: "flex", alignItems: "center", gap: "12px", minHeight: "58px", padding: "8px 12px", borderRadius: "14px", border: p?.border, background: "#FFFFFF", textAlign: "left", color: "#16181D"}}><span style={{width: "36px", height: "36px", flex: "none", borderRadius: "10px", background: p?.solid, color: p?.ink, display: "grid", placeItems: "center"}}><span className={`ic i-${p?.icon ?? ""}`} style={{width: "19px", height: "19px"}} /></span>
{' '}
<span style={{flex: "1", minWidth: "0"}}><span style={{display: "block", fontSize: "14px", fontWeight: "600"}}>{p?.name}</span>
<span style={{display: "block", fontSize: "11.5px", color: "#6B7080"}}>{p?.level} · {p?.count} laws this year</span></span>
{' '}
<span style={{width: "22px", height: "22px", flex: "none", boxSizing: "border-box", borderRadius: "7px", border: `2px solid ${p?.boxBorder ?? ""}`, background: p?.boxBg, display: "grid", placeItems: "center"}}><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{opacity: p?.tick}}><path d="M5 12l5 5 9-10" /></svg></span></button>
</React.Fragment>))}</div>
</>) : null}
</>) : null}
{' '}
{(v.s2) ? (<>
<h1 style={{margin: "0", fontFamily: "'Instrument Serif', serif", fontWeight: "400", fontSize: "34px", lineHeight: "1.05"}}>What do you care about?</h1>
{' '}
<p style={{margin: "8px 0 16px", fontSize: "13.5px", lineHeight: "1.5", color: "#3D404A"}}>Narrow your places to a few topics, or leave this empty to see everything they pass.</p>
{' '}
<div style={{display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "8px"}}>{(v.topics || []).map((t, i3) => (<React.Fragment key={i3}>
<button aria-pressed={t?.pressed} onClick={t?.pick} style={{display: "flex", alignItems: "center", gap: "10px", height: "52px", padding: "0 12px", borderRadius: "14px", border: `1px solid ${t?.border ?? ""}`, background: t?.bg, color: t?.fg, fontSize: "13.5px", fontWeight: "600", textAlign: "left"}}><span className={`ic i-${t?.icon ?? ""}`} style={{width: "18px", height: "18px"}} />
{t?.name}</button>
</React.Fragment>))}</div>
{' '}
<p style={{margin: "14px 0 0", fontSize: "12.5px", color: "#6B7080"}}>{v.topicNote}</p>
</>) : null}
{' '}
{(v.s3) ? (<>
<h1 style={{margin: "0", fontFamily: "'Instrument Serif', serif", fontWeight: "400", fontSize: "34px", lineHeight: "1.05"}}>Alerts, and where this lives</h1>
{' '}
<p style={{margin: "8px 0 16px", fontSize: "13.5px", lineHeight: "1.5", color: "#3D404A"}}>Alerts are worked out on this phone after each download, so no server knows what you follow.</p>
{' '}
<div role="radiogroup" aria-label="Alerts" style={{display: "flex", flexDirection: "column", gap: "6px"}}>{(v.alertOpts || []).map((a, i4) => (<React.Fragment key={i4}>
<button role="radio" aria-checked={a?.checked} onClick={a?.pick} style={{display: "flex", alignItems: "center", gap: "10px", minHeight: "52px", padding: "8px 12px", borderRadius: "14px", border: a?.border, background: "#FFFFFF", textAlign: "left", color: "#16181D"}}><span style={{width: "16px", height: "16px", flex: "none", boxSizing: "border-box", borderRadius: "50%", border: a?.dot}} />
<span><span style={{display: "block", fontSize: "13.5px", fontWeight: "600"}}>{a?.title}</span>
<span style={{display: "block", fontSize: "11.5px", color: "#6B7080"}}>{a?.desc}</span></span></button>
</React.Fragment>))}</div>
{' '}
<div style={{marginTop: "16px", padding: "14px", borderRadius: "16px", background: "#16181D", color: "#FFFFFF"}}><div style={{display: "flex", alignItems: "center", gap: "8px", fontSize: "13px", fontWeight: "600"}}><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#F5B83D" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2" />
<path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>
Saved only on this phone</div>
{' '}
<div style={{display: "grid", gridTemplateColumns: "auto 1fr", gap: "6px 12px", marginTop: "10px", fontSize: "12.5px", color: "#C9CAD1"}}><span style={{color: "#FFFFFF", fontWeight: "600"}}>Stored</span>
<span>{v.storedLine}</span>
{' '}
<span style={{color: "#FFFFFF", fontWeight: "600"}}>Downloads</span>
<span>{v.downloadLine}</span>
{' '}
<span style={{color: "#FFFFFF", fontWeight: "600"}}>Sent</span>
<span>Nothing. No account, no tracking.</span></div></div>
</>) : null}</div>
{' '}
<div style={{position: "absolute", left: "0", right: "0", bottom: "0", padding: "12px 16px 20px", background: "linear-gradient(rgba(250, 250, 247, 0), #FAFAF7 30%)"}}>{(v.notLast) ? (<>
<button onClick={v.next} aria-disabled={v.nextDisabled} style={{width: "100%", height: "52px", border: "0", borderRadius: "999px", background: v.nextBg, color: "#FFFFFF", fontSize: "15px", fontWeight: "600"}}>{v.nextLabel}</button>
</>) : null}
{' '}
{(v.isLast) ? (<>
<a href="/" onClick={v.finish} style={{display: "grid", placeItems: "center", height: "52px", borderRadius: "999px", background: "#F5B83D", color: "#16181D", fontSize: "15px", fontWeight: "600"}}>Build my feed</a>
</>) : null}</div></div>
</>);
  }
}

export default MobileOnboardPage;
