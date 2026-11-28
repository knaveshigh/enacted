'use client';
/* Generated from the mockup's Place.dc.html by convert.mjs. Edit the mockup template, then regenerate. */
/* eslint-disable */
import React from 'react';
import { DCLogic } from '../lib/dc';

const CSS = "\nbody{margin:0;background:#FAFAF7}\na{color:#16181D;text-decoration:none}a:hover{color:#3E3EA8}\nbutton,input,select{font-family:inherit}button{cursor:pointer}\n.ic{display:inline-block;flex:none;width:18px;height:18px;background:currentColor;border-radius:50%;opacity:.35;-webkit-mask:center/contain no-repeat;mask:center/contain no-repeat}\n.ph{background:#E9E7E0 center/cover no-repeat}\n.i-nation{-webkit-mask-image:url(/assets/icons/nation.png);mask-image:url(/assets/icons/nation.png);opacity:1;border-radius:0}\n.i-state{-webkit-mask-image:url(/assets/icons/state.png);mask-image:url(/assets/icons/state.png);opacity:1;border-radius:0}\n.i-county{-webkit-mask-image:url(/assets/icons/county.png);mask-image:url(/assets/icons/county.png);opacity:1;border-radius:0}\n.i-city{-webkit-mask-image:url(/assets/icons/city.png);mask-image:url(/assets/icons/city.png);opacity:1;border-radius:0}\n.i-housing{-webkit-mask-image:url(/assets/icons/housing.png);mask-image:url(/assets/icons/housing.png);opacity:1;border-radius:0}\n.i-taxes{-webkit-mask-image:url(/assets/icons/taxes.png);mask-image:url(/assets/icons/taxes.png);opacity:1;border-radius:0}\n.i-transportation{-webkit-mask-image:url(/assets/icons/transportation.png);mask-image:url(/assets/icons/transportation.png);opacity:1;border-radius:0}\n.i-environment{-webkit-mask-image:url(/assets/icons/environment.png);mask-image:url(/assets/icons/environment.png);opacity:1;border-radius:0}\n.i-labor{-webkit-mask-image:url(/assets/icons/labor.png);mask-image:url(/assets/icons/labor.png);opacity:1;border-radius:0}\n.i-health{-webkit-mask-image:url(/assets/icons/health.png);mask-image:url(/assets/icons/health.png);opacity:1;border-radius:0}\n.i-infrastructure{-webkit-mask-image:url(/assets/icons/infrastructure.png);mask-image:url(/assets/icons/infrastructure.png);opacity:1;border-radius:0}\n.i-veterans{-webkit-mask-image:url(/assets/icons/veterans.png);mask-image:url(/assets/icons/veterans.png);opacity:1;border-radius:0}\n.i-business{-webkit-mask-image:url(/assets/icons/business.png);mask-image:url(/assets/icons/business.png);opacity:1;border-radius:0}\n.i-safety{-webkit-mask-image:url(/assets/icons/safety.png);mask-image:url(/assets/icons/safety.png);opacity:1;border-radius:0}\n.i-education{-webkit-mask-image:url(/assets/icons/education.png);mask-image:url(/assets/icons/education.png);opacity:1;border-radius:0}\n.i-renters{-webkit-mask-image:url(/assets/icons/renters.png);mask-image:url(/assets/icons/renters.png);opacity:1;border-radius:0}\n.i-builders{-webkit-mask-image:url(/assets/icons/builders.png);mask-image:url(/assets/icons/builders.png);opacity:1;border-radius:0}\n.ph-georgia{background-image:url(/assets/photos/georgia.jpg)}\n.ph-rural{background-image:url(/assets/photos/rural.jpg)}\n.ph-cottage{background-image:url(/assets/photos/cottage.jpg)}\n.ph-street{background-image:url(/assets/photos/street.jpg)}\n.ph-meeting{background-image:url(/assets/photos/meeting.jpg)}\n.i-law{-webkit-mask-image:url(/assets/icons/law.png);mask-image:url(/assets/icons/law.png);opacity:1;border-radius:0}\n.i-hide{-webkit-mask-image:url(/assets/icons/hide.png);mask-image:url(/assets/icons/hide.png);opacity:1;border-radius:0}\n.chev{transition:transform .2s ease}.tile{transition:transform .15s ease}.tile:hover{transform:translateY(-2px)}\n.frail{display:flex;flex-wrap:wrap;gap:8px}.mi:hover{background:#F3F1EA}\n/* Motion: small, purposeful, and off when the reader asks for reduced motion. */\n@keyframes rise{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}\n@keyframes pageIn{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}\n@keyframes dotIn{0%{opacity:0;transform:translateY(-7px) scale(.4)}70%{transform:translateY(1px) scale(1.15)}100%{opacity:1;transform:none}}\n@keyframes dotHop{0%,100%{transform:none}40%{transform:translateY(-5px)}}\n@keyframes popA{0%{transform:scale(1)}40%{transform:scale(1.35)}100%{transform:scale(1)}}\n@keyframes popB{0%{transform:scale(1)}40%{transform:scale(1.35)}100%{transform:scale(1)}}\n@keyframes toastIn{from{opacity:0;translate:0 18px}to{opacity:1;translate:0 0}}\n@keyframes accIn{from{opacity:0;transform:translateY(-5px)}to{opacity:1;transform:none}}\n@keyframes menuIn{from{opacity:0;transform:translateY(-4px) scale(.97)}to{opacity:1;transform:none}}\n@keyframes sheetUp{from{transform:translateY(100%)}to{transform:none}}\n@keyframes fadeIn{from{opacity:0}to{opacity:1}}\n@keyframes grow{from{transform:scaleX(0)}to{transform:none}}\n@keyframes mark{to{background-size:100% 100%}}\n@keyframes develop{from{filter:saturate(.15) brightness(1.08);transform:scale(1.035)}to{filter:none;transform:none}}\n@keyframes drawA{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}\n@keyframes drawB{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}\n@keyframes chipA{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:none}}\n@keyframes chipB{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:none}}\n@keyframes ring{0%{box-shadow:0 0 0 0 rgba(22,24,29,.35)}100%{box-shadow:0 0 0 9px rgba(22,24,29,0)}}\nmain{animation:pageIn .45s cubic-bezier(.2,.7,.2,1) backwards}\n.dots>span{animation:dotIn .5s cubic-bezier(.3,1.4,.5,1) both}.dots>span:nth-child(2){animation-delay:.07s}.dots>span:nth-child(3){animation-delay:.14s}.dots>span:nth-child(4){animation-delay:.21s}\na:hover>.dots>span,a:focus-visible>.dots>span{animation:dotHop .5s ease both}a:hover>.dots>span:nth-child(2){animation-delay:.06s}a:hover>.dots>span:nth-child(3){animation-delay:.12s}a:hover>.dots>span:nth-child(4){animation-delay:.18s}\n.fc{display:inline-block;animation:popA .45s cubic-bezier(.3,1.6,.5,1)}.fc1,.fc3,.fc5,.fc7,.fc9,.fc11,.fc13,.fc15,.fc17,.fc19,.fc21,.fc23,.fc25,.fc27,.fc29,.fc31,.fc33,.fc35,.fc37,.fc39,.fc41,.fc43,.fc45,.fc47,.fc49,.fc51,.fc53,.fc55,.fc57,.fc59,.fc61,.fc63,.fc65,.fc67,.fc69,.fc71,.fc73,.fc75,.fc77,.fc79{animation-name:popB}\nbutton{transition:background-color .18s ease,color .18s ease,border-color .18s ease,box-shadow .18s ease,transform .12s ease,opacity .18s ease}button:active{transform:scale(.97)}\n.lcard,.card,.tcard,.tile{animation:rise .5s cubic-bezier(.2,.7,.2,1) backwards;animation-delay:calc(min(var(--i,0),8) * 45ms)}\n.lcard,.card{transition:transform .2s ease,box-shadow .2s ease,border-color .2s ease}.lcard:hover,.card:hover{transform:translateY(-2px);box-shadow:0 12px 28px -16px rgba(22,24,29,.35);border-color:#D8D6CE!important}\n.lc-ph,.card .ph{transition:transform .6s cubic-bezier(.2,.7,.2,1)}.lcard:hover .lc-ph,.card:hover .ph{transform:scale(1.04)}\n.feat-ph{transition:transform 1.2s cubic-bezier(.2,.7,.2,1)}.feat:hover .feat-ph{transform:scale(1.04)}\n.hero-ph{animation:develop 1.2s cubic-bezier(.2,.7,.2,1) both}\n.toast{animation:toastIn .35s cubic-bezier(.2,.9,.3,1.25) both}\n[aria-expanded=\"true\"]+*{animation:accIn .28s cubic-bezier(.2,.7,.2,1) both}\n.chev{transition:transform .28s cubic-bezier(.3,1.5,.5,1)}\n[role=\"menu\"]{transform-origin:top right;animation:menuIn .18s ease-out both}\n.sheet{animation:sheetUp .34s cubic-bezier(.2,.9,.3,1) both}.scrim{animation:fadeIn .25s ease both}.fsheet{animation:menuIn .22s ease-out both}\n.bar{transition:width .55s cubic-bezier(.2,.8,.2,1)}.tc-bar>span,.grow{transform-origin:left center;animation:grow .7s cubic-bezier(.2,.8,.2,1) both;animation-delay:calc(min(var(--i,0),8) * 45ms + .15s)}\n.mp{transition:fill .45s ease,opacity .12s ease}\n.sel-line{stroke-dasharray:1;stroke-dashoffset:0}.drawA{animation:drawA .7s cubic-bezier(.3,.7,.2,1) both}.drawB{animation:drawB .7s cubic-bezier(.3,.7,.2,1) both}\n.swapA .cal-chip{animation:chipA .35s ease both}.swapB .cal-chip{animation:chipB .35s ease both}.cal-cell{transition:background-color .15s ease,box-shadow .2s ease}.today{animation:ring 1.4s .6s ease-out 2}\nmark.hl{background:linear-gradient(#FCE7A8,#FCE7A8) no-repeat 0 0/0% 100%;animation:mark .6s .3s cubic-bezier(.2,.8,.2,1) forwards}\n.knob{transition:transform .22s cubic-bezier(.3,1.5,.5,1)}.track{transition:background-color .2s ease}\n.lp{position:relative;overflow:hidden}.lp::after{content:\"\";position:absolute;left:0;right:0;bottom:0;height:3px;background:#F5B83D;transform:scaleX(0);transform-origin:left}.lp:active::after{transform:scaleX(1);transition:transform .45s linear}\n.obar{transition:background-color .35s ease}\n@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:.01ms!important;animation-delay:0s!important;animation-iteration-count:1!important;transition-duration:.01ms!important}}\n@media (max-width:640px){\n.hdr-in{padding:10px 16px!important;gap:8px!important}.hdr-logo{margin-right:auto}.hdr-word{font-size:27px!important}.hdr-search{display:none!important}.hdr-sample{order:1;font-size:11px!important;padding:3px 8px!important}.hdr-sbtn{order:2;display:grid!important}.hdr-sign{order:3;padding:12px 14px!important;font-size:13px!important;gap:6px!important}.fol-t{display:none}\n.fsheet{animation-name:sheetUp!important}.hdr-nav{order:9;flex-basis:100%;display:grid!important;grid-template-columns:repeat(5,minmax(0,1fr));gap:2px!important;font-size:13px!important}.hdr-nav a{padding:12px 0!important;text-align:center}.nav-x{display:none}.nav-more{display:block!important}\n.pg{padding-left:16px!important;padding-right:16px!important}.pt{padding-top:20px!important}.cols{gap:24px!important;margin-top:24px!important}.rail-l,.rail-r{max-width:none!important;flex-basis:100%!important}.h2{font-size:30px!important}\n.seg{width:100%;box-sizing:border-box}.seg button{flex:1;padding:0 6px!important}.hero-ph{min-height:210px!important;flex-basis:100%!important}\n.frail{flex-wrap:nowrap;overflow-x:auto;margin:0 -16px;padding:0 16px 4px;scrollbar-width:none}.frail::-webkit-scrollbar{display:none}.frail>*{flex:none}.toast{left:16px!important;right:16px!important;transform:none!important;bottom:16px!important}\n.lcard{padding:14px!important;gap:12px!important;border-radius:16px!important}.lc-t{font-size:21px!important}.lc-s{font-size:13.5px!important;display:-webkit-box!important;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}.lc-ph{width:72px!important;height:72px!important;align-self:flex-start!important;border-radius:12px!important}.lc-id,.lc-cov{display:none}.foot{padding-top:28px!important;padding-bottom:32px!important;gap:24px!important}\n.fsheet{left:0!important;right:0;top:auto!important;bottom:0;transform:none!important;width:100%!important;max-height:90vh!important;border-radius:22px 22px 0 0!important;padding:18px 16px 22px!important}.h1-place{font-size:60px!important}.lead2{font-size:15px!important}.stats{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:8px!important}.stat{padding:12px 14px!important;display:grid!important;grid-template-columns:auto 1fr;column-gap:10px;align-items:center}.stat>div:last-child{grid-column:1/-1;margin-top:4px!important}.stat-n{font-size:34px!important;margin-top:0!important}.stat-n span{font-size:18px!important}.stat svg,.stat .ic{width:20px!important;height:20px!important}\n.cities{padding:4px 12px 12px!important;grid-template-columns:repeat(2,minmax(0,1fr))!important}.bar{grid-template-columns:132px minmax(0,1fr) 30px!important;gap:10px!important}.latest-row{flex-wrap:nowrap!important}.latest-t{flex:1 1 0!important}.latest-h{font-size:20px!important}\n}\n";

class PlacePage extends DCLogic {
  constructor(props) {
    super(props);
    const demo = props.demo === 'sheet';
    this.state = { data: this.loadStore(), open: { dekalb: true }, why: false, toast: null, sheet: demo, draft: { scope: 'applies', topics: [], alerts: 'passed' } };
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
    const o = this.state.open;
    const C = [
      { key: 'dekalb', name: 'DeKalb County', note: 'Tracked · 6 cities', count: 19, tracked: true, cities: [['Decatur', 8, '#decatur'], ['Tucker', 5, '#tucker'], ['Brookhaven', 6, '#brookhaven'], ['Dunwoody', 4, '#dunwoody'], ['Chamblee', 3, '#chamblee'], ['Doraville', 2, '#doraville']] },
      { key: 'fulton', name: 'Fulton County', note: 'Tracked · 2 cities', count: 24, tracked: true, cities: [['Atlanta', 31, '#atlanta'], ['Sandy Springs', 9, '#sandy']] },
      { key: 'cobb', name: 'Cobb County', note: 'Tracked · 1 city', count: 15, tracked: true, cities: [['Marietta', 7, '#marietta']] },
      { key: 'gwinnett', name: 'Gwinnett County', note: 'Coming soon', tracked: false },
      { key: 'chatham', name: 'Chatham County', note: 'Coming soon', tracked: false },
      { key: 'athens', name: 'Athens-Clarke County', note: 'Consolidated city-county · coming soon', tracked: false }
    ];
    const counties = C.map((c, i) => {
      const isOpen = !!o[c.key];
      return { name: c.name, note: c.note, count: c.count, tracked: c.tracked, untracked: !c.tracked, open: isOpen, exp: isOpen ? 'true' : 'false', rot: isOpen ? '180deg' : '0deg', rowBg: isOpen ? '#FFFBF0' : '#FFFFFF', topBorder: i === 0 ? '0' : '1px solid #EFEEE9', cities: (c.cities || []).map(([name, count, href]) => ({ name, count, href })), toggle: () => this.setState({ open: { ...this.state.open, [c.key]: !this.state.open[c.key] } }) };
    });
    const TOP = [['Housing', 'housing', 64], ['Taxes', 'taxes', 58], ['Transportation', 'transportation', 47], ['Public safety', 'safety', 41], ['Health', 'health', 38], ['Education', 'education', 33]];
    const bars = TOP.map(([name, icon, n], i) => ({ name, icon, n, pct: Math.round((n / 64) * 100) + '%', fill: i < 2 ? '#0B7F72' : '#7CC4BA' }));
    const latest = [
      { where: 'County · DeKalb', icon: 'county', solid: '#F5B83D', ink: '#16181D', deep: '#7A5306', title: 'Tree canopy replanting fee update', when: 'Nov 25' },
      { where: 'City · Tucker', icon: 'city', solid: '#C93A6E', ink: '#FFFFFF', deep: '#A02A58', title: 'Sidewalk dining permits move online', when: 'Nov 24' },
      { where: 'City · Decatur', icon: 'city', solid: '#C93A6E', ink: '#FFFFFF', deep: '#A02A58', title: 'Accessory dwelling units allowed by right', when: 'Nov 18' },
      { where: 'State · Georgia', icon: 'state', solid: '#0B7F72', ink: '#FFFFFF', deep: '#0A6B60', title: 'School supply sales tax holiday', when: 'May 6' }
    ];
    const dots = { 1: ['#0E9384', '#E0A21B', '#D6457A'], 15: ['#E0A21B'] };
    const days = [];
    for (let i = 0; i < 36; i++) {
      const n = i - 4;
      const real = n >= 1 && n <= 31;
      const ds = real && dots[n] ? dots[n].map((hue) => ({ hue })) : [];
      days.push({ n: real ? n : '', dots: ds, bg: n === 1 ? '#FCF1D6' : (real && ds.length ? '#F3F1EA' : 'transparent'), fg: real ? '#16181D' : 'transparent' });
    }
    const follows = this.state.data.follows;
    const gaF = follows.find((f) => f.id === 'p-ga');
    const dr = this.state.draft;
    const setDraft = (patch) => this.setState({ draft: { ...this.state.draft, ...patch } });
    const SO = [['applies', 'Laws that apply in Georgia', 'State laws plus federal laws'], ['only', 'Only Georgia’s own laws', 'Laws passed by the General Assembly'], ['inside', 'Georgia and everything inside it', 'State laws plus every tracked county and city']];
    const scopeOpts = SO.map(([k, title, desc]) => { const on = dr.scope === k; return { title, desc, checked: on ? 'true' : 'false', border: on ? '2px solid #0B7F72' : '1px solid #E7E6E1', bg: on ? '#E3F4F2' : '#FFFFFF', dot: on ? '6px solid #0B7F72' : '2px solid #C9C7BF', pick: () => setDraft({ scope: k }) }; });
    const TOPS = [['All topics', null], ['Housing', 'housing'], ['Taxes', 'taxes'], ['Transportation', 'transportation'], ['Health', 'health'], ['Education', 'education'], ['Public safety', 'safety']];
    const topicOpts = TOPS.map(([name, icon]) => { const on = icon === null ? dr.topics.length === 0 : dr.topics.includes(name); return { name, icon: icon || 'state', pressed: on ? 'true' : 'false', border: on ? '#16181D' : '#E7E6E1', bg: on ? '#16181D' : '#FFFFFF', fg: on ? '#FFFFFF' : '#16181D', pick: () => { if (icon === null) return setDraft({ topics: [] }); const t = this.state.draft.topics; setDraft({ topics: t.includes(name) ? t.filter((x) => x !== name) : t.concat([name]) }); } }; });
    const AO = [['feed', 'In feed only'], ['passed', 'When passed'], ['effect', 'When in effect']];
    const alertOpts = AO.map(([k, label]) => { const on = dr.alerts === k; return { label, checked: on ? 'true' : 'false', border: on ? '#E7E6E1' : 'transparent', bg: on ? '#FFFFFF' : 'transparent', fg: on ? '#16181D' : '#6B7080', pick: () => setDraft({ alerts: k }) }; });
    return {
      followCount: follows.length,
      gaFollowing: !!gaF,
      gaNotFollowing: !gaF,
      gfLabel: gaF ? 'Following Georgia' : 'Follow Georgia',
      gfBg: gaF ? '#FFFFFF' : '#F5B83D',
      gfFg: gaF ? '#0A6B60' : '#16181D',
      openSheet: () => this.setState({ sheet: true, draft: gaF ? { scope: gaF.scope, topics: (gaF.topics || []).slice(), alerts: gaF.alerts } : { scope: 'applies', topics: [], alerts: 'passed' } }),
      closeSheet: () => this.setState({ sheet: false }),
      sheetOpen: !!this.state.sheet,
      sheetTitle: gaF ? 'Following Georgia' : 'Follow Georgia',
      saveLabel: gaF ? 'Save' : 'Follow',
      scopeOpts,
      topicOpts,
      alertOpts,
      saveSheet: () => { const dd = this.state.draft; this.change(gaF ? 'Updated Georgia' : 'Following Georgia', (n) => { n.follows = n.follows.filter((f) => f.id !== 'p-ga'); n.follows.push({ id: 'p-ga', kind: 'place', pk: 'ga', name: 'Georgia', level: 'State', scope: dd.scope, topics: dd.topics.slice(), alerts: dd.alerts }); }); },
      unfollowGa: () => this.change('Unfollowed Georgia', (n) => { n.follows = n.follows.filter((f) => f.id !== 'p-ga'); }),
      hasToast: !!this.state.toast,
      toastText: this.state.toast ? this.state.toast.text : '',
      undo: () => this.undoChange(),
      counties,
      bars,
      latest,
      days,
      whyOpen: this.state.why,
      whyExp: this.state.why ? 'true' : 'false',
      whyRot: this.state.why ? '180deg' : '0deg',
      toggleWhy: () => this.setState({ why: !this.state.why })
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
<a href="/place" style={{padding: "8px 14px", borderRadius: "999px", background: "#16181D", color: "#FFFFFF"}}>Explore</a>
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
<section style={{background: "#0B7F72", color: "#FFFFFF"}}><div className="pg pt" style={{maxWidth: "1280px", margin: "0 auto", padding: "28px 32px 36px", boxSizing: "border-box", display: "flex", flexWrap: "wrap", gap: "32px", alignItems: "stretch"}}><div style={{flex: "999 1 520px", display: "flex", flexDirection: "column", gap: "14px"}}><nav aria-label="Breadcrumb" style={{display: "flex", gap: "8px", fontSize: "13px", color: "#CDEBE6"}}><a href="/" style={{color: "#CDEBE6"}}>United States</a>
<span aria-hidden="true">/</span>
<span style={{color: "#FFFFFF", fontWeight: "500"}}>Georgia</span></nav>
{' '}
<span style={{alignSelf: "flex-start", display: "inline-flex", alignItems: "center", gap: "6px", padding: "5px 12px", borderRadius: "999px", background: "#FFFFFF", color: "#0A6B60", fontSize: "12px", fontWeight: "600"}}><span className="ic i-state" style={{width: "14px", height: "14px"}} />
State</span>
{' '}
<h1 className="h1-place" style={{margin: "0", fontFamily: "'Instrument Serif', serif", fontWeight: "400", fontSize: "96px", lineHeight: "0.9", letterSpacing: "-0.02em"}}>Georgia</h1>
{' '}
<p className="lead2" style={{margin: "0", fontSize: "17px", color: "#E3F4F2"}}>General Assembly · 159 counties · showing the state and everything inside it</p>
{' '}
<div style={{display: "flex", flexWrap: "wrap", alignItems: "center", gap: "12px", marginTop: "auto"}}><div className="seg" role="group" aria-label="Scope" style={{display: "flex", gap: "2px", padding: "4px", background: "#096A5F", borderRadius: "999px"}}><button aria-pressed="false" style={{height: "36px", padding: "0 16px", borderRadius: "999px", border: "0", background: "transparent", color: "#E3F4F2", fontSize: "14px", fontWeight: "500"}}>Applies here</button>
{' '}
<button aria-pressed="false" style={{height: "36px", padding: "0 16px", borderRadius: "999px", border: "0", background: "transparent", color: "#E3F4F2", fontSize: "14px", fontWeight: "500"}}>Only here</button>
{' '}
<button aria-pressed="true" style={{height: "36px", padding: "0 16px", borderRadius: "999px", border: "0", background: "#FFFFFF", color: "#0A6B60", fontSize: "14px", fontWeight: "600"}}>Inside</button></div>
{' '}
<button onClick={v.openSheet} aria-haspopup="dialog" style={{height: "44px", padding: "0 20px", display: "inline-flex", alignItems: "center", gap: "8px", borderRadius: "999px", border: "0", background: v.gfBg, color: v.gfFg, fontSize: "14px", fontWeight: "600"}}>{(v.gaFollowing) ? (<>
<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12l5 5 9-10" /></svg>
</>) : null}
{(v.gaNotFollowing) ? (<>
<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>
</>) : null}
{v.gfLabel}</button></div></div>
{' '}
<div className="ph hero-ph ph-georgia" role="img" aria-label="Downtown Atlanta skyline" style={{flex: "1 1 380px", minHeight: "320px", borderRadius: "20px"}} /></div></section>
{' '}
<main className="pg" style={{maxWidth: "1280px", margin: "0 auto", padding: "24px 32px 80px", boxSizing: "border-box"}}><div className="stats" style={{display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "12px"}}><div className="stat" style={{background: "#E3F4F2", borderRadius: "16px", padding: "20px", color: "#0A6B60"}}><span className="ic i-state" style={{width: "24px", height: "24px"}} />
{' '}
<div className="stat-n" style={{marginTop: "10px", fontFamily: "'Instrument Serif', serif", fontSize: "52px", lineHeight: "1", color: "#16181D"}}>418</div>
{' '}
<div style={{marginTop: "6px", fontSize: "13px", fontWeight: "500"}}>passed in 2026, all levels</div></div>
{' '}
<div className="stat" style={{background: "#16181D", borderRadius: "16px", padding: "20px", color: "#FFFFFF"}}><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#F5B83D" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><rect x="4" y="5" width="16" height="15" rx="2" />
<path d="M4 10h16M9 3v4M15 3v4" /></svg>
{' '}
<div className="stat-n" style={{marginTop: "10px", fontFamily: "'Instrument Serif', serif", fontSize: "52px", lineHeight: "1"}}>37</div>
{' '}
<div style={{marginTop: "6px", fontSize: "13px", fontWeight: "500", color: "#F5B83D"}}>take effect Jan 1, in 34 days</div></div>
{' '}
<div className="stat" style={{background: "#FCF1D6", borderRadius: "16px", padding: "20px", color: "#7A5306"}}><span className="ic i-county" style={{width: "24px", height: "24px"}} />
{' '}
<div className="stat-n" style={{marginTop: "10px", fontFamily: "'Instrument Serif', serif", fontSize: "52px", lineHeight: "1", color: "#16181D"}}>3{' '}
<span style={{fontSize: "26px", color: "#7A5306"}}>of 159</span></div>
{' '}
<div style={{marginTop: "6px", fontSize: "13px", fontWeight: "500"}}>counties tracked, pilot metro</div></div>
{' '}
<div className="stat" style={{background: "#FBE8EF", borderRadius: "16px", padding: "20px", color: "#A02A58"}}><span className="ic i-city" style={{width: "24px", height: "24px"}} />
{' '}
<div className="stat-n" style={{marginTop: "10px", fontFamily: "'Instrument Serif', serif", fontSize: "52px", lineHeight: "1", color: "#16181D"}}>9</div>
{' '}
<div style={{marginTop: "6px", fontSize: "13px", fontWeight: "500"}}>cities tracked inside them</div></div></div>
{' '}
<div className="cols" style={{display: "flex", flexWrap: "wrap", gap: "40px", marginTop: "40px", alignItems: "flex-start"}}><div style={{flex: "999 1 560px", minWidth: "0", display: "flex", flexDirection: "column", gap: "44px"}}><section><div style={{display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "12px", marginBottom: "14px"}}><h2 className="h2" style={{margin: "0", fontFamily: "'Instrument Serif', serif", fontWeight: "400", fontSize: "36px"}}>Inside Georgia</h2>
{' '}
<div style={{display: "flex", alignItems: "center", gap: "8px", height: "40px", padding: "0 14px", border: "1px solid #E7E6E1", borderRadius: "999px", background: "#FFFFFF", position: "relative"}}><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6B7080" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7" />
<path d="M20 20l-3.5-3.5" /></svg>
{' '}
<label htmlFor="pf" style={{position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)"}}>Find a county or city</label>
{' '}
<input id="pf" placeholder="Find a county or city" style={{width: "180px", border: "0", outline: "none", background: "transparent", fontSize: "14px"}} /></div></div>
{' '}
<div style={{background: "#FFFFFF", border: "1px solid #E7E6E1", borderRadius: "16px", overflow: "hidden"}}>{(v.counties || []).map((c, i1) => (<React.Fragment key={i1}>
<div style={{borderTop: c?.topBorder}}>{(c?.tracked) ? (<>
<button onClick={c?.toggle} aria-expanded={c?.exp} style={{width: "100%", minHeight: "60px", padding: "10px 18px", border: "0", background: c?.rowBg, display: "flex", alignItems: "center", gap: "14px", textAlign: "left", color: "#16181D"}}><span style={{width: "36px", height: "36px", flex: "none", borderRadius: "10px", background: "#F5B83D", color: "#16181D", display: "grid", placeItems: "center"}}><span className="ic i-county" style={{width: "20px", height: "20px"}} /></span>
{' '}
<span style={{flex: "1", minWidth: "0"}}><span style={{display: "block", fontSize: "16px", fontWeight: "600"}}>{c?.name}</span>
<span style={{display: "block", marginTop: "2px", fontSize: "12px", color: "#6B7080"}}>{c?.note}</span></span>
{' '}
<span style={{fontFamily: "'JetBrains Mono', monospace", fontSize: "13px"}}>{c?.count} laws</span>
{' '}
<svg className="chev" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6B7080" strokeWidth="2" strokeLinecap="round" aria-hidden="true" style={{transform: `rotate(${c?.rot ?? ""})`}}><path d="M6 9l6 6 6-6" /></svg></button>
{' '}
{(c?.open) ? (<>
<div className="cities" style={{padding: "4px 18px 14px 68px", background: c?.rowBg, display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", gap: "8px"}}>{(c?.cities || []).map((t, i2) => (<React.Fragment key={i2}>
<a href={t?.href} style={{display: "flex", alignItems: "center", gap: "10px", padding: "10px 12px", borderRadius: "12px", background: "#FFFFFF", border: "1px solid #F2D3DF"}}><span style={{width: "24px", height: "24px", flex: "none", borderRadius: "7px", background: "#C93A6E", color: "#FFFFFF", display: "grid", placeItems: "center"}}><span className="ic i-city" style={{width: "14px", height: "14px"}} /></span>
{' '}
<span style={{flex: "1", fontSize: "14px", fontWeight: "500"}}>{t?.name}</span>
{' '}
<span style={{fontFamily: "'JetBrains Mono', monospace", fontSize: "12px", color: "#A02A58"}}>{t?.count}</span></a>
</React.Fragment>))}</div>
</>) : null}
</>) : null}
{' '}
{(c?.untracked) ? (<>
<div style={{minHeight: "60px", padding: "10px 18px", display: "flex", alignItems: "center", gap: "14px", color: "#6B7080"}}><span style={{width: "36px", height: "36px", flex: "none", borderRadius: "10px", background: "#F3F1EA", display: "grid", placeItems: "center"}}><span className="ic i-county" style={{width: "20px", height: "20px"}} /></span>
{' '}
<span style={{flex: "1"}}><span style={{display: "block", fontSize: "16px", fontWeight: "500", color: "#16181D"}}>{c?.name}</span>
<span style={{display: "block", marginTop: "2px", fontSize: "12px"}}>{c?.note}</span></span>
{' '}
<a href="#request" style={{fontSize: "13px", fontWeight: "600", color: "#3E3EA8"}}>Request</a></div>
</>) : null}</div>
</React.Fragment>))}</div>
{' '}
<a href="#all" style={{display: "inline-block", marginTop: "12px", fontSize: "14px", fontWeight: "600", color: "#3E3EA8"}}>All 159 counties</a></section>
{' '}
<section id="topics"><h2 className="h2" style={{margin: "0 0 4px", fontFamily: "'Instrument Serif', serif", fontWeight: "400", fontSize: "36px"}}>Housing and taxes led 2026</h2>
{' '}
<p style={{margin: "0 0 18px", fontSize: "14px", color: "#6B7080"}}>Laws passed in 2026 by topic, all levels inside Georgia</p>
{' '}
<div style={{display: "flex", flexDirection: "column", gap: "10px"}}>{(v.bars || []).map((b, i3) => (<React.Fragment key={i3}>
<a className="bar" href="#topic" style={{display: "grid", gridTemplateColumns: "170px minmax(0, 1fr) 44px", alignItems: "center", gap: "14px", fontSize: "14px"}}><span style={{display: "flex", alignItems: "center", gap: "10px"}}><span style={{width: "30px", height: "30px", flex: "none", borderRadius: "9px", background: "#E3F4F2", color: "#0A6B60", display: "grid", placeItems: "center"}}><span className={`ic i-${b?.icon ?? ""}`} style={{width: "17px", height: "17px"}} /></span>
{b?.name}</span>
{' '}
<span style={{height: "24px", background: "#EFEEE9", borderRadius: "7px", overflow: "hidden"}}><span style={{display: "block", height: "100%", width: b?.pct, background: b?.fill, borderRadius: "7px"}} /></span>
{' '}
<span style={{fontFamily: "'JetBrains Mono', monospace", fontSize: "13px", textAlign: "right"}}>{b?.n}</span></a>
</React.Fragment>))}</div></section>
{' '}
<section><div style={{display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "12px", marginBottom: "8px"}}><h2 className="h2" style={{margin: "0", fontFamily: "'Instrument Serif', serif", fontWeight: "400", fontSize: "36px"}}>Latest inside Georgia</h2>
{' '}
<a href="/" style={{fontSize: "14px", fontWeight: "600", color: "#3E3EA8"}}>Open in feed</a></div>
{' '}
<div style={{display: "flex", flexDirection: "column"}}>{(v.latest || []).map((l, i4) => (<React.Fragment key={i4}>
<a className="latest-row" href="/law" style={{display: "flex", flexWrap: "wrap", alignItems: "center", gap: "8px 16px", padding: "14px 0", borderTop: "1px solid #E7E6E1"}}><span style={{width: "40px", height: "40px", flex: "none", borderRadius: "12px", background: l?.solid, color: l?.ink, display: "grid", placeItems: "center"}}><span className={`ic i-${l?.icon ?? ""}`} style={{width: "22px", height: "22px"}} /></span>
{' '}
<span className="latest-t" style={{flex: "1 1 300px", minWidth: "0"}}><span style={{display: "block", fontSize: "12px", fontWeight: "600", color: l?.deep}}>{l?.where}</span>
<span className="latest-h" style={{display: "block", marginTop: "2px", fontFamily: "'Instrument Serif', serif", fontSize: "23px", lineHeight: "1.2"}}>{l?.title}</span></span>
{' '}
<span style={{fontFamily: "'JetBrains Mono', monospace", fontSize: "12px", color: "#6B7080"}}>{l?.when}</span></a>
</React.Fragment>))}</div></section></div>
{' '}
<aside className="rail-r" style={{flex: "1 1 300px", maxWidth: "360px", display: "flex", flexDirection: "column", gap: "16px"}}><section id="calendar" style={{background: "#FFFFFF", border: "1px solid #E7E6E1", borderRadius: "16px", padding: "20px"}}><div style={{display: "flex", justifyContent: "space-between", alignItems: "baseline"}}><h2 style={{margin: "0", fontFamily: "'Instrument Serif', serif", fontWeight: "400", fontSize: "26px"}}>January 2027</h2>
{' '}
<span style={{fontSize: "12px", color: "#6B7080"}}>Takes effect</span></div>
{' '}
<div style={{display: "grid", gridTemplateColumns: "repeat(7, minmax(0, 1fr))", gap: "4px", marginTop: "14px", fontSize: "11px", color: "#6B7080", textAlign: "center"}}><span>S</span>
<span>M</span>
<span>T</span>
<span>W</span>
<span>T</span>
<span>F</span>
<span>S</span></div>
{' '}
<div style={{display: "grid", gridTemplateColumns: "repeat(7, minmax(0, 1fr))", gap: "4px", marginTop: "6px"}}>{(v.days || []).map((d, i5) => (<React.Fragment key={i5}>
<div style={{height: "40px", borderRadius: "9px", background: d?.bg, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "3px", fontFamily: "'JetBrains Mono', monospace", fontSize: "12px", color: d?.fg}}><span>{d?.n}</span>
{' '}
<span style={{display: "flex", gap: "2px", height: "5px"}}>{(d?.dots || []).map((c, i6) => (<React.Fragment key={i6}>
<span style={{width: "5px", height: "5px", borderRadius: "50%", background: c?.hue}} />
</React.Fragment>))}</span></div>
</React.Fragment>))}</div>
{' '}
<p style={{margin: "14px 0 0", fontSize: "13px", color: "#6B7080", lineHeight: "1.5"}}>37 laws take effect Jan 1: state, DeKalb County and Decatur.</p></section>
{' '}
<section style={{background: "#FFFFFF", border: "1px solid #E7E6E1", borderRadius: "16px", padding: "20px"}}><h2 style={{margin: "0 0 10px", fontSize: "12px", fontWeight: "600", letterSpacing: "0.08em", textTransform: "uppercase", color: "#6B7080"}}>Local coverage</h2>
{' '}
<p style={{margin: "0", fontSize: "14px", lineHeight: "1.5"}}>County and city laws come from each council's own records. Untracked places show state and federal laws only.</p>
{' '}
<button onClick={v.toggleWhy} aria-expanded={v.whyExp} style={{width: "100%", marginTop: "10px", minHeight: "40px", padding: "0", border: "0", borderTop: "1px solid #EFEEE9", background: "none", display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: "13px", fontWeight: "500", color: "#16181D"}}>Why some places say coming soon
<svg className="chev" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6B7080" strokeWidth="2" strokeLinecap="round" aria-hidden="true" style={{transform: `rotate(${v.whyRot ?? ""})`}}><path d="M6 9l6 6 6-6" /></svg></button>
{' '}
{(v.whyOpen) ? (<>
<p style={{margin: "0 0 6px", fontSize: "13px", lineHeight: "1.55", color: "#3D404A"}}>Each council publishes its records differently. A place goes live once its records can be read reliably and checked against the official minutes.</p>
</>) : null}
{' '}
<a href="#request" style={{marginTop: "10px", height: "44px", display: "grid", placeItems: "center", borderRadius: "999px", background: "#0B7F72", color: "#FFFFFF", fontSize: "14px", fontWeight: "600"}}>Request your city</a></section></aside></div></main>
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
{(v.sheetOpen) ? (<>
<button onClick={v.closeSheet} aria-label="Close" style={{position: "fixed", inset: "0", zIndex: "20", border: "0", background: "rgba(22, 24, 29, 0.45)"}} />
{' '}
<div className="fsheet" role="dialog" aria-modal="true" aria-label={v.sheetTitle} style={{position: "fixed", zIndex: "21", left: "50%", top: "50%", transform: "translate(-50%, -50%)", width: "min(560px, calc(100vw - 32px))", maxHeight: "calc(100vh - 48px)", overflowY: "auto", boxSizing: "border-box", padding: "24px", borderRadius: "22px", background: "#FFFFFF", boxShadow: "0 24px 60px rgba(22, 24, 29, 0.3)", display: "flex", flexDirection: "column", gap: "18px"}}><div style={{display: "flex", alignItems: "center", gap: "12px"}}><span style={{width: "44px", height: "44px", flex: "none", borderRadius: "12px", background: "#0B7F72", color: "#FFFFFF", display: "grid", placeItems: "center"}}><span className="ic i-state" style={{width: "24px", height: "24px"}} /></span>
{' '}
<div style={{flex: "1"}}><h2 style={{margin: "0", fontFamily: "'Instrument Serif', serif", fontWeight: "400", fontSize: "30px", lineHeight: "1.05"}}>{v.sheetTitle}</h2>
{' '}
<p style={{margin: "2px 0 0", fontSize: "13px", color: "#6B7080"}}>Saved on this device only</p></div>
{' '}
<button onClick={v.closeSheet} aria-label="Close" style={{width: "44px", height: "44px", border: "0", borderRadius: "999px", background: "#F3F1EA", display: "grid", placeItems: "center"}}><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#16181D" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg></button></div>
{' '}
<fieldset style={{margin: "0", padding: "0", border: "0", display: "flex", flexDirection: "column", gap: "8px"}}><legend style={{padding: "0 0 8px", fontSize: "12px", fontWeight: "600", letterSpacing: "0.08em", textTransform: "uppercase", color: "#6B7080"}}>What to include</legend>
{' '}
{(v.scopeOpts || []).map((o, i7) => (<React.Fragment key={i7}>
<button role="radio" aria-checked={o?.checked} onClick={o?.pick} style={{display: "flex", alignItems: "center", gap: "12px", padding: "12px 14px", borderRadius: "14px", border: o?.border, background: o?.bg, textAlign: "left", color: "#16181D"}}><span style={{width: "18px", height: "18px", flex: "none", boxSizing: "border-box", borderRadius: "50%", border: o?.dot}} />
{' '}
<span><span style={{display: "block", fontSize: "15px", fontWeight: "600"}}>{o?.title}</span>
<span style={{display: "block", marginTop: "2px", fontSize: "13px", color: "#6B7080"}}>{o?.desc}</span></span></button>
</React.Fragment>))}</fieldset>
{' '}
<fieldset style={{margin: "0", padding: "0", border: "0"}}><legend style={{padding: "0 0 8px", fontSize: "12px", fontWeight: "600", letterSpacing: "0.08em", textTransform: "uppercase", color: "#6B7080"}}>Topics</legend>
{' '}
<div style={{display: "flex", flexWrap: "wrap", gap: "6px"}}>{(v.topicOpts || []).map((t, i8) => (<React.Fragment key={i8}>
<button onClick={t?.pick} aria-pressed={t?.pressed} style={{display: "inline-flex", alignItems: "center", gap: "6px", height: "36px", padding: "0 12px 0 10px", borderRadius: "999px", border: `1px solid ${t?.border ?? ""}`, background: t?.bg, color: t?.fg, fontSize: "13px", fontWeight: "500"}}><span className={`ic i-${t?.icon ?? ""}`} style={{width: "14px", height: "14px"}} />
{t?.name}</button>
</React.Fragment>))}</div></fieldset>
{' '}
<fieldset style={{margin: "0", padding: "0", border: "0"}}><legend style={{padding: "0 0 8px", fontSize: "12px", fontWeight: "600", letterSpacing: "0.08em", textTransform: "uppercase", color: "#6B7080"}}>Alerts</legend>
{' '}
<div className="seg" role="radiogroup" aria-label="Alerts" style={{display: "flex", gap: "2px", padding: "4px", background: "#EFEEE9", borderRadius: "999px"}}>{(v.alertOpts || []).map((a, i9) => (<React.Fragment key={i9}>
<button role="radio" aria-checked={a?.checked} onClick={a?.pick} style={{flex: "1", height: "36px", padding: "0 10px", borderRadius: "999px", border: `1px solid ${a?.border ?? ""}`, background: a?.bg, color: a?.fg, fontSize: "13px", fontWeight: "500"}}>{a?.label}</button>
</React.Fragment>))}</div></fieldset>
{' '}
<div style={{display: "flex", flexWrap: "wrap", alignItems: "center", gap: "8px", paddingTop: "4px", borderTop: "1px solid #EFEEE9"}}>{(v.gaFollowing) ? (<>
<button onClick={v.unfollowGa} style={{height: "44px", padding: "0 12px", border: "0", background: "none", color: "#A02A58", fontSize: "14px", fontWeight: "600"}}>Unfollow</button>
</>) : null}
{' '}
<span style={{flex: "1"}} />
{' '}
<button onClick={v.closeSheet} style={{height: "44px", padding: "0 18px", border: "1px solid #E7E6E1", borderRadius: "999px", background: "#FFFFFF", fontSize: "14px", fontWeight: "600"}}>Cancel</button>
{' '}
<button onClick={v.saveSheet} style={{height: "44px", padding: "0 22px", border: "0", borderRadius: "999px", background: "#0B7F72", color: "#FFFFFF", fontSize: "14px", fontWeight: "600"}}>{v.saveLabel}</button></div></div>
</>) : null}
{' '}
{(v.hasToast) ? (<>
<div className="toast" role="status" style={{position: "fixed", left: "50%", bottom: "24px", transform: "translateX(-50%)", zIndex: "30", display: "flex", alignItems: "center", gap: "12px", padding: "6px 6px 6px 18px", borderRadius: "999px", background: "#16181D", color: "#FFFFFF", fontSize: "14px", boxShadow: "0 8px 24px rgba(22, 24, 29, 0.25)"}}><span style={{flex: "1", minWidth: "0", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap"}}>{v.toastText}</span>
{' '}
<button onClick={v.undo} style={{height: "40px", padding: "0 16px", border: "0", borderRadius: "999px", background: "#F5B83D", color: "#16181D", fontSize: "14px", fontWeight: "600"}}>Undo</button></div>
</>) : null}</div>
</>);
  }
}

export default PlacePage;
