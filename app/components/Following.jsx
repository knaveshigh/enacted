'use client';
/* Generated from the mockup's Following.dc.html by convert.mjs. Edit the mockup template, then regenerate. */
/* eslint-disable */
import React from 'react';
import { DCLogic } from '../lib/dc';

const CSS = "\nbody{margin:0;background:#FAFAF7}\na{color:#16181D;text-decoration:none}a:hover{color:#3E3EA8}\nbutton,input,select{font-family:inherit}button{cursor:pointer}\n.ic{display:inline-block;flex:none;width:18px;height:18px;background:currentColor;border-radius:50%;opacity:.35;-webkit-mask:center/contain no-repeat;mask:center/contain no-repeat}\n.ph{background:#E9E7E0 center/cover no-repeat}\n.i-nation{-webkit-mask-image:url(/assets/icons/nation.png);mask-image:url(/assets/icons/nation.png);opacity:1;border-radius:0}\n.i-state{-webkit-mask-image:url(/assets/icons/state.png);mask-image:url(/assets/icons/state.png);opacity:1;border-radius:0}\n.i-county{-webkit-mask-image:url(/assets/icons/county.png);mask-image:url(/assets/icons/county.png);opacity:1;border-radius:0}\n.i-city{-webkit-mask-image:url(/assets/icons/city.png);mask-image:url(/assets/icons/city.png);opacity:1;border-radius:0}\n.i-housing{-webkit-mask-image:url(/assets/icons/housing.png);mask-image:url(/assets/icons/housing.png);opacity:1;border-radius:0}\n.i-taxes{-webkit-mask-image:url(/assets/icons/taxes.png);mask-image:url(/assets/icons/taxes.png);opacity:1;border-radius:0}\n.i-transportation{-webkit-mask-image:url(/assets/icons/transportation.png);mask-image:url(/assets/icons/transportation.png);opacity:1;border-radius:0}\n.i-environment{-webkit-mask-image:url(/assets/icons/environment.png);mask-image:url(/assets/icons/environment.png);opacity:1;border-radius:0}\n.i-labor{-webkit-mask-image:url(/assets/icons/labor.png);mask-image:url(/assets/icons/labor.png);opacity:1;border-radius:0}\n.i-health{-webkit-mask-image:url(/assets/icons/health.png);mask-image:url(/assets/icons/health.png);opacity:1;border-radius:0}\n.i-infrastructure{-webkit-mask-image:url(/assets/icons/infrastructure.png);mask-image:url(/assets/icons/infrastructure.png);opacity:1;border-radius:0}\n.i-veterans{-webkit-mask-image:url(/assets/icons/veterans.png);mask-image:url(/assets/icons/veterans.png);opacity:1;border-radius:0}\n.i-business{-webkit-mask-image:url(/assets/icons/business.png);mask-image:url(/assets/icons/business.png);opacity:1;border-radius:0}\n.i-safety{-webkit-mask-image:url(/assets/icons/safety.png);mask-image:url(/assets/icons/safety.png);opacity:1;border-radius:0}\n.i-education{-webkit-mask-image:url(/assets/icons/education.png);mask-image:url(/assets/icons/education.png);opacity:1;border-radius:0}\n.i-renters{-webkit-mask-image:url(/assets/icons/renters.png);mask-image:url(/assets/icons/renters.png);opacity:1;border-radius:0}\n.i-builders{-webkit-mask-image:url(/assets/icons/builders.png);mask-image:url(/assets/icons/builders.png);opacity:1;border-radius:0}\n.ph-georgia{background-image:url(/assets/photos/georgia.jpg)}\n.ph-rural{background-image:url(/assets/photos/rural.jpg)}\n.ph-cottage{background-image:url(/assets/photos/cottage.jpg)}\n.ph-street{background-image:url(/assets/photos/street.jpg)}\n.ph-meeting{background-image:url(/assets/photos/meeting.jpg)}\n.i-law{-webkit-mask-image:url(/assets/icons/law.png);mask-image:url(/assets/icons/law.png);opacity:1;border-radius:0}\n.i-hide{-webkit-mask-image:url(/assets/icons/hide.png);mask-image:url(/assets/icons/hide.png);opacity:1;border-radius:0}\n.chev{transition:transform .2s ease}.tile{transition:transform .15s ease}.tile:hover{transform:translateY(-2px)}\n.frail{display:flex;flex-wrap:wrap;gap:8px}.mi:hover{background:#F3F1EA}\n/* Motion: small, purposeful, and off when the reader asks for reduced motion. */\n@keyframes rise{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}\n@keyframes pageIn{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}\n@keyframes dotIn{0%{opacity:0;transform:translateY(-7px) scale(.4)}70%{transform:translateY(1px) scale(1.15)}100%{opacity:1;transform:none}}\n@keyframes dotHop{0%,100%{transform:none}40%{transform:translateY(-5px)}}\n@keyframes popA{0%{transform:scale(1)}40%{transform:scale(1.35)}100%{transform:scale(1)}}\n@keyframes popB{0%{transform:scale(1)}40%{transform:scale(1.35)}100%{transform:scale(1)}}\n@keyframes toastIn{from{opacity:0;translate:0 18px}to{opacity:1;translate:0 0}}\n@keyframes accIn{from{opacity:0;transform:translateY(-5px)}to{opacity:1;transform:none}}\n@keyframes menuIn{from{opacity:0;transform:translateY(-4px) scale(.97)}to{opacity:1;transform:none}}\n@keyframes sheetUp{from{transform:translateY(100%)}to{transform:none}}\n@keyframes fadeIn{from{opacity:0}to{opacity:1}}\n@keyframes grow{from{transform:scaleX(0)}to{transform:none}}\n@keyframes mark{to{background-size:100% 100%}}\n@keyframes develop{from{filter:saturate(.15) brightness(1.08);transform:scale(1.035)}to{filter:none;transform:none}}\n@keyframes drawA{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}\n@keyframes drawB{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}\n@keyframes chipA{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:none}}\n@keyframes chipB{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:none}}\n@keyframes ring{0%{box-shadow:0 0 0 0 rgba(22,24,29,.35)}100%{box-shadow:0 0 0 9px rgba(22,24,29,0)}}\nmain{animation:pageIn .45s cubic-bezier(.2,.7,.2,1) backwards}\n.dots>span{animation:dotIn .5s cubic-bezier(.3,1.4,.5,1) both}.dots>span:nth-child(2){animation-delay:.07s}.dots>span:nth-child(3){animation-delay:.14s}.dots>span:nth-child(4){animation-delay:.21s}\na:hover>.dots>span,a:focus-visible>.dots>span{animation:dotHop .5s ease both}a:hover>.dots>span:nth-child(2){animation-delay:.06s}a:hover>.dots>span:nth-child(3){animation-delay:.12s}a:hover>.dots>span:nth-child(4){animation-delay:.18s}\n.fc{display:inline-block;animation:popA .45s cubic-bezier(.3,1.6,.5,1)}.fc1,.fc3,.fc5,.fc7,.fc9,.fc11,.fc13,.fc15,.fc17,.fc19,.fc21,.fc23,.fc25,.fc27,.fc29,.fc31,.fc33,.fc35,.fc37,.fc39,.fc41,.fc43,.fc45,.fc47,.fc49,.fc51,.fc53,.fc55,.fc57,.fc59,.fc61,.fc63,.fc65,.fc67,.fc69,.fc71,.fc73,.fc75,.fc77,.fc79{animation-name:popB}\nbutton{transition:background-color .18s ease,color .18s ease,border-color .18s ease,box-shadow .18s ease,transform .12s ease,opacity .18s ease}button:active{transform:scale(.97)}\n.lcard,.card,.tcard,.tile{animation:rise .5s cubic-bezier(.2,.7,.2,1) backwards;animation-delay:calc(min(var(--i,0),8) * 45ms)}\n.lcard,.card{transition:transform .2s ease,box-shadow .2s ease,border-color .2s ease}.lcard:hover,.card:hover{transform:translateY(-2px);box-shadow:0 12px 28px -16px rgba(22,24,29,.35);border-color:#D8D6CE!important}\n.lc-ph,.card .ph{transition:transform .6s cubic-bezier(.2,.7,.2,1)}.lcard:hover .lc-ph,.card:hover .ph{transform:scale(1.04)}\n.feat-ph{transition:transform 1.2s cubic-bezier(.2,.7,.2,1)}.feat:hover .feat-ph{transform:scale(1.04)}\n.hero-ph{animation:develop 1.2s cubic-bezier(.2,.7,.2,1) both}\n.toast{animation:toastIn .35s cubic-bezier(.2,.9,.3,1.25) both}\n[aria-expanded=\"true\"]+*{animation:accIn .28s cubic-bezier(.2,.7,.2,1) both}\n.chev{transition:transform .28s cubic-bezier(.3,1.5,.5,1)}\n[role=\"menu\"]{transform-origin:top right;animation:menuIn .18s ease-out both}\n.sheet{animation:sheetUp .34s cubic-bezier(.2,.9,.3,1) both}.scrim{animation:fadeIn .25s ease both}.fsheet{animation:menuIn .22s ease-out both}\n.bar{transition:width .55s cubic-bezier(.2,.8,.2,1)}.tc-bar>span,.grow{transform-origin:left center;animation:grow .7s cubic-bezier(.2,.8,.2,1) both;animation-delay:calc(min(var(--i,0),8) * 45ms + .15s)}\n.mp{transition:fill .45s ease,opacity .12s ease}\n.sel-line{stroke-dasharray:1;stroke-dashoffset:0}.drawA{animation:drawA .7s cubic-bezier(.3,.7,.2,1) both}.drawB{animation:drawB .7s cubic-bezier(.3,.7,.2,1) both}\n.swapA .cal-chip{animation:chipA .35s ease both}.swapB .cal-chip{animation:chipB .35s ease both}.cal-cell{transition:background-color .15s ease,box-shadow .2s ease}.today{animation:ring 1.4s .6s ease-out 2}\nmark.hl{background:linear-gradient(#FCE7A8,#FCE7A8) no-repeat 0 0/0% 100%;animation:mark .6s .3s cubic-bezier(.2,.8,.2,1) forwards}\n.knob{transition:transform .22s cubic-bezier(.3,1.5,.5,1)}.track{transition:background-color .2s ease}\n.lp{position:relative;overflow:hidden}.lp::after{content:\"\";position:absolute;left:0;right:0;bottom:0;height:3px;background:#F5B83D;transform:scaleX(0);transform-origin:left}.lp:active::after{transform:scaleX(1);transition:transform .45s linear}\n.obar{transition:background-color .35s ease}\n@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:.01ms!important;animation-delay:0s!important;animation-iteration-count:1!important;transition-duration:.01ms!important}}\n@media (max-width:640px){\n.hdr-in{padding:10px 16px!important;gap:8px!important}.hdr-logo{margin-right:auto}.hdr-word{font-size:27px!important}.hdr-search{display:none!important}.hdr-sample{order:1;font-size:11px!important;padding:3px 8px!important}.hdr-sbtn{order:2;display:grid!important}.hdr-sign{order:3;padding:12px 14px!important;font-size:13px!important;gap:6px!important}.fol-t{display:none}\n.fsheet{animation-name:sheetUp!important}.hdr-nav{order:9;flex-basis:100%;display:grid!important;grid-template-columns:repeat(5,minmax(0,1fr));gap:2px!important;font-size:13px!important}.hdr-nav a{padding:12px 0!important;text-align:center}.nav-x{display:none}.nav-more{display:block!important}\n.pg{padding-left:16px!important;padding-right:16px!important}.pt{padding-top:20px!important}.cols{gap:24px!important;margin-top:24px!important}.rail-l,.rail-r{max-width:none!important;flex-basis:100%!important}.h2{font-size:30px!important}\n.seg{width:100%;box-sizing:border-box}.seg button{flex:1;padding:0 6px!important}.hero-ph{min-height:210px!important;flex-basis:100%!important}\n.frail{flex-wrap:nowrap;overflow-x:auto;margin:0 -16px;padding:0 16px 4px;scrollbar-width:none}.frail::-webkit-scrollbar{display:none}.frail>*{flex:none}.toast{left:16px!important;right:16px!important;transform:none!important;bottom:16px!important}\n.lcard{padding:14px!important;gap:12px!important;border-radius:16px!important}.lc-t{font-size:21px!important}.lc-s{font-size:13.5px!important;display:-webkit-box!important;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}.lc-ph{width:72px!important;height:72px!important;align-self:flex-start!important;border-radius:12px!important}.lc-id,.lc-cov{display:none}.foot{padding-top:28px!important;padding-bottom:32px!important;gap:24px!important}\n.h1{font-size:38px!important}.frow{flex-wrap:wrap!important;padding:12px 14px!important;gap:10px 12px!important}.frow-main{flex:1 1 180px!important}.fctl{display:grid!important;grid-template-columns:1fr auto;gap:8px!important;width:100%;padding-left:36px;box-sizing:border-box}.fsel-a{grid-column:1/-1}.fctl select{width:100%;min-width:0}.priv{position:static!important}\n}\n";

class FollowingPage extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { data: this.loadStore(), open: { place: true, topic: true, law: true, muted: true }, sel: {}, panel: 'leave', qr: false, confirm: false, query: '', toast: null };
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
    const LV = {
      Nation: { solid: '#5B5BD6', ink: '#FFFFFF', icon: 'nation' }, State: { solid: '#0B7F72', ink: '#FFFFFF', icon: 'state' },
      County: { solid: '#F5B83D', ink: '#16181D', icon: 'county' }, City: { solid: '#C93A6E', ink: '#FFFFFF', icon: 'city' }
    };
    const TI = { Housing: 'housing', Taxes: 'taxes', Transportation: 'transportation', Environment: 'environment', Labor: 'labor', Health: 'health', Infrastructure: 'infrastructure', Veterans: 'veterans', Business: 'business' };
    const LAWS = (typeof window !== 'undefined' && window.__enacted && window.__enacted.live) ? window.__enacted.laws : [
      { key: 'dk-tree', pk: 'dekalb', topic: 'Environment', title: 'Tree canopy replanting fee update' }, { key: 'tk-dine', pk: 'tucker', topic: 'Business', title: 'Sidewalk dining permits move online' },
      { key: 'mi-sick', pk: 'mi', topic: 'Labor', title: 'Part-time workers added to paid sick leave' }, { key: 'us-bb', pk: 'us', topic: 'Infrastructure', title: 'Rural Broadband Access Extension Act' },
      { key: 'ck-debt', pk: 'cook', topic: 'Health', title: 'Medical debt relief program renewed' }, { key: 'dc-adu', pk: 'decatur', topic: 'Housing', title: 'Accessory dwelling units allowed by right' },
      { key: 'au-bike', pk: 'austin', topic: 'Transportation', title: 'Bike lane maintenance standards set' }, { key: 'us-va', pk: 'us', topic: 'Veterans', title: 'Veterans Benefits Claims Modernization Act' },
      { key: 'dk-str', pk: 'dekalb', topic: 'Housing', title: 'Short-term rental registration' }, { key: 'ga-tax', pk: 'ga', topic: 'Taxes', title: 'School supply sales tax holiday' },
      { key: 'ga-hf', pk: 'ga', topic: 'Transportation', title: 'Hands-free driving fines updated' }
    ];
    const AREA = { us: 'anywhere', ga: 'Georgia', dekalb: 'DeKalb County', decatur: 'Decatur' };
    const SCOPE = { applies: 'Laws that apply here', only: 'Only its own laws', inside: 'Its laws and those inside it' };
    const s = this.state;
    const d = s.data;
    const count = (f) => LAWS.filter((l) => this.matches(f, l)).length;
    const iconOf = (f) => (f.kind === 'place' ? LV[f.level].icon : f.kind === 'topic' ? TI[f.topic] || 'housing' : 'law');
    const edit = (f, patch, text) => (e) => { const v = e && e.target ? e.target.value : ''; this.change(text, (n) => { const t = n.follows.find((y) => y.id === f.id); if (t) Object.assign(t, patch(v)); }); };
    const row = (f) => {
      const c = f.kind === 'place' ? LV[f.level] : null;
      const n = count(f);
      const checked = !!s.sel[f.id];
      return {
        name: this.label(f), icon: iconOf(f), solid: c ? c.solid : f.kind === 'law' ? '#16181D' : '#EFEEE9', ink: c ? c.ink : f.kind === 'law' ? '#FFFFFF' : '#16181D',
        sub: (f.kind === 'place' ? SCOPE[f.scope] : f.kind === 'topic' ? 'Topic' : 'Law · status updates') + ' · ' + n + (n === 1 ? ' law' : ' laws') + ' in your feed',
        isPlace: f.kind === 'place', isTopic: f.kind === 'topic', isFollow: true, isMuted: false,
        scope: f.scope || 'applies', area: f.area || 'us', alerts: f.alerts || 'feed', checked, rowBg: checked ? '#FFFBF0' : '#FFFFFF',
        toggleSel: () => this.setState({ sel: { ...this.state.sel, [f.id]: !this.state.sel[f.id] } }),
        setScope: edit(f, (v) => ({ scope: v }), 'Updated ' + this.label(f)),
        setArea: edit(f, (v) => ({ area: v, areaName: AREA[v] }), 'Updated ' + f.topic),
        setAlerts: edit(f, (v) => ({ alerts: v }), 'Alerts updated for ' + this.label(f)),
        unfollow: () => this.change('Unfollowed ' + this.label(f), (x) => { x.follows = x.follows.filter((y) => y.id !== f.id); })
      };
    };
    const mutedRows = d.muted.map((t) => ({ name: 'Muted topic: ' + t, icon: TI[t] || 'hide', solid: '#EFEEE9', ink: '#6B7080', sub: 'Laws on this topic are left out of your feed', isMuted: true, isFollow: false, isPlace: false, isTopic: false, restoreLabel: 'Unmute', rowBg: '#FFFFFF', checked: false, toggleSel: () => {}, restore: () => this.change('Unmuted ' + t, (x) => { x.muted = x.muted.filter((y) => y !== t); }) }))
      .concat(d.hidden.map((k) => { const l = LAWS.find((y) => y.key === k); const title = l ? l.title : k; return { name: title, icon: 'hide', solid: '#EFEEE9', ink: '#6B7080', sub: 'Hidden from your feed', isMuted: true, isFollow: false, isPlace: false, isTopic: false, restoreLabel: 'Unhide', rowBg: '#FFFFFF', checked: false, toggleSel: () => {}, restore: () => this.change('Showing it again', (x) => { x.hidden = x.hidden.filter((y) => y !== k); }) }; }));
    const G = [
      ['place', 'Places', 'No places yet. Follow your city, county or state above.'],
      ['topic', 'Topics', 'No topics yet. Topics pull in laws on a subject wherever you choose.'],
      ['law', 'Laws', 'No single laws yet. Follow one from its page or a card menu to track its status.'],
      ['muted', 'Muted and hidden', 'Nothing muted or hidden.']
    ];
    const groups = G.map(([k, title, emptyText]) => {
      const rows = k === 'muted' ? mutedRows : d.follows.filter((f) => f.kind === k).map(row);
      const open = !!s.open[k];
      return { title, emptyText, rows, count: rows.length, empty: rows.length === 0, open, exp: open ? 'true' : 'false', rot: open ? '180deg' : '0deg', toggle: () => this.setState({ open: { ...this.state.open, [k]: !this.state.open[k] } }) };
    });
    const SUG = [
      { id: 'p-ga', kind: 'place', pk: 'ga', name: 'Georgia', level: 'State', scope: 'only', alerts: 'feed', topics: [] },
      { id: 'p-tucker', kind: 'place', pk: 'tucker', name: 'Tucker', level: 'City', scope: 'only', alerts: 'feed', topics: [] },
      { id: 't-taxes-ga', kind: 'topic', topic: 'Taxes', area: 'ga', areaName: 'Georgia', alerts: 'feed' },
      { id: 't-transportation-us', kind: 'topic', topic: 'Transportation', area: 'us', areaName: 'anywhere', alerts: 'feed' },
      { id: 'p-us', kind: 'place', pk: 'us', name: 'Congress', level: 'Nation', scope: 'only', alerts: 'feed', topics: [] },
      { id: 'p-dekalb', kind: 'place', pk: 'dekalb', name: 'DeKalb County', level: 'County', scope: 'applies', alerts: 'passed', topics: [] },
      { id: 't-housing-ga', kind: 'topic', topic: 'Housing', area: 'ga', areaName: 'Georgia', alerts: 'feed' }
    ];
    const q = (s.query || '').trim().toLowerCase();
    const suggest = SUG.filter((g) => !d.follows.some((f) => f.id === g.id)).filter((g) => !q || this.label(g).toLowerCase().includes(q)).slice(0, 6).map((g) => {
      const c = g.kind === 'place' ? LV[g.level] : null;
      return { label: this.label(g), icon: iconOf(g), bg: c ? c.solid : '#FFFFFF', fg: c ? c.ink : '#16181D', border: c ? c.solid : '#E7E6E1', add: () => this.change('Following ' + this.label(g), (n) => { n.follows.push(g); }) };
    });
    const selIds = Object.keys(s.sel).filter((k) => s.sel[k] && d.follows.some((f) => f.id === k));
    const P = [
      ['leave', 'What leaves this device', 'Nothing personal. The app downloads public law bundles (federal plus each state you follow) from a cache. Those requests carry no account, cookie or ID.'],
      ['where', 'Where it is stored', 'In this browser’s own storage for Enacted. Clearing site data, or Erase everything below, removes it.'],
      ['alerts', 'How alerts work', 'Your device checks the bundles and decides what to tell you. Where the browser allows background checks it does them quietly; otherwise you see new items when you open Enacted.']
    ];
    const panels = P.map(([k, title, body]) => { const open = s.panel === k; return { title, body, open, exp: open ? 'true' : 'false', rot: open ? '180deg' : '0deg', toggle: () => this.setState({ panel: this.state.panel === k ? null : k }) }; });
    const qr = [];
    for (let y = 0; y < 17; y++) for (let x = 0; x < 17; x++) {
      const inF = (ox, oy) => x >= ox && x < ox + 5 && y >= oy && y < oy + 5;
      const ring = (ox, oy) => inF(ox, oy) && (x === ox || x === ox + 4 || y === oy || y === oy + 4 || (x === ox + 2 && y === oy + 2));
      const finder = inF(0, 0) || inF(12, 0) || inF(0, 12);
      const on = finder ? ring(0, 0) || ring(12, 0) || ring(0, 12) : ((x * 7 + y * 13 + x * y) % 5) < 2;
      qr.push({ c: on ? '#16181D' : 'transparent' });
    }
    const nf = d.follows.length;
    return {
      followCount: nf,
      summary: nf + (nf === 1 ? ' follow' : ' follows') + ' · ' + d.muted.length + ' muted · ' + d.hidden.length + ' hidden',
      storeLine: nf + (nf === 1 ? ' follow' : ' follows') + ', ' + (d.muted.length + d.hidden.length) + ' mutes and your settings, and nothing else',
      query: s.query,
      setQuery: (e) => this.setState({ query: e && e.target ? e.target.value : '' }),
      suggest,
      noSuggest: suggest.length === 0,
      groups,
      hasSel: selIds.length > 0,
      selLabel: selIds.length + ' selected',
      clearSel: () => this.setState({ sel: {} }),
      unfollowSel: () => { const ids = selIds.slice(); this.change('Unfollowed ' + ids.length + (ids.length === 1 ? ' follow' : ' follows'), (n) => { n.follows = n.follows.filter((f) => !ids.includes(f.id)); }); this.setState({ sel: {} }); },
      panels,
      exportFile: () => { clearTimeout(this._tt); this._tt = setTimeout(() => this.setState({ toast: null }), 4000); this.setState({ toast: { text: 'Saved enacted-follows.json (sample)', prev: this.state.data } }); },
      importFile: () => { clearTimeout(this._tt); this._tt = setTimeout(() => this.setState({ toast: null }), 4000); this.setState({ toast: { text: 'Import shows a preview before replacing anything', prev: this.state.data } }); },
      toggleQr: () => this.setState({ qr: !this.state.qr }),
      qrOpen: s.qr, qrExp: s.qr ? 'true' : 'false', qrBorder: s.qr ? '#16181D' : '#E7E6E1', qr,
      confirming: s.confirm, notConfirming: !s.confirm,
      askErase: () => this.setState({ confirm: true }),
      cancelErase: () => this.setState({ confirm: false }),
      doErase: () => { this.change('Erased everything on this device', (n) => { n.follows = []; n.muted = []; n.hidden = []; }); this.setState({ confirm: false, sel: {} }); },
      resetSample: () => this.change('Restored the sample follows', (n) => { const x = this.seed(); n.follows = x.follows; n.muted = []; n.hidden = []; }),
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
<a className="hdr-sign" href="/following" aria-label={`Following, ${v.followCount ?? ""} follows`} style={{display: "inline-flex", alignItems: "center", gap: "8px", padding: "10px 16px", borderRadius: "999px", background: "#16181D", color: "#FFFFFF", fontSize: "14px", fontWeight: "600", whiteSpace: "nowrap"}}><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" aria-hidden="true"><path d="M6 4h12v17l-6-4-6 4z" /></svg>
<span className="fol-t">Following</span>
<span className={`fc fc${v.followCount ?? ""}`} style={{fontFamily: "'JetBrains Mono', monospace", fontSize: "12px"}}>{v.followCount}</span></a></div></header>
{' '}
<main className="pg pt" style={{maxWidth: "1280px", margin: "0 auto", padding: "36px 32px 96px", boxSizing: "border-box"}}><div style={{display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "16px"}}><div style={{flex: "1 1 380px"}}><span style={{display: "inline-flex", alignItems: "center", gap: "6px", padding: "4px 10px", borderRadius: "999px", background: "#EFEEE9", fontSize: "12px", fontWeight: "500", color: "#3D404A"}}><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#3D404A" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2" />
<path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>
Stored only on this device</span>
{' '}
<h1 className="h1" style={{margin: "12px 0 8px", fontFamily: "'Instrument Serif', serif", fontWeight: "400", fontSize: "54px", lineHeight: "1.04"}}>Following</h1>
{' '}
<p style={{margin: "0", color: "#6B7080"}}>{v.summary}</p></div>
{' '}
<a href="/" style={{height: "44px", padding: "0 18px", display: "inline-flex", alignItems: "center", gap: "8px", borderRadius: "999px", background: "#16181D", color: "#FFFFFF", fontSize: "14px", fontWeight: "600"}}>See your feed
<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a></div>
{' '}
<div className="cols" style={{display: "flex", flexWrap: "wrap", gap: "32px", marginTop: "28px", alignItems: "flex-start"}}><div style={{flex: "999 1 560px", minWidth: "0", display: "flex", flexDirection: "column", gap: "18px"}}><section style={{background: "#FFFFFF", border: "1px solid #E7E6E1", borderRadius: "16px", padding: "16px"}}><div style={{display: "flex", alignItems: "center", gap: "10px", height: "48px", padding: "0 16px", border: "1px solid #E7E6E1", borderRadius: "12px", background: "#FAFAF7", position: "relative"}}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6B7080" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7" />
<path d="M20 20l-3.5-3.5" /></svg>
{' '}
<label htmlFor="addq" style={{position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)"}}>Follow a place, topic or law</label>
{' '}
<input id="addq" value={v.query} onChange={v.setQuery} placeholder="Follow a place, topic or law" style={{flex: "1", minWidth: "0", border: "0", outline: "none", background: "transparent", fontSize: "15px", color: "#16181D"}} /></div>
{' '}
<div className="frail" style={{marginTop: "12px"}}>{(v.suggest || []).map((g, i1) => (<React.Fragment key={i1}>
<button onClick={g?.add} style={{display: "inline-flex", alignItems: "center", gap: "7px", height: "40px", padding: "0 14px 0 11px", borderRadius: "999px", border: `1px solid ${g?.border ?? ""}`, background: g?.bg, color: g?.fg, fontSize: "13px", fontWeight: "600"}}><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>
<span className={`ic i-${g?.icon ?? ""}`} style={{width: "15px", height: "15px"}} />
{g?.label}</button>
</React.Fragment>))}
{' '}
{(v.noSuggest) ? (<>
<span style={{fontSize: "13px", color: "#6B7080", padding: "10px 2px"}}>No matches in the sample data. Try Georgia, Tucker or Taxes.</span>
</>) : null}</div></section>
{' '}
{(v.hasSel) ? (<>
<div role="region" aria-label="Selection" style={{display: "flex", flexWrap: "wrap", alignItems: "center", gap: "10px", padding: "10px 10px 10px 18px", borderRadius: "14px", background: "#16181D", color: "#FFFFFF"}}><span style={{flex: "1", fontSize: "14px", fontWeight: "600"}}>{v.selLabel}</span>
{' '}
<button onClick={v.clearSel} style={{height: "40px", padding: "0 14px", border: "1px solid #3A3C44", borderRadius: "999px", background: "transparent", color: "#FFFFFF", fontSize: "13px", fontWeight: "600"}}>Clear</button>
{' '}
<button onClick={v.unfollowSel} style={{height: "40px", padding: "0 16px", border: "0", borderRadius: "999px", background: "#F5B83D", color: "#16181D", fontSize: "13px", fontWeight: "600"}}>Unfollow selected</button></div>
</>) : null}
{' '}
{(v.groups || []).map((grp, i2) => (<React.Fragment key={i2}>
<section style={{background: "#FFFFFF", border: "1px solid #E7E6E1", borderRadius: "16px", overflow: "hidden"}}><button onClick={grp?.toggle} aria-expanded={grp?.exp} style={{width: "100%", minHeight: "56px", padding: "0 18px", border: "0", background: "none", display: "flex", alignItems: "center", gap: "10px", textAlign: "left", color: "#16181D"}}><span style={{flex: "1", fontFamily: "'Instrument Serif', serif", fontSize: "26px"}}>{grp?.title}</span>
{' '}
<span style={{fontFamily: "'JetBrains Mono', monospace", fontSize: "13px", color: "#6B7080"}}>{grp?.count}</span>
{' '}
<svg className="chev" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6B7080" strokeWidth="2" strokeLinecap="round" aria-hidden="true" style={{transform: `rotate(${grp?.rot ?? ""})`}}><path d="M6 9l6 6 6-6" /></svg></button>
{' '}
{(grp?.open) ? (<>
<div>{(grp?.rows || []).map((f, i3) => (<React.Fragment key={i3}>
<div className="frow" style={{display: "flex", flexWrap: "nowrap", alignItems: "center", gap: "14px", padding: "12px 18px", borderTop: "1px solid #EFEEE9", background: f?.rowBg}}><label style={{display: "grid", placeItems: "center", width: "24px", height: "44px", flex: "none"}}><input type="checkbox" checked={f?.checked} onChange={f?.toggleSel} aria-label={`Select ${f?.name ?? ""}`} style={{width: "18px", height: "18px", accentColor: "#16181D"}} /></label>
{' '}
<span style={{width: "40px", height: "40px", flex: "none", borderRadius: "12px", background: f?.solid, color: f?.ink, display: "grid", placeItems: "center"}}><span className={`ic i-${f?.icon ?? ""}`} style={{width: "22px", height: "22px"}} /></span>
{' '}
<span className="frow-main" style={{flex: "1 1 0", minWidth: "0"}}><span style={{display: "block", fontWeight: "600"}}>{f?.name}</span>
{' '}
<span style={{display: "block", marginTop: "2px", fontSize: "13px", color: "#6B7080"}}>{f?.sub}</span></span>
{' '}
<span className="fctl" style={{display: "flex", flexWrap: "wrap", justifyContent: "flex-end", alignItems: "center", gap: "8px"}}>{(f?.isPlace) ? (<>
<select className="fsel-a" aria-label={`What to include for ${f?.name ?? ""}`} value={f?.scope} onChange={f?.setScope} style={{height: "40px", padding: "0 10px", border: "1px solid #E7E6E1", borderRadius: "10px", background: "#FFFFFF", fontSize: "13px", color: "#16181D"}}><option value="applies">Laws that apply here</option>
<option value="only">Only its own laws</option>
<option value="inside">Its laws and those inside it</option></select>
</>) : null}
{' '}
{(f?.isTopic) ? (<>
<select className="fsel-a" aria-label={`Area for ${f?.name ?? ""}`} value={f?.area} onChange={f?.setArea} style={{height: "40px", padding: "0 10px", border: "1px solid #E7E6E1", borderRadius: "10px", background: "#FFFFFF", fontSize: "13px", color: "#16181D"}}><option value="us">Anywhere</option>
<option value="ga">In Georgia</option>
<option value="dekalb">In DeKalb County</option>
<option value="decatur">In Decatur</option></select>
</>) : null}
{' '}
{(f?.isMuted) ? (<>
<button className="fsel-a" onClick={f?.restore} style={{height: "40px", padding: "0 14px", border: "1px solid #16181D", borderRadius: "999px", background: "#FFFFFF", fontSize: "13px", fontWeight: "600"}}>{f?.restoreLabel}</button>
</>) : null}
{' '}
{(f?.isFollow) ? (<>
<select aria-label={`Alerts for ${f?.name ?? ""}`} value={f?.alerts} onChange={f?.setAlerts} style={{height: "40px", padding: "0 10px", border: "1px solid #E7E6E1", borderRadius: "10px", background: "#FFFFFF", fontSize: "13px", color: "#16181D"}}><option value="feed">In feed only</option>
<option value="passed">Notify when passed</option>
<option value="effect">Notify when it takes effect</option>
<option value="changes">Notify on status changes</option></select>
{' '}
<button onClick={f?.unfollow} style={{height: "40px", padding: "0 12px", border: "0", borderRadius: "999px", background: "transparent", fontSize: "13px", fontWeight: "600", color: "#A02A58"}}>Unfollow</button>
</>) : null}</span></div>
</React.Fragment>))}
{' '}
{(grp?.empty) ? (<>
<p style={{margin: "0", padding: "14px 18px 18px", borderTop: "1px solid #EFEEE9", fontSize: "14px", color: "#6B7080"}}>{grp?.emptyText}</p>
</>) : null}</div>
</>) : null}</section>
</React.Fragment>))}</div>
{' '}
<aside className="rail-r priv" aria-label="Your data" style={{flex: "1 1 300px", maxWidth: "380px", position: "sticky", top: "24px", display: "flex", flexDirection: "column", gap: "14px"}}><section style={{background: "#16181D", color: "#FFFFFF", borderRadius: "18px", padding: "22px"}}><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#F5B83D" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2" />
<path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>
{' '}
<h2 style={{margin: "10px 0 8px", fontFamily: "'Instrument Serif', serif", fontWeight: "400", fontSize: "28px", lineHeight: "1.1"}}>Your data stays here</h2>
{' '}
<p style={{margin: "0", fontSize: "14px", lineHeight: "1.55", color: "#C9CAD1"}}>No account, no cookies, no tracking. This browser holds {v.storeLine}.</p>
{' '}
<div style={{marginTop: "14px", borderTop: "1px solid #30323A"}}>{(v.panels || []).map((p, i4) => (<React.Fragment key={i4}>
<div style={{borderBottom: "1px solid #30323A"}}><button onClick={p?.toggle} aria-expanded={p?.exp} style={{width: "100%", minHeight: "48px", padding: "0", border: "0", background: "none", display: "flex", alignItems: "center", justifyContent: "space-between", color: "#FFFFFF", fontSize: "14px", fontWeight: "600", textAlign: "left"}}>{p?.title}
<svg className="chev" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#C9CAD1" strokeWidth="2" strokeLinecap="round" aria-hidden="true" style={{transform: `rotate(${p?.rot ?? ""})`}}><path d="M6 9l6 6 6-6" /></svg></button>
{' '}
{(p?.open) ? (<>
<p style={{margin: "0 0 14px", fontSize: "13.5px", lineHeight: "1.55", color: "#C9CAD1"}}>{p?.body}</p>
</>) : null}</div>
</React.Fragment>))}</div></section>
{' '}
<section style={{background: "#FFFFFF", border: "1px solid #E7E6E1", borderRadius: "18px", padding: "20px"}}><h2 style={{margin: "0 0 4px", fontSize: "12px", fontWeight: "600", letterSpacing: "0.08em", textTransform: "uppercase", color: "#6B7080"}}>Move to another device</h2>
{' '}
<p style={{margin: "0 0 14px", fontSize: "14px", lineHeight: "1.5", color: "#3D404A"}}>Copy your follows straight across. Nothing passes through Enacted.</p>
{' '}
<div style={{display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "8px"}}><button onClick={v.exportFile} style={{height: "64px", border: "1px solid #E7E6E1", borderRadius: "12px", background: "#FAFAF7", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "4px", fontSize: "12.5px", fontWeight: "600", color: "#16181D"}}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#16181D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 20h14" /></svg>
Export file</button>
{' '}
<button onClick={v.toggleQr} aria-expanded={v.qrExp} style={{height: "64px", border: `1px solid ${v.qrBorder ?? ""}`, borderRadius: "12px", background: "#FAFAF7", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "4px", fontSize: "12.5px", fontWeight: "600", color: "#16181D"}}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#16181D" strokeWidth="2" strokeLinejoin="round" aria-hidden="true"><rect x="4" y="4" width="6" height="6" />
<rect x="14" y="4" width="6" height="6" />
<rect x="4" y="14" width="6" height="6" />
<path d="M14 14h2v2h-2zM18 18h2v2h-2zM14 18h2" /></svg>
QR code</button>
{' '}
<button onClick={v.importFile} style={{height: "64px", border: "1px solid #E7E6E1", borderRadius: "12px", background: "#FAFAF7", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "4px", fontSize: "12.5px", fontWeight: "600", color: "#16181D"}}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#16181D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 15V4M7 9l5-5 5 5M5 20h14" /></svg>
Import</button></div>
{' '}
{(v.qrOpen) ? (<>
<div style={{display: "flex", gap: "14px", alignItems: "center", marginTop: "14px", padding: "14px", borderRadius: "12px", background: "#FAFAF7"}}><div role="img" aria-label="Sample QR code" style={{flex: "none", width: "102px", height: "102px", padding: "6px", boxSizing: "border-box", background: "#FFFFFF", borderRadius: "8px", display: "grid", gridTemplateColumns: "repeat(17, minmax(0, 1fr))"}}>{(v.qr || []).map((q, i5) => (<React.Fragment key={i5}>
<span style={{background: q?.c}} />
</React.Fragment>))}</div>
{' '}
<p style={{margin: "0", fontSize: "13px", lineHeight: "1.5", color: "#3D404A"}}>Open Enacted on your other device and choose Import, then scan. The code holds your follows, encrypted, and works once.</p></div>
</>) : null}</section>
{' '}
<section style={{background: "#FFFFFF", border: "1px solid #E7E6E1", borderRadius: "18px", padding: "20px"}}><h2 style={{margin: "0 0 4px", fontSize: "12px", fontWeight: "600", letterSpacing: "0.08em", textTransform: "uppercase", color: "#6B7080"}}>Erase this device</h2>
{' '}
<p style={{margin: "0 0 14px", fontSize: "14px", lineHeight: "1.5", color: "#3D404A"}}>Removes every follow, mute and setting from this browser. Export first if you want a backup.</p>
{' '}
{(v.notConfirming) ? (<>
<button onClick={v.askErase} style={{height: "44px", padding: "0 18px", border: "1px solid #C93A6E", borderRadius: "999px", background: "#FFFFFF", color: "#A02A58", fontSize: "14px", fontWeight: "600"}}>Erase everything</button>
</>) : null}
{' '}
{(v.confirming) ? (<>
<div style={{display: "flex", flexWrap: "wrap", gap: "8px"}}><button onClick={v.doErase} style={{height: "44px", padding: "0 18px", border: "0", borderRadius: "999px", background: "#C93A6E", color: "#FFFFFF", fontSize: "14px", fontWeight: "600"}}>Yes, erase</button>
{' '}
<button onClick={v.cancelErase} style={{height: "44px", padding: "0 18px", border: "1px solid #E7E6E1", borderRadius: "999px", background: "#FFFFFF", fontSize: "14px", fontWeight: "600"}}>Cancel</button></div>
</>) : null}
{' '}
<button onClick={v.resetSample} style={{display: "block", marginTop: "14px", padding: "0", border: "0", background: "none", fontSize: "13px", fontWeight: "500", color: "#3E3EA8", textDecoration: "underline", textUnderlineOffset: "3px"}}>Restore the sample follows (demo)</button></section></aside></div></main>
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

export default FollowingPage;
