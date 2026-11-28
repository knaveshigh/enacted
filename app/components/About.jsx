'use client';
/* Generated from the mockup's About.dc.html by convert.mjs. Edit the mockup template, then regenerate. */
/* eslint-disable */
import React from 'react';
import { DCLogic } from '../lib/dc';

const CSS = "\nbody{margin:0;background:#FAFAF7}\na{color:#16181D;text-decoration:none}a:hover{color:#3E3EA8}\nbutton,input,select{font-family:inherit}button{cursor:pointer}\n.ic{display:inline-block;flex:none;width:18px;height:18px;background:currentColor;border-radius:50%;opacity:.35;-webkit-mask:center/contain no-repeat;mask:center/contain no-repeat}\n.ph{background:#E9E7E0 center/cover no-repeat}\n.i-nation{-webkit-mask-image:url(/assets/icons/nation.png);mask-image:url(/assets/icons/nation.png);opacity:1;border-radius:0}\n.i-state{-webkit-mask-image:url(/assets/icons/state.png);mask-image:url(/assets/icons/state.png);opacity:1;border-radius:0}\n.i-county{-webkit-mask-image:url(/assets/icons/county.png);mask-image:url(/assets/icons/county.png);opacity:1;border-radius:0}\n.i-city{-webkit-mask-image:url(/assets/icons/city.png);mask-image:url(/assets/icons/city.png);opacity:1;border-radius:0}\n.i-housing{-webkit-mask-image:url(/assets/icons/housing.png);mask-image:url(/assets/icons/housing.png);opacity:1;border-radius:0}\n.i-taxes{-webkit-mask-image:url(/assets/icons/taxes.png);mask-image:url(/assets/icons/taxes.png);opacity:1;border-radius:0}\n.i-transportation{-webkit-mask-image:url(/assets/icons/transportation.png);mask-image:url(/assets/icons/transportation.png);opacity:1;border-radius:0}\n.i-environment{-webkit-mask-image:url(/assets/icons/environment.png);mask-image:url(/assets/icons/environment.png);opacity:1;border-radius:0}\n.i-labor{-webkit-mask-image:url(/assets/icons/labor.png);mask-image:url(/assets/icons/labor.png);opacity:1;border-radius:0}\n.i-health{-webkit-mask-image:url(/assets/icons/health.png);mask-image:url(/assets/icons/health.png);opacity:1;border-radius:0}\n.i-infrastructure{-webkit-mask-image:url(/assets/icons/infrastructure.png);mask-image:url(/assets/icons/infrastructure.png);opacity:1;border-radius:0}\n.i-veterans{-webkit-mask-image:url(/assets/icons/veterans.png);mask-image:url(/assets/icons/veterans.png);opacity:1;border-radius:0}\n.i-business{-webkit-mask-image:url(/assets/icons/business.png);mask-image:url(/assets/icons/business.png);opacity:1;border-radius:0}\n.i-safety{-webkit-mask-image:url(/assets/icons/safety.png);mask-image:url(/assets/icons/safety.png);opacity:1;border-radius:0}\n.i-education{-webkit-mask-image:url(/assets/icons/education.png);mask-image:url(/assets/icons/education.png);opacity:1;border-radius:0}\n.i-renters{-webkit-mask-image:url(/assets/icons/renters.png);mask-image:url(/assets/icons/renters.png);opacity:1;border-radius:0}\n.i-builders{-webkit-mask-image:url(/assets/icons/builders.png);mask-image:url(/assets/icons/builders.png);opacity:1;border-radius:0}\n.ph-georgia{background-image:url(/assets/photos/georgia.jpg)}\n.ph-rural{background-image:url(/assets/photos/rural.jpg)}\n.ph-cottage{background-image:url(/assets/photos/cottage.jpg)}\n.ph-street{background-image:url(/assets/photos/street.jpg)}\n.ph-meeting{background-image:url(/assets/photos/meeting.jpg)}\n.i-law{-webkit-mask-image:url(/assets/icons/law.png);mask-image:url(/assets/icons/law.png);opacity:1;border-radius:0}\n.i-hide{-webkit-mask-image:url(/assets/icons/hide.png);mask-image:url(/assets/icons/hide.png);opacity:1;border-radius:0}\n.chev{transition:transform .2s ease}.tile{transition:transform .15s ease}.tile:hover{transform:translateY(-2px)}\n.frail{display:flex;flex-wrap:wrap;gap:8px}.mi:hover{background:#F3F1EA}\n/* Motion: small, purposeful, and off when the reader asks for reduced motion. */\n@keyframes rise{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}\n@keyframes pageIn{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}\n@keyframes dotIn{0%{opacity:0;transform:translateY(-7px) scale(.4)}70%{transform:translateY(1px) scale(1.15)}100%{opacity:1;transform:none}}\n@keyframes dotHop{0%,100%{transform:none}40%{transform:translateY(-5px)}}\n@keyframes popA{0%{transform:scale(1)}40%{transform:scale(1.35)}100%{transform:scale(1)}}\n@keyframes popB{0%{transform:scale(1)}40%{transform:scale(1.35)}100%{transform:scale(1)}}\n@keyframes toastIn{from{opacity:0;translate:0 18px}to{opacity:1;translate:0 0}}\n@keyframes accIn{from{opacity:0;transform:translateY(-5px)}to{opacity:1;transform:none}}\n@keyframes menuIn{from{opacity:0;transform:translateY(-4px) scale(.97)}to{opacity:1;transform:none}}\n@keyframes sheetUp{from{transform:translateY(100%)}to{transform:none}}\n@keyframes fadeIn{from{opacity:0}to{opacity:1}}\n@keyframes grow{from{transform:scaleX(0)}to{transform:none}}\n@keyframes mark{to{background-size:100% 100%}}\n@keyframes develop{from{filter:saturate(.15) brightness(1.08);transform:scale(1.035)}to{filter:none;transform:none}}\n@keyframes drawA{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}\n@keyframes drawB{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}\n@keyframes chipA{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:none}}\n@keyframes chipB{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:none}}\n@keyframes ring{0%{box-shadow:0 0 0 0 rgba(22,24,29,.35)}100%{box-shadow:0 0 0 9px rgba(22,24,29,0)}}\nmain{animation:pageIn .45s cubic-bezier(.2,.7,.2,1) backwards}\n.dots>span{animation:dotIn .5s cubic-bezier(.3,1.4,.5,1) both}.dots>span:nth-child(2){animation-delay:.07s}.dots>span:nth-child(3){animation-delay:.14s}.dots>span:nth-child(4){animation-delay:.21s}\na:hover>.dots>span,a:focus-visible>.dots>span{animation:dotHop .5s ease both}a:hover>.dots>span:nth-child(2){animation-delay:.06s}a:hover>.dots>span:nth-child(3){animation-delay:.12s}a:hover>.dots>span:nth-child(4){animation-delay:.18s}\n.fc{display:inline-block;animation:popA .45s cubic-bezier(.3,1.6,.5,1)}.fc1,.fc3,.fc5,.fc7,.fc9,.fc11,.fc13,.fc15,.fc17,.fc19,.fc21,.fc23,.fc25,.fc27,.fc29,.fc31,.fc33,.fc35,.fc37,.fc39,.fc41,.fc43,.fc45,.fc47,.fc49,.fc51,.fc53,.fc55,.fc57,.fc59,.fc61,.fc63,.fc65,.fc67,.fc69,.fc71,.fc73,.fc75,.fc77,.fc79{animation-name:popB}\nbutton{transition:background-color .18s ease,color .18s ease,border-color .18s ease,box-shadow .18s ease,transform .12s ease,opacity .18s ease}button:active{transform:scale(.97)}\n.lcard,.card,.tcard,.tile{animation:rise .5s cubic-bezier(.2,.7,.2,1) backwards;animation-delay:calc(min(var(--i,0),8) * 45ms)}\n.lcard,.card{transition:transform .2s ease,box-shadow .2s ease,border-color .2s ease}.lcard:hover,.card:hover{transform:translateY(-2px);box-shadow:0 12px 28px -16px rgba(22,24,29,.35);border-color:#D8D6CE!important}\n.lc-ph,.card .ph{transition:transform .6s cubic-bezier(.2,.7,.2,1)}.lcard:hover .lc-ph,.card:hover .ph{transform:scale(1.04)}\n.feat-ph{transition:transform 1.2s cubic-bezier(.2,.7,.2,1)}.feat:hover .feat-ph{transform:scale(1.04)}\n.hero-ph{animation:develop 1.2s cubic-bezier(.2,.7,.2,1) both}\n.toast{animation:toastIn .35s cubic-bezier(.2,.9,.3,1.25) both}\n[aria-expanded=\"true\"]+*{animation:accIn .28s cubic-bezier(.2,.7,.2,1) both}\n.chev{transition:transform .28s cubic-bezier(.3,1.5,.5,1)}\n[role=\"menu\"]{transform-origin:top right;animation:menuIn .18s ease-out both}\n.sheet{animation:sheetUp .34s cubic-bezier(.2,.9,.3,1) both}.scrim{animation:fadeIn .25s ease both}.fsheet{animation:menuIn .22s ease-out both}\n.bar{transition:width .55s cubic-bezier(.2,.8,.2,1)}.tc-bar>span,.grow{transform-origin:left center;animation:grow .7s cubic-bezier(.2,.8,.2,1) both;animation-delay:calc(min(var(--i,0),8) * 45ms + .15s)}\n.mp{transition:fill .45s ease,opacity .12s ease}\n.sel-line{stroke-dasharray:1;stroke-dashoffset:0}.drawA{animation:drawA .7s cubic-bezier(.3,.7,.2,1) both}.drawB{animation:drawB .7s cubic-bezier(.3,.7,.2,1) both}\n.swapA .cal-chip{animation:chipA .35s ease both}.swapB .cal-chip{animation:chipB .35s ease both}.cal-cell{transition:background-color .15s ease,box-shadow .2s ease}.today{animation:ring 1.4s .6s ease-out 2}\nmark.hl{background:linear-gradient(#FCE7A8,#FCE7A8) no-repeat 0 0/0% 100%;animation:mark .6s .3s cubic-bezier(.2,.8,.2,1) forwards}\n.knob{transition:transform .22s cubic-bezier(.3,1.5,.5,1)}.track{transition:background-color .2s ease}\n.lp{position:relative;overflow:hidden}.lp::after{content:\"\";position:absolute;left:0;right:0;bottom:0;height:3px;background:#F5B83D;transform:scaleX(0);transform-origin:left}.lp:active::after{transform:scaleX(1);transition:transform .45s linear}\n.obar{transition:background-color .35s ease}\n@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:.01ms!important;animation-delay:0s!important;animation-iteration-count:1!important;transition-duration:.01ms!important}}\n@media (max-width:640px){\n.hdr-in{padding:10px 16px!important;gap:8px!important}.hdr-logo{margin-right:auto}.hdr-word{font-size:27px!important}.hdr-search{display:none!important}.hdr-sample{order:1;font-size:11px!important;padding:3px 8px!important}.hdr-sbtn{order:2;display:grid!important}.hdr-sign{order:3;padding:12px 14px!important;font-size:13px!important;gap:6px!important}.fol-t{display:none}\n.fsheet{animation-name:sheetUp!important}.hdr-nav{order:9;flex-basis:100%;display:grid!important;grid-template-columns:repeat(5,minmax(0,1fr));gap:2px!important;font-size:13px!important}.hdr-nav a{padding:12px 0!important;text-align:center}.nav-x{display:none}.nav-more{display:block!important}\n.pg{padding-left:16px!important;padding-right:16px!important}.pt{padding-top:20px!important}.cols{gap:24px!important;margin-top:24px!important}.rail-l,.rail-r{max-width:none!important;flex-basis:100%!important}.h2{font-size:30px!important}\n.seg{width:100%;box-sizing:border-box}.seg button{flex:1;padding:0 6px!important}.hero-ph{min-height:210px!important;flex-basis:100%!important}\n.frail{flex-wrap:nowrap;overflow-x:auto;margin:0 -16px;padding:0 16px 4px;scrollbar-width:none}.frail::-webkit-scrollbar{display:none}.frail>*{flex:none}.toast{left:16px!important;right:16px!important;transform:none!important;bottom:16px!important}\n.lcard{padding:14px!important;gap:12px!important;border-radius:16px!important}.lc-t{font-size:21px!important}.lc-s{font-size:13.5px!important;display:-webkit-box!important;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}.lc-ph{width:72px!important;height:72px!important;align-self:flex-start!important;border-radius:12px!important}.lc-id,.lc-cov{display:none}.foot{padding-top:28px!important;padding-bottom:32px!important;gap:24px!important}\n.h1{font-size:44px!important}.lead{font-size:17px!important}.cols{gap:20px!important}.anav{flex-direction:row!important;overflow-x:auto;max-width:none!important;flex-basis:100%!important;gap:6px!important;margin:0 -16px!important;padding:0 16px 4px!important;scrollbar-width:none}.anav::-webkit-scrollbar{display:none}.anav>span{display:none}.anav a{flex:none;white-space:nowrap;border:1px solid #E7E6E1;border-radius:999px!important;padding:8px 12px!important;background:#FFFFFF;font-size:13.5px}.lvgrid,.pgrid,.steps{grid-template-columns:1fr!important}.srow>span:first-child{flex-basis:100%!important}\n}\n.anav a{display:block;padding:9px 12px;border-radius:10px}.anav a:hover{background:#EFEEE9;color:#16181D}\n";

class AboutPage extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { data: this.loadStore(), out: true, life: false, fmt: 'json', note: null };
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
  decoLaw(l, q) {
    const LV = {
      Nation: { hue: '#5B5BD6', tint: '#EEEEFB', deep: '#3E3EA8', solid: '#5B5BD6', ink: '#FFFFFF', licon: 'nation' },
      State: { hue: '#0E9384', tint: '#E3F4F2', deep: '#0A6B60', solid: '#0B7F72', ink: '#FFFFFF', licon: 'state' },
      County: { hue: '#E0A21B', tint: '#FCF1D6', deep: '#7A5306', solid: '#F5B83D', ink: '#16181D', licon: 'county' },
      City: { hue: '#D6457A', tint: '#FBE8EF', deep: '#A02A58', solid: '#C93A6E', ink: '#FFFFFF', licon: 'city' }
    };
    const TI = { Housing: 'housing', Taxes: 'taxes', Transportation: 'transportation', Environment: 'environment', Labor: 'labor', Health: 'health', Infrastructure: 'infrastructure', Veterans: 'veterans', Business: 'business', Education: 'education', Safety: 'safety' };
    const soon = !!(l.eff && l.eff > '2026-11-28');
    let pre = l.title, hit = '', post = '';
    if (q) { const i = l.title.toLowerCase().indexOf(q.toLowerCase()); if (i >= 0) { pre = l.title.slice(0, i); hit = l.title.slice(i, i + q.length); post = l.title.slice(i + q.length); } }
    return { ...l, ...LV[l.level], icon: TI[l.topic], hasPhoto: !!l.photo, pre, hit, post, soon,
      passedLabel: (l.level === 'Nation' || l.level === 'State' ? 'Signed ' : 'Adopted ') + this.fmtDate(l.passed),
      status: soon ? 'From ' + this.fmtDate(l.eff) : 'In effect', statusBg: soon ? '#FFFFFF' : '#DCF5D0', statusFg: soon ? '#16181D' : '#2E6B12', statusBorder: soon ? '#16181D' : '#DCF5D0',
      covLabel: l.cov + (l.cov === 1 ? ' story' : ' stories') };
  }
  note(text) { clearTimeout(this._nt); this._nt = setTimeout(() => this.setState({ note: null }), 3500); this.setState({ note: text }); }
  fmtDate(d) { const M = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']; return M[Number(d.slice(5, 7)) - 1] + ' ' + Number(d.slice(8, 10)); }
  renderVals() {
    const SOURCES = [
      ['Congress.gov API', 'Federal bills, their status and the laws they become', '#5B5BD6'],
      ['GovInfo', 'Official text of public laws, linked from each federal law page', '#5B5BD6'],
      ['Open States', 'State bills, votes and signatures in all 50 states, DC and Puerto Rico', '#0E9384'],
      ['Legistar Web API', 'Agendas, votes and adopted ordinances for councils that publish there', '#E0A21B'],
      ['Council records and code publishers', 'Minutes and codified ordinances for places not on Legistar', '#D6457A'],
      ['Census boundary files', 'Matching places to each other, and your location to places on your device', '#6B7080']
    ];
    const FM = {
      json: ['JSON · laws that passed in DeKalb County on housing', 'GET /v1/laws\n  ?place=ocd-division/country:us/state:ga/county:dekalb\n  &topic=housing\n  &status=passed\n  &since=2026-01-01'],
      rss: ['RSS · new laws for one place', '/rss/us/ga/county/dekalb.xml'],
      ics: ['Calendar · effective dates for one place', '/cal/us/ga/county/dekalb.ics']
    };
    const s = this.state;
    const flip = (k) => () => this.setState({ [k]: !this.state[k] });
    return {
      followCount: s.data.follows.length,
      outOpen: s.out, outExp: s.out ? 'true' : 'false', outRot: s.out ? '180deg' : '0deg', tgOut: flip('out'),
      lifeOpen: s.life, lifeExp: s.life ? 'true' : 'false', lifeRot: s.life ? '180deg' : '0deg', tgLife: flip('life'),
      sources: SOURCES.map(([name, use, hue]) => ({ name, use, hue })),
      fmts: [['json', 'JSON'], ['rss', 'RSS'], ['ics', 'Calendar']].map(([k, name]) => { const v = s.fmt === k; return { name, pressed: v ? 'true' : 'false', border: v ? '#E7E6E1' : 'transparent', bg: v ? '#FFFFFF' : 'transparent', fg: v ? '#16181D' : '#6B7080', pick: () => this.setState({ fmt: k }) }; }),
      fmtNote: FM[s.fmt][0],
      code: FM[s.fmt][1],
      copy: () => this.note('Copied to clipboard'),
      hasNote: !!s.note,
      noteText: s.note || ''
    };
  }
  render() {
    const v = this.renderVals();
    return (<>
<style>{CSS}</style>
{' '}
<div style={{minHeight: "100vh", background: "#FAFAF7", color: "#16181D", fontFamily: "Inter, system-ui, sans-serif", fontSize: "15px"}}><header style={{background: "#FFFFFF", borderBottom: "1px solid #E7E6E1"}}><div className="hdr-in" style={{maxWidth: "1280px", margin: "0 auto", padding: "14px 32px", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "16px 20px", boxSizing: "border-box"}}><a className="hdr-logo" href="/" aria-label="Enacted home" style={{display: "flex", alignItems: "center", gap: "8px"}}><span className="hdr-word" style={{fontFamily: "'Instrument Serif', serif", fontSize: "32px", lineHeight: "1"}}>Enacted</span>
{' '}
<span className="dots" aria-hidden="true" style={{display: "flex", gap: "3px"}}><span style={{width: "7px", height: "7px", borderRadius: "50%", background: "#5B5BD6"}} />
<span style={{width: "7px", height: "7px", borderRadius: "50%", background: "#0E9384"}} />
<span style={{width: "7px", height: "7px", borderRadius: "50%", background: "#E0A21B"}} />
<span style={{width: "7px", height: "7px", borderRadius: "50%", background: "#D6457A"}} /></span></a>
{' '}
<nav className="hdr-nav" aria-label="Main" style={{display: "flex", flexWrap: "wrap", gap: "4px", fontSize: "14px", fontWeight: "500"}}><a href="/" style={{padding: "8px 14px", borderRadius: "999px"}}>Your feed</a>
{' '}
<a href="/place" style={{padding: "8px 14px", borderRadius: "999px"}}>Explore</a>
{' '}
<a href="/topics" style={{padding: "8px 14px", borderRadius: "999px"}}>Topics</a>
{' '}
<a href="/calendar" style={{padding: "8px 14px", borderRadius: "999px"}}>Calendar</a>
{' '}
<a className="nav-x" href="/map" style={{padding: "8px 14px", borderRadius: "999px"}}>Map</a>
{' '}
<a className="nav-x" href="/compare" style={{padding: "8px 14px", borderRadius: "999px"}}>Compare</a>
{' '}
<a className="nav-more" href="#site-footer" style={{display: "none", padding: "8px 14px", borderRadius: "999px"}}>More</a></nav>
{' '}
<a className="hdr-search" href="/search" style={{flex: "1 1 150px", display: "flex", alignItems: "center", gap: "10px", height: "44px", padding: "0 16px", border: "1px solid #E7E6E1", borderRadius: "999px", background: "#FAFAF7", boxSizing: "border-box", color: "#6B7080", fontSize: "14px"}}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6B7080" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7" />
<path d="M20 20l-3.5-3.5" /></svg>
{' '}
<span style={{flex: "1", minWidth: "0", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis"}}>Search laws and places</span></a>
{' '}
<a className="hdr-sbtn" href="/search" aria-label="Search" style={{display: "none", width: "44px", height: "44px", borderRadius: "999px", background: "#F3F1EA", placeItems: "center"}}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#16181D" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7" />
<path d="M20 20l-3.5-3.5" /></svg></a>
{' '}
<span className="hdr-sample" style={{fontSize: "12px", color: "#6B7080", padding: "4px 10px", border: "1px dashed #C9C7BF", borderRadius: "999px", whiteSpace: "nowrap"}}>{(typeof window !== 'undefined' && window.__enacted && window.__enacted.live) ? 'Live data' : 'Sample data'}</span>
{' '}
<a className="hdr-sign" href="/following" aria-label={`Following, ${v.followCount ?? ""} follows`} style={{display: "inline-flex", alignItems: "center", gap: "8px", padding: "10px 16px", borderRadius: "999px", background: "#F5B83D", color: "#16181D", fontSize: "14px", fontWeight: "600", whiteSpace: "nowrap"}}><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" aria-hidden="true"><path d="M6 4h12v17l-6-4-6 4z" /></svg>
<span className="fol-t">Following</span>
<span className={`fc fc${v.followCount ?? ""}`} style={{fontFamily: "'JetBrains Mono', monospace", fontSize: "12px"}}>{v.followCount}</span></a></div></header>
{' '}
<main className="pg pt" style={{maxWidth: "1280px", margin: "0 auto", padding: "36px 32px 72px", boxSizing: "border-box"}}><div className="cols" style={{display: "flex", flexWrap: "wrap", gap: "48px", alignItems: "flex-start"}}><nav className="anav rail-l" aria-label="On this page" style={{flex: "1 1 200px", maxWidth: "220px", display: "flex", flexDirection: "column", gap: "2px", fontSize: "14.5px"}}><span style={{padding: "0 12px 8px", fontSize: "11px", fontWeight: "600", letterSpacing: "0.08em", textTransform: "uppercase", color: "#6B7080"}}>On this page</span>
{' '}
<a href="#about">About</a>
<a href="#method">What counts as passed</a>
<a href="#summaries">How summaries are written</a>
<a href="#sources">Sources</a>
<a href="#privacy">Privacy</a>
<a href="#api">API and feeds</a>
<a href="#corrections">Corrections</a></nav>
{' '}
<div style={{flex: "999 1 560px", minWidth: "0", maxWidth: "860px"}}><section id="about"><h1 className="h1" style={{margin: "0 0 14px", fontFamily: "'Instrument Serif', serif", fontWeight: "400", fontSize: "60px", lineHeight: "1.02"}}>About Enacted</h1>
{' '}
<p className="lead" style={{margin: "0", fontSize: "20px", lineHeight: "1.5", color: "#3D404A"}}>Enacted follows laws that actually passed, from Congress down to city councils, and explains each one in plain language with a link to its official text. Bills that stalled, died or only cleared one chamber stay out.</p></section>
{' '}
<section id="method" style={{marginTop: "48px"}}><h2 className="h2" style={{margin: "0 0 6px", fontFamily: "'Instrument Serif', serif", fontWeight: "400", fontSize: "38px"}}>What counts as passed</h2>
{' '}
<p style={{margin: "0 0 18px", fontSize: "15.5px", lineHeight: "1.6", color: "#3D404A"}}>A law enters Enacted on the day it becomes final at its level. Each level has its own finish line.</p>
{' '}
<div className="lvgrid" style={{display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "12px"}}><div style={{padding: "18px", borderRadius: "18px", background: "#5B5BD6", color: "#FFFFFF"}}><div style={{display: "flex", justifyContent: "space-between", alignItems: "center"}}><span style={{fontSize: "11px", fontWeight: "600", letterSpacing: "0.08em", textTransform: "uppercase"}}>Nation</span>
<span className="ic i-nation" style={{width: "22px", height: "22px", opacity: "1"}} /></div>
<p style={{margin: "10px 0 0", fontSize: "14.5px", lineHeight: "1.5"}}>Signed by the President, passed over a veto, or became law without a signature.</p></div>
{' '}
<div style={{padding: "18px", borderRadius: "18px", background: "#0B7F72", color: "#FFFFFF"}}><div style={{display: "flex", justifyContent: "space-between", alignItems: "center"}}><span style={{fontSize: "11px", fontWeight: "600", letterSpacing: "0.08em", textTransform: "uppercase"}}>State</span>
<span className="ic i-state" style={{width: "22px", height: "22px", opacity: "1"}} /></div>
<p style={{margin: "10px 0 0", fontSize: "14.5px", lineHeight: "1.5"}}>Signed by the governor, passed over a veto or allowed without a signature. Ballot measures count once results are certified.</p></div>
{' '}
<div style={{padding: "18px", borderRadius: "18px", background: "#F5B83D", color: "#16181D"}}><div style={{display: "flex", justifyContent: "space-between", alignItems: "center"}}><span style={{fontSize: "11px", fontWeight: "600", letterSpacing: "0.08em", textTransform: "uppercase"}}>County</span>
<span className="ic i-county" style={{width: "22px", height: "22px", opacity: "1"}} /></div>
<p style={{margin: "10px 0 0", fontSize: "14.5px", lineHeight: "1.5"}}>Ordinances adopted by the commission or board on final reading.</p></div>
{' '}
<div style={{padding: "18px", borderRadius: "18px", background: "#C93A6E", color: "#FFFFFF"}}><div style={{display: "flex", justifyContent: "space-between", alignItems: "center"}}><span style={{fontSize: "11px", fontWeight: "600", letterSpacing: "0.08em", textTransform: "uppercase"}}>City</span>
<span className="ic i-city" style={{width: "22px", height: "22px", opacity: "1"}} /></div>
<p style={{margin: "10px 0 0", fontSize: "14.5px", lineHeight: "1.5"}}>Ordinances adopted on final reading and not vetoed, where the mayor has a veto.</p></div></div>
{' '}
<div style={{marginTop: "16px", borderTop: "1px solid #E7E6E1", borderBottom: "1px solid #E7E6E1"}}><button onClick={v.tgOut} aria-expanded={v.outExp} style={{width: "100%", minHeight: "56px", padding: "0", border: "0", background: "none", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px", textAlign: "left", fontSize: "16px", fontWeight: "600", color: "#16181D"}}>What we leave out
<svg className="chev" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6B7080" strokeWidth="2" strokeLinecap="round" aria-hidden="true" style={{transform: `rotate(${v.outRot ?? ""})`}}><path d="M6 9l6 6 6-6" /></svg></button>
{' '}
{(v.outOpen) ? (<>
<ul style={{margin: "0", padding: "0 0 18px 20px", fontSize: "15px", lineHeight: "1.7", color: "#3D404A"}}><li>Bills that passed only one chamber, or are waiting on a signature</li>
{' '}
<li>Ceremonial resolutions, proclamations and commemorations</li>
{' '}
<li>Agency rules and executive orders, which are not laws passed by a legislature</li></ul>
</>) : null}</div>
{' '}
<div style={{borderBottom: "1px solid #E7E6E1"}}><button onClick={v.tgLife} aria-expanded={v.lifeExp} style={{width: "100%", minHeight: "56px", padding: "0", border: "0", background: "none", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px", textAlign: "left", fontSize: "16px", fontWeight: "600", color: "#16181D"}}>After a law passes
<svg className="chev" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6B7080" strokeWidth="2" strokeLinecap="round" aria-hidden="true" style={{transform: `rotate(${v.lifeRot ?? ""})`}}><path d="M6 9l6 6 6-6" /></svg></button>
{' '}
{(v.lifeOpen) ? (<>
<p style={{margin: "0", padding: "0 0 18px", fontSize: "15px", lineHeight: "1.6", color: "#3D404A"}}>When a law takes effect, is amended, blocked by a court or repealed, its page shows the change with a date and a source. People who follow it get an alert on their own device.</p>
</>) : null}</div></section>
{' '}
<section id="summaries" style={{marginTop: "48px"}}><h2 className="h2" style={{margin: "0 0 6px", fontFamily: "'Instrument Serif', serif", fontWeight: "400", fontSize: "38px"}}>How summaries are written</h2>
{' '}
<div className="steps" style={{marginTop: "14px", display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "12px"}}><div style={{padding: "18px", borderRadius: "18px", background: "#FFFFFF", border: "1px solid #E7E6E1"}}><span style={{fontFamily: "'JetBrains Mono', monospace", fontSize: "13px", color: "#6B7080"}}>01</span>
<h3 style={{margin: "6px 0 6px", fontSize: "16px"}}>From the official text</h3>
<p style={{margin: "0", fontSize: "14px", lineHeight: "1.55", color: "#3D404A"}}>Every summary is drafted from the enrolled bill or adopted ordinance, never from news coverage.</p></div>
{' '}
<div style={{padding: "18px", borderRadius: "18px", background: "#FFFFFF", border: "1px solid #E7E6E1"}}><span style={{fontFamily: "'JetBrains Mono', monospace", fontSize: "13px", color: "#6B7080"}}>02</span>
<h3 style={{margin: "6px 0 6px", fontSize: "16px"}}>Checked by an editor</h3>
<p style={{margin: "0", fontSize: "14px", lineHeight: "1.55", color: "#3D404A"}}>An editor checks each line against the text before it goes live.</p></div>
{' '}
<div style={{padding: "18px", borderRadius: "18px", background: "#FFFFFF", border: "1px solid #E7E6E1"}}><span style={{fontFamily: "'JetBrains Mono', monospace", fontSize: "13px", color: "#6B7080"}}>03</span>
<h3 style={{margin: "6px 0 6px", fontSize: "16px"}}>Linked to the source</h3>
<p style={{margin: "0", fontSize: "14px", lineHeight: "1.55", color: "#3D404A"}}>The official text sits one tap away on every law page, so anyone can check the summary.</p></div></div></section>
{' '}
<section id="sources" style={{marginTop: "48px"}}><h2 className="h2" style={{margin: "0 0 6px", fontFamily: "'Instrument Serif', serif", fontWeight: "400", fontSize: "38px"}}>Sources</h2>
{' '}
<p style={{margin: "0 0 14px", fontSize: "15.5px", lineHeight: "1.6", color: "#3D404A"}}>Public records only. Each law page names the source it came from.</p>
{' '}
<div style={{display: "flex", flexDirection: "column", borderTop: "1px solid #E7E6E1"}}>{(v.sources || []).map((sr, i1) => (<React.Fragment key={i1}>
<div className="srow" style={{display: "flex", flexWrap: "wrap", alignItems: "baseline", gap: "4px 20px", padding: "16px 0", borderBottom: "1px solid #E7E6E1"}}><span style={{flex: "0 0 240px", display: "flex", alignItems: "center", gap: "8px", fontSize: "15px", fontWeight: "600"}}><span style={{width: "8px", height: "8px", borderRadius: "50%", background: sr?.hue}} />
{sr?.name}</span>
{' '}
<span style={{flex: "1 1 300px", fontSize: "14.5px", lineHeight: "1.5", color: "#3D404A"}}>{sr?.use}</span></div>
</React.Fragment>))}</div></section>
{' '}
<section id="privacy" style={{marginTop: "48px"}}><h2 className="h2" style={{margin: "0 0 6px", fontFamily: "'Instrument Serif', serif", fontWeight: "400", fontSize: "38px"}}>Privacy</h2>
{' '}
<p style={{margin: "0 0 16px", fontSize: "15.5px", lineHeight: "1.6", color: "#3D404A"}}>Enacted has no accounts. Our servers hold public law data and nothing about you; everything personal is kept on your device.</p>
{' '}
<div className="pgrid" style={{display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "12px"}}><div style={{padding: "20px", borderRadius: "18px", background: "#FFFFFF", border: "1px solid #E7E6E1"}}><h3 style={{margin: "0 0 10px", fontSize: "15px", display: "flex", alignItems: "center", gap: "8px"}}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#16181D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="7" rx="2" />
<rect x="3" y="13" width="18" height="7" rx="2" />
<path d="M7 7.5h.01M7 16.5h.01" /></svg>
On our servers</h3>
{' '}
<ul style={{margin: "0", paddingLeft: "18px", fontSize: "14.5px", lineHeight: "1.7", color: "#3D404A"}}><li>Laws, summaries and sources</li>
<li>Public feeds, one per place</li>
<li>No accounts, no tracking, no ad tools</li></ul></div>
{' '}
<div style={{padding: "20px", borderRadius: "18px", background: "#16181D", color: "#FFFFFF"}}><h3 style={{margin: "0 0 10px", fontSize: "15px", display: "flex", alignItems: "center", gap: "8px"}}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#F5B83D" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2" />
<path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>
On your device only</h3>
{' '}
<ul style={{margin: "0", paddingLeft: "18px", fontSize: "14.5px", lineHeight: "1.7", color: "#D8D9DE"}}><li>What you follow, mute and hide</li>
<li>Alert choices and recent searches</li>
<li>Your location, matched to places on the device</li></ul></div></div>
{' '}
<p style={{margin: "14px 0 0", fontSize: "14px", color: "#3D404A"}}>Move your follows to another device with a file or QR code, or erase them, from{' '}
<a href="/following" style={{fontWeight: "600", color: "#3E3EA8"}}>Following</a>
.</p></section>
{' '}
<section id="api" style={{marginTop: "48px"}}><h2 className="h2" style={{margin: "0 0 6px", fontFamily: "'Instrument Serif', serif", fontWeight: "400", fontSize: "38px"}}>API and feeds</h2>
{' '}
<p style={{margin: "0 0 14px", fontSize: "15.5px", lineHeight: "1.6", color: "#3D404A"}}>Any view on Enacted is available as JSON, RSS or a calendar feed. Places use Open Civic Data IDs.</p>
{' '}
<div role="group" aria-label="Format" style={{display: "flex", gap: "2px", padding: "4px", background: "#EFEEE9", borderRadius: "999px", alignSelf: "flex-start", width: "fit-content"}}>{(v.fmts || []).map((f, i2) => (<React.Fragment key={i2}>
<button onClick={f?.pick} aria-pressed={f?.pressed} style={{height: "34px", padding: "0 16px", borderRadius: "999px", border: `1px solid ${f?.border ?? ""}`, background: f?.bg, color: f?.fg, fontSize: "13.5px", fontWeight: "500"}}>{f?.name}</button>
</React.Fragment>))}</div>
{' '}
<div style={{marginTop: "12px", borderRadius: "18px", background: "#16181D", color: "#E8E8EC", overflow: "hidden"}}><div style={{display: "flex", alignItems: "center", justifyContent: "space-between", gap: "10px", padding: "10px 10px 10px 18px", borderBottom: "1px solid #2E3039"}}><span style={{fontSize: "12.5px", color: "#9A9CA5"}}>{v.fmtNote}</span>
<button onClick={v.copy} style={{height: "32px", padding: "0 12px", border: "0", borderRadius: "999px", background: "#FFFFFF", color: "#16181D", fontSize: "12.5px", fontWeight: "600"}}>Copy</button></div>
{' '}
<pre style={{margin: "0", padding: "18px", overflowX: "auto", fontFamily: "'JetBrains Mono', monospace", fontSize: "13px", lineHeight: "1.6", whiteSpace: "pre"}}>{v.code}</pre></div></section>
{' '}
<section id="corrections" style={{marginTop: "48px", padding: "24px", borderRadius: "22px", background: "#FCF1D6", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "16px 24px"}}><div style={{flex: "1 1 320px"}}><h2 style={{margin: "0 0 6px", fontFamily: "'Instrument Serif', serif", fontWeight: "400", fontSize: "30px"}}>Spot a mistake?</h2>
<p style={{margin: "0", fontSize: "15px", lineHeight: "1.55", color: "#3D404A"}}>Every law page has a “Report a problem” link. Fixes appear in that page’s change log with the date.</p></div>
{' '}
<a href="/law" style={{display: "inline-flex", alignItems: "center", height: "46px", padding: "0 20px", borderRadius: "999px", background: "#16181D", color: "#FFFFFF", fontSize: "14px", fontWeight: "600"}}>See a change log</a></section></div></div></main>
{' '}
<footer id="site-footer" style={{borderTop: "1px solid #E7E6E1", background: "#FFFFFF"}}><div className="pg foot" style={{maxWidth: "1280px", margin: "0 auto", padding: "40px 32px 48px", boxSizing: "border-box", display: "flex", flexWrap: "wrap", gap: "32px 48px"}}><div style={{flex: "2 1 280px", display: "flex", flexDirection: "column", gap: "10px"}}><a href="/" aria-label="Enacted home" style={{display: "flex", alignItems: "center", gap: "8px"}}><span style={{fontFamily: "'Instrument Serif', serif", fontSize: "28px", lineHeight: "1"}}>Enacted</span>
<span className="dots" aria-hidden="true" style={{display: "flex", gap: "3px"}}><span style={{width: "7px", height: "7px", borderRadius: "50%", background: "#5B5BD6"}} />
<span style={{width: "7px", height: "7px", borderRadius: "50%", background: "#0E9384"}} />
<span style={{width: "7px", height: "7px", borderRadius: "50%", background: "#E0A21B"}} />
<span style={{width: "7px", height: "7px", borderRadius: "50%", background: "#D6457A"}} /></span></a>
{' '}
<p style={{margin: "0", maxWidth: "360px", fontSize: "14px", lineHeight: "1.5", color: "#3D404A"}}>Laws that actually passed, from Congress to your city council.</p>
{' '}
<p style={{margin: "0", display: "inline-flex", alignItems: "center", gap: "6px", fontSize: "12.5px", color: "#6B7080"}}><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#6B7080" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2" />
<path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>
No accounts. What you follow stays on this device.</p></div>
{' '}
<nav aria-label="Browse" style={{flex: "1 1 140px", display: "flex", flexDirection: "column", gap: "10px", fontSize: "14px"}}><span style={{fontSize: "11px", fontWeight: "600", letterSpacing: "0.08em", textTransform: "uppercase", color: "#6B7080"}}>Browse</span>
{' '}
<a href="/place">Explore places</a>
<a href="/topics">Topics</a>
<a href="/calendar">Calendar</a>
<a href="/map">Map</a>
<a href="/compare">Compare</a></nav>
{' '}
<nav aria-label="About Enacted" style={{flex: "1 1 140px", display: "flex", flexDirection: "column", gap: "10px", fontSize: "14px"}}><span style={{fontSize: "11px", fontWeight: "600", letterSpacing: "0.08em", textTransform: "uppercase", color: "#6B7080"}}>About</span>
{' '}
<a href="/about">About</a>
<a href="/about#method">Methodology</a>
<a href="/about#sources">Sources</a>
<a href="/about#privacy">Privacy</a>
<a href="/about#api">API and feeds</a></nav></div></footer>
{' '}
{(v.hasNote) ? (<>
<div className="toast" role="status" style={{position: "fixed", left: "50%", bottom: "24px", transform: "translateX(-50%)", zIndex: "30", display: "flex", alignItems: "center", gap: "10px", padding: "12px 20px", borderRadius: "999px", background: "#16181D", color: "#FFFFFF", fontSize: "14px", boxShadow: "0 8px 24px rgba(22, 24, 29, 0.25)"}}><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#F5B83D" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12l5 5 9-10" /></svg>
{v.noteText}</div>
</>) : null}</div>
</>);
  }
}

export default AboutPage;
