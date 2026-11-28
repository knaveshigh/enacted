'use client';
/* Generated from the mockup's Topics.dc.html by convert.mjs. Edit the mockup template, then regenerate. */
/* eslint-disable */
import React from 'react';
import { DCLogic } from '../lib/dc';

const CSS = "\nbody{margin:0;background:#FAFAF7}\na{color:#16181D;text-decoration:none}a:hover{color:#3E3EA8}\nbutton,input,select{font-family:inherit}button{cursor:pointer}\n.ic{display:inline-block;flex:none;width:18px;height:18px;background:currentColor;border-radius:50%;opacity:.35;-webkit-mask:center/contain no-repeat;mask:center/contain no-repeat}\n.ph{background:#E9E7E0 center/cover no-repeat}\n.i-nation{-webkit-mask-image:url(/assets/icons/nation.png);mask-image:url(/assets/icons/nation.png);opacity:1;border-radius:0}\n.i-state{-webkit-mask-image:url(/assets/icons/state.png);mask-image:url(/assets/icons/state.png);opacity:1;border-radius:0}\n.i-county{-webkit-mask-image:url(/assets/icons/county.png);mask-image:url(/assets/icons/county.png);opacity:1;border-radius:0}\n.i-city{-webkit-mask-image:url(/assets/icons/city.png);mask-image:url(/assets/icons/city.png);opacity:1;border-radius:0}\n.i-housing{-webkit-mask-image:url(/assets/icons/housing.png);mask-image:url(/assets/icons/housing.png);opacity:1;border-radius:0}\n.i-taxes{-webkit-mask-image:url(/assets/icons/taxes.png);mask-image:url(/assets/icons/taxes.png);opacity:1;border-radius:0}\n.i-transportation{-webkit-mask-image:url(/assets/icons/transportation.png);mask-image:url(/assets/icons/transportation.png);opacity:1;border-radius:0}\n.i-environment{-webkit-mask-image:url(/assets/icons/environment.png);mask-image:url(/assets/icons/environment.png);opacity:1;border-radius:0}\n.i-labor{-webkit-mask-image:url(/assets/icons/labor.png);mask-image:url(/assets/icons/labor.png);opacity:1;border-radius:0}\n.i-health{-webkit-mask-image:url(/assets/icons/health.png);mask-image:url(/assets/icons/health.png);opacity:1;border-radius:0}\n.i-infrastructure{-webkit-mask-image:url(/assets/icons/infrastructure.png);mask-image:url(/assets/icons/infrastructure.png);opacity:1;border-radius:0}\n.i-veterans{-webkit-mask-image:url(/assets/icons/veterans.png);mask-image:url(/assets/icons/veterans.png);opacity:1;border-radius:0}\n.i-business{-webkit-mask-image:url(/assets/icons/business.png);mask-image:url(/assets/icons/business.png);opacity:1;border-radius:0}\n.i-safety{-webkit-mask-image:url(/assets/icons/safety.png);mask-image:url(/assets/icons/safety.png);opacity:1;border-radius:0}\n.i-education{-webkit-mask-image:url(/assets/icons/education.png);mask-image:url(/assets/icons/education.png);opacity:1;border-radius:0}\n.i-renters{-webkit-mask-image:url(/assets/icons/renters.png);mask-image:url(/assets/icons/renters.png);opacity:1;border-radius:0}\n.i-builders{-webkit-mask-image:url(/assets/icons/builders.png);mask-image:url(/assets/icons/builders.png);opacity:1;border-radius:0}\n.ph-georgia{background-image:url(/assets/photos/georgia.jpg)}\n.ph-rural{background-image:url(/assets/photos/rural.jpg)}\n.ph-cottage{background-image:url(/assets/photos/cottage.jpg)}\n.ph-street{background-image:url(/assets/photos/street.jpg)}\n.ph-meeting{background-image:url(/assets/photos/meeting.jpg)}\n.i-law{-webkit-mask-image:url(/assets/icons/law.png);mask-image:url(/assets/icons/law.png);opacity:1;border-radius:0}\n.i-hide{-webkit-mask-image:url(/assets/icons/hide.png);mask-image:url(/assets/icons/hide.png);opacity:1;border-radius:0}\n.chev{transition:transform .2s ease}.tile{transition:transform .15s ease}.tile:hover{transform:translateY(-2px)}\n.frail{display:flex;flex-wrap:wrap;gap:8px}.mi:hover{background:#F3F1EA}\n/* Motion: small, purposeful, and off when the reader asks for reduced motion. */\n@keyframes rise{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}\n@keyframes pageIn{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}\n@keyframes dotIn{0%{opacity:0;transform:translateY(-7px) scale(.4)}70%{transform:translateY(1px) scale(1.15)}100%{opacity:1;transform:none}}\n@keyframes dotHop{0%,100%{transform:none}40%{transform:translateY(-5px)}}\n@keyframes popA{0%{transform:scale(1)}40%{transform:scale(1.35)}100%{transform:scale(1)}}\n@keyframes popB{0%{transform:scale(1)}40%{transform:scale(1.35)}100%{transform:scale(1)}}\n@keyframes toastIn{from{opacity:0;translate:0 18px}to{opacity:1;translate:0 0}}\n@keyframes accIn{from{opacity:0;transform:translateY(-5px)}to{opacity:1;transform:none}}\n@keyframes menuIn{from{opacity:0;transform:translateY(-4px) scale(.97)}to{opacity:1;transform:none}}\n@keyframes sheetUp{from{transform:translateY(100%)}to{transform:none}}\n@keyframes fadeIn{from{opacity:0}to{opacity:1}}\n@keyframes grow{from{transform:scaleX(0)}to{transform:none}}\n@keyframes mark{to{background-size:100% 100%}}\n@keyframes develop{from{filter:saturate(.15) brightness(1.08);transform:scale(1.035)}to{filter:none;transform:none}}\n@keyframes drawA{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}\n@keyframes drawB{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}\n@keyframes chipA{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:none}}\n@keyframes chipB{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:none}}\n@keyframes ring{0%{box-shadow:0 0 0 0 rgba(22,24,29,.35)}100%{box-shadow:0 0 0 9px rgba(22,24,29,0)}}\nmain{animation:pageIn .45s cubic-bezier(.2,.7,.2,1) backwards}\n.dots>span{animation:dotIn .5s cubic-bezier(.3,1.4,.5,1) both}.dots>span:nth-child(2){animation-delay:.07s}.dots>span:nth-child(3){animation-delay:.14s}.dots>span:nth-child(4){animation-delay:.21s}\na:hover>.dots>span,a:focus-visible>.dots>span{animation:dotHop .5s ease both}a:hover>.dots>span:nth-child(2){animation-delay:.06s}a:hover>.dots>span:nth-child(3){animation-delay:.12s}a:hover>.dots>span:nth-child(4){animation-delay:.18s}\n.fc{display:inline-block;animation:popA .45s cubic-bezier(.3,1.6,.5,1)}.fc1,.fc3,.fc5,.fc7,.fc9,.fc11,.fc13,.fc15,.fc17,.fc19,.fc21,.fc23,.fc25,.fc27,.fc29,.fc31,.fc33,.fc35,.fc37,.fc39,.fc41,.fc43,.fc45,.fc47,.fc49,.fc51,.fc53,.fc55,.fc57,.fc59,.fc61,.fc63,.fc65,.fc67,.fc69,.fc71,.fc73,.fc75,.fc77,.fc79{animation-name:popB}\nbutton{transition:background-color .18s ease,color .18s ease,border-color .18s ease,box-shadow .18s ease,transform .12s ease,opacity .18s ease}button:active{transform:scale(.97)}\n.lcard,.card,.tcard,.tile{animation:rise .5s cubic-bezier(.2,.7,.2,1) backwards;animation-delay:calc(min(var(--i,0),8) * 45ms)}\n.lcard,.card{transition:transform .2s ease,box-shadow .2s ease,border-color .2s ease}.lcard:hover,.card:hover{transform:translateY(-2px);box-shadow:0 12px 28px -16px rgba(22,24,29,.35);border-color:#D8D6CE!important}\n.lc-ph,.card .ph{transition:transform .6s cubic-bezier(.2,.7,.2,1)}.lcard:hover .lc-ph,.card:hover .ph{transform:scale(1.04)}\n.feat-ph{transition:transform 1.2s cubic-bezier(.2,.7,.2,1)}.feat:hover .feat-ph{transform:scale(1.04)}\n.hero-ph{animation:develop 1.2s cubic-bezier(.2,.7,.2,1) both}\n.toast{animation:toastIn .35s cubic-bezier(.2,.9,.3,1.25) both}\n[aria-expanded=\"true\"]+*{animation:accIn .28s cubic-bezier(.2,.7,.2,1) both}\n.chev{transition:transform .28s cubic-bezier(.3,1.5,.5,1)}\n[role=\"menu\"]{transform-origin:top right;animation:menuIn .18s ease-out both}\n.sheet{animation:sheetUp .34s cubic-bezier(.2,.9,.3,1) both}.scrim{animation:fadeIn .25s ease both}.fsheet{animation:menuIn .22s ease-out both}\n.bar{transition:width .55s cubic-bezier(.2,.8,.2,1)}.tc-bar>span,.grow{transform-origin:left center;animation:grow .7s cubic-bezier(.2,.8,.2,1) both;animation-delay:calc(min(var(--i,0),8) * 45ms + .15s)}\n.mp{transition:fill .45s ease,opacity .12s ease}\n.sel-line{stroke-dasharray:1;stroke-dashoffset:0}.drawA{animation:drawA .7s cubic-bezier(.3,.7,.2,1) both}.drawB{animation:drawB .7s cubic-bezier(.3,.7,.2,1) both}\n.swapA .cal-chip{animation:chipA .35s ease both}.swapB .cal-chip{animation:chipB .35s ease both}.cal-cell{transition:background-color .15s ease,box-shadow .2s ease}.today{animation:ring 1.4s .6s ease-out 2}\nmark.hl{background:linear-gradient(#FCE7A8,#FCE7A8) no-repeat 0 0/0% 100%;animation:mark .6s .3s cubic-bezier(.2,.8,.2,1) forwards}\n.knob{transition:transform .22s cubic-bezier(.3,1.5,.5,1)}.track{transition:background-color .2s ease}\n.lp{position:relative;overflow:hidden}.lp::after{content:\"\";position:absolute;left:0;right:0;bottom:0;height:3px;background:#F5B83D;transform:scaleX(0);transform-origin:left}.lp:active::after{transform:scaleX(1);transition:transform .45s linear}\n.obar{transition:background-color .35s ease}\n@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:.01ms!important;animation-delay:0s!important;animation-iteration-count:1!important;transition-duration:.01ms!important}}\n@media (max-width:640px){\n.hdr-in{padding:10px 16px!important;gap:8px!important}.hdr-logo{margin-right:auto}.hdr-word{font-size:27px!important}.hdr-search{display:none!important}.hdr-sample{order:1;font-size:11px!important;padding:3px 8px!important}.hdr-sbtn{order:2;display:grid!important}.hdr-sign{order:3;padding:12px 14px!important;font-size:13px!important;gap:6px!important}.fol-t{display:none}\n.fsheet{animation-name:sheetUp!important}.hdr-nav{order:9;flex-basis:100%;display:grid!important;grid-template-columns:repeat(5,minmax(0,1fr));gap:2px!important;font-size:13px!important}.hdr-nav a{padding:12px 0!important;text-align:center}.nav-x{display:none}.nav-more{display:block!important}\n.pg{padding-left:16px!important;padding-right:16px!important}.pt{padding-top:20px!important}.cols{gap:24px!important;margin-top:24px!important}.rail-l,.rail-r{max-width:none!important;flex-basis:100%!important}.h2{font-size:30px!important}\n.seg{width:100%;box-sizing:border-box}.seg button{flex:1;padding:0 6px!important}.hero-ph{min-height:210px!important;flex-basis:100%!important}\n.frail{flex-wrap:nowrap;overflow-x:auto;margin:0 -16px;padding:0 16px 4px;scrollbar-width:none}.frail::-webkit-scrollbar{display:none}.frail>*{flex:none}.toast{left:16px!important;right:16px!important;transform:none!important;bottom:16px!important}\n.lcard{padding:14px!important;gap:12px!important;border-radius:16px!important}.lc-t{font-size:21px!important}.lc-s{font-size:13.5px!important;display:-webkit-box!important;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}.lc-ph{width:72px!important;height:72px!important;align-self:flex-start!important;border-radius:12px!important}.lc-id,.lc-cov{display:none}.foot{padding-top:28px!important;padding-bottom:32px!important;gap:24px!important}\n.h1{font-size:40px!important}.lead2{font-size:15px!important}.feat{margin-top:18px!important;border-radius:18px!important}.feat-ph{min-height:160px!important;flex-basis:100%!important}.feat-tx{padding:18px 18px 20px!important}.tgrid{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:8px!important}.tcard{padding:12px!important;gap:6px!important;border-radius:16px!important}.tcard>div:first-child>span:first-child{width:34px!important;height:34px!important;border-radius:10px!important}.tc-name{font-size:21px!important}.tc-sub,.tc-else,.tc-mo{display:none}.tfol{height:32px!important;padding:0 10px!important;font-size:12px!important}\n}\n.tcard{position:relative;transition:border-color .15s ease}.tcard:hover{border-color:#C9C7BF}.tcard-a::after{content:\"\";position:absolute;inset:0;border-radius:18px}.tfol{position:relative;z-index:1}\n";

class TopicsPage extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { data: this.loadStore(), scope: 'us', toast: null };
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
    const T = [
      ['Housing', 'housing', [612, 41, 9], [3, 14, 9, 12], 'Renters, zoning, short-term rentals, backyard homes'],
      ['Taxes', 'taxes', [540, 33, 4], [6, 19, 5, 3], 'Sales tax, property tax, credits and holidays'],
      ['Transportation', 'transportation', [488, 28, 6], [4, 9, 4, 7], 'Driving rules, transit, bikes, vehicles'],
      ['Health', 'health', [455, 25, 3], [5, 12, 4, 1], 'Coverage, costs, public health, hospitals'],
      ['Education', 'education', [431, 22, 4], [3, 15, 2, 1], 'Schools, funding, curriculum, colleges'],
      ['Labor', 'labor', [377, 18, 2], [4, 10, 1, 1], 'Wages, leave, safety at work, unions'],
      ['Environment', 'environment', [352, 17, 5], [2, 7, 5, 6], 'Trees, waste, water, energy, climate'],
      ['Safety', 'safety', [341, 16, 4], [3, 11, 3, 5], 'Policing, courts, parks, emergency services'],
      ['Infrastructure', 'infrastructure', [298, 14, 4], [5, 6, 4, 2], 'Water, broadband, roads, utilities'],
      ['Business', 'business', [276, 12, 3], [2, 8, 2, 5], 'Licenses, permits, small business rules'],
      ['Veterans', 'veterans', [118, 6, 1], [6, 4, 1, 0], 'Benefits, care, jobs and housing for veterans']
    ];
    const SC = [['us', 'Everywhere', 0], ['ga', 'Georgia', 1], ['dekalb', 'DeKalb County', 2]];
    const AREA = { us: 'anywhere', ga: 'Georgia', dekalb: 'DeKalb County' };
    const s = this.state;
    const d = s.data;
    const si = SC.find((x) => x[0] === s.scope);
    const scopes = SC.map(([k, name]) => { const on = s.scope === k; return { name, pressed: on ? 'true' : 'false', border: on ? '#E7E6E1' : 'transparent', bg: on ? '#FFFFFF' : 'transparent', fg: on ? '#16181D' : '#6B7080', pick: () => this.setState({ scope: k }) }; });
    const month = [1, 0.06, 0.25];
    const topics = T.map(([name, icon, counts, split, subs]) => {
      const n = counts[si[2]];
      const mine = d.follows.filter((f) => f.kind === 'topic' && f.topic === name);
      const here = mine.find((f) => f.area === s.scope);
      const others = mine.filter((f) => f.area !== s.scope);
      const sp = si[0] === 'us' ? split : si[0] === 'ga' ? [0, split[1] + split[0], split[2], split[3]] : [0, 0, split[2] + 1, split[3]];
      const label = name + (s.scope === 'us' ? ' anywhere' : ' in ' + AREA[s.scope]);
      return { name, icon, subs, count: n, month: Math.max(si[2] === 0 ? Math.round(n / 14) : si[2] === 1 ? Math.round(n / 9) : 1, 1),
        n: sp[0], s: sp[1], c: sp[2], ci: sp[3], barLabel: 'By level: nation ' + sp[0] + ', state ' + sp[1] + ', county ' + sp[2] + ', city ' + sp[3],
        pressed: here ? 'true' : 'false', fLabel: here ? 'Following' : 'Follow', followAria: (here ? 'Unfollow ' : 'Follow ') + label,
        fBorder: here ? '#16181D' : '#E7E6E1', fBg: here ? '#16181D' : '#FFFFFF', fFg: here ? '#FFFFFF' : '#16181D', fIcon: here ? 'M5 12l5 5 9-10' : 'M12 5v14M5 12h14',
        hasElse: others.length > 0, elseText: others.map((f) => this.label(f)).join(', '),
        toggle: () => here
          ? this.change('Unfollowed ' + label, (x) => { x.follows = x.follows.filter((f) => f.id !== here.id); })
          : this.change('Following ' + label, (x) => { x.follows.push({ id: 't-' + icon + '-' + s.scope, kind: 'topic', topic: name, area: s.scope, areaName: AREA[s.scope], alerts: 'feed' }); })
      };
    });
    return {
      followCount: d.follows.length,
      scopes,
      scopeName: si[1],
      scopeIn: s.scope === 'us' ? 'nationwide' : 'in ' + si[1],
      featCount: T[0][2][si[2]],
      topics,
      hasToast: !!s.toast,
      toastText: s.toast ? s.toast.text : '',
      undo: () => this.undoChange()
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
<a href="/topics" style={{padding: "8px 14px", borderRadius: "999px", background: "#16181D", color: "#FFFFFF"}}>Topics</a>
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
<main className="pg pt" style={{maxWidth: "1280px", margin: "0 auto", padding: "36px 32px 72px", boxSizing: "border-box"}}><div style={{display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "20px"}}><div style={{flex: "1 1 420px"}}><h1 className="h1" style={{margin: "0 0 8px", fontFamily: "'Instrument Serif', serif", fontWeight: "400", fontSize: "54px", lineHeight: "1.04"}}>Topics</h1>
{' '}
<p className="lead2" style={{margin: "0", maxWidth: "560px", fontSize: "16px", lineHeight: "1.5", color: "#3D404A"}}>Follow a subject everywhere, or only where you live. Counts are laws passed in 2026.</p></div>
{' '}
<div className="seg" role="group" aria-label="Count laws in" style={{display: "flex", gap: "2px", padding: "4px", background: "#EFEEE9", borderRadius: "999px"}}>{(v.scopes || []).map((sc, i1) => (<React.Fragment key={i1}>
<button onClick={sc?.pick} aria-pressed={sc?.pressed} style={{height: "36px", padding: "0 16px", borderRadius: "999px", border: `1px solid ${sc?.border ?? ""}`, background: sc?.bg, color: sc?.fg, fontSize: "14px", fontWeight: "500", whiteSpace: "nowrap"}}>{sc?.name}</button>
</React.Fragment>))}</div></div>
{' '}
<section className="feat" style={{marginTop: "28px", display: "flex", flexWrap: "wrap", borderRadius: "22px", overflow: "hidden", background: "#16181D", color: "#FFFFFF"}}><span className="ph ph-cottage feat-ph" role="img" aria-label="Small backyard home" style={{flex: "1 1 340px", minHeight: "260px"}} />
{' '}
<div className="feat-tx" style={{flex: "1 1 420px", padding: "32px 36px", display: "flex", flexDirection: "column", gap: "12px", justifyContent: "center"}}><span style={{alignSelf: "flex-start", display: "inline-flex", alignItems: "center", gap: "6px", padding: "4px 10px", borderRadius: "999px", background: "#F5B83D", color: "#16181D", fontSize: "12px", fontWeight: "600"}}><span className="ic i-housing" style={{width: "13px", height: "13px", opacity: "1"}} />
Busiest this month</span>
{' '}
<h2 className="h2" style={{margin: "0", fontFamily: "'Instrument Serif', serif", fontWeight: "400", fontSize: "38px", lineHeight: "1.08"}}>Housing: {v.featCount} laws {v.scopeIn} this year, from backyard homes to rental rules</h2>
{' '}
<div style={{display: "flex", flexWrap: "wrap", gap: "10px", marginTop: "6px"}}><a href="/topic" style={{display: "inline-flex", alignItems: "center", height: "44px", padding: "0 18px", borderRadius: "999px", background: "#FFFFFF", color: "#16181D", fontSize: "14px", fontWeight: "600"}}>Open Housing</a>
{' '}
<a href="/compare" style={{display: "inline-flex", alignItems: "center", height: "44px", padding: "0 18px", borderRadius: "999px", border: "1px solid #4A4D57", color: "#FFFFFF", fontSize: "14px", fontWeight: "600"}}>Compare rental rules</a></div></div></section>
{' '}
<div style={{display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "12px", margin: "36px 0 14px"}}><h2 style={{margin: "0", fontSize: "12px", fontWeight: "600", letterSpacing: "0.08em", textTransform: "uppercase", color: "#6B7080"}}>All topics · {v.scopeName}</h2>
{' '}
<div aria-label="Bar colors" style={{display: "flex", flexWrap: "wrap", gap: "6px 14px", fontSize: "12.5px", color: "#6B7080"}}><span style={{display: "inline-flex", alignItems: "center", gap: "6px"}}><span style={{width: "8px", height: "8px", borderRadius: "50%", background: "#5B5BD6"}} />
Nation</span>
{' '}
<span style={{display: "inline-flex", alignItems: "center", gap: "6px"}}><span style={{width: "8px", height: "8px", borderRadius: "50%", background: "#0E9384"}} />
State</span>
{' '}
<span style={{display: "inline-flex", alignItems: "center", gap: "6px"}}><span style={{width: "8px", height: "8px", borderRadius: "50%", background: "#E0A21B"}} />
County</span>
{' '}
<span style={{display: "inline-flex", alignItems: "center", gap: "6px"}}><span style={{width: "8px", height: "8px", borderRadius: "50%", background: "#D6457A"}} />
City</span></div></div>
{' '}
<div className="tgrid" style={{display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(270px, 1fr))", gap: "12px"}}>{(v.topics || []).map((t, i2) => (<React.Fragment key={i2}>
<div className="tcard" style={{"--i": i2, display: "flex", flexDirection: "column", gap: "10px", padding: "18px", background: "#FFFFFF", border: "1px solid #E7E6E1", borderRadius: "18px"}}><div style={{display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "8px"}}><span style={{width: "44px", height: "44px", borderRadius: "12px", background: "#F3F1EA", display: "grid", placeItems: "center"}}><span className={`ic i-${t?.icon ?? ""}`} style={{width: "22px", height: "22px"}} /></span>
{' '}
<button className="tfol" onClick={t?.toggle} aria-pressed={t?.pressed} aria-label={t?.followAria} style={{display: "inline-flex", alignItems: "center", gap: "5px", height: "34px", padding: "0 12px", borderRadius: "999px", border: `1px solid ${t?.fBorder ?? ""}`, background: t?.fBg, color: t?.fFg, fontSize: "12.5px", fontWeight: "600"}}><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={t?.fIcon} /></svg>
{t?.fLabel}</button></div>
{' '}
<a className="tcard-a tc-name" href="/topic" style={{fontFamily: "'Instrument Serif', serif", fontSize: "27px", lineHeight: "1.05", color: "#16181D"}}>{t?.name}</a>
{' '}
<span style={{fontSize: "13.5px", color: "#3D404A"}}><span style={{fontFamily: "'JetBrains Mono', monospace", fontWeight: "500", color: "#16181D"}}>{t?.count}</span>
{' '}laws
<span className="tc-mo">· {t?.month} this month</span></span>
{' '}
<span className="tc-sub" style={{fontSize: "12.5px", lineHeight: "1.45", color: "#6B7080"}}>{t?.subs}</span>
{' '}
<span className="tc-bar" role="img" aria-label={t?.barLabel} style={{display: "flex", gap: "2px", height: "6px", marginTop: "2px"}}><span style={{flex: t?.n, borderRadius: "3px", background: "#5B5BD6"}} />
<span style={{flex: t?.s, borderRadius: "3px", background: "#0E9384"}} />
<span style={{flex: t?.c, borderRadius: "3px", background: "#E0A21B"}} />
<span style={{flex: t?.ci, borderRadius: "3px", background: "#D6457A"}} /></span>
{' '}
{(t?.hasElse) ? (<>
<span className="tc-else" style={{fontSize: "12px", color: "#6B7080"}}>In your feed: {t?.elseText}</span>
</>) : null}</div>
</React.Fragment>))}</div>
{' '}
<div style={{marginTop: "28px", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "10px 16px", padding: "16px 18px", borderRadius: "16px", background: "#EFEEE9", fontSize: "13.5px", color: "#3D404A"}}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#16181D" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2" />
<path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>
{' '}
<span style={{flex: "1 1 260px"}}>Following a topic here saves it on this device only. It covers the area you picked above.</span>
{' '}
<a href="/following" style={{fontWeight: "600", color: "#3E3EA8"}}>Manage follows</a></div></main>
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
{(v.hasToast) ? (<>
<div className="toast" role="status" style={{position: "fixed", left: "50%", bottom: "24px", transform: "translateX(-50%)", zIndex: "30", display: "flex", alignItems: "center", gap: "12px", padding: "6px 6px 6px 18px", borderRadius: "999px", background: "#16181D", color: "#FFFFFF", fontSize: "14px", boxShadow: "0 8px 24px rgba(22, 24, 29, 0.25)"}}><span style={{flex: "1", minWidth: "0", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap"}}>{v.toastText}</span>
{' '}
<button onClick={v.undo} style={{height: "40px", padding: "0 16px", border: "0", borderRadius: "999px", background: "#F5B83D", color: "#16181D", fontSize: "14px", fontWeight: "600"}}>Undo</button></div>
</>) : null}</div>
</>);
  }
}

export default TopicsPage;
