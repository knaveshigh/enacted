'use client';
/* Generated from the mockup's Main.dc.html by convert.mjs. Edit the mockup template, then regenerate. */
/* eslint-disable */
import React from 'react';
import { DCLogic } from '../lib/dc';

const CSS = "\nbody{margin:0;background:#FAFAF7}\na{color:#16181D;text-decoration:none}a:hover{color:#3E3EA8}\nbutton,input,select{font-family:inherit}button{cursor:pointer}\n.ic{display:inline-block;flex:none;width:18px;height:18px;background:currentColor;border-radius:50%;opacity:.35;-webkit-mask:center/contain no-repeat;mask:center/contain no-repeat}\n.ph{background:#E9E7E0 center/cover no-repeat}\n.i-nation{-webkit-mask-image:url(/assets/icons/nation.png);mask-image:url(/assets/icons/nation.png);opacity:1;border-radius:0}\n.i-state{-webkit-mask-image:url(/assets/icons/state.png);mask-image:url(/assets/icons/state.png);opacity:1;border-radius:0}\n.i-county{-webkit-mask-image:url(/assets/icons/county.png);mask-image:url(/assets/icons/county.png);opacity:1;border-radius:0}\n.i-city{-webkit-mask-image:url(/assets/icons/city.png);mask-image:url(/assets/icons/city.png);opacity:1;border-radius:0}\n.i-housing{-webkit-mask-image:url(/assets/icons/housing.png);mask-image:url(/assets/icons/housing.png);opacity:1;border-radius:0}\n.i-taxes{-webkit-mask-image:url(/assets/icons/taxes.png);mask-image:url(/assets/icons/taxes.png);opacity:1;border-radius:0}\n.i-transportation{-webkit-mask-image:url(/assets/icons/transportation.png);mask-image:url(/assets/icons/transportation.png);opacity:1;border-radius:0}\n.i-environment{-webkit-mask-image:url(/assets/icons/environment.png);mask-image:url(/assets/icons/environment.png);opacity:1;border-radius:0}\n.i-labor{-webkit-mask-image:url(/assets/icons/labor.png);mask-image:url(/assets/icons/labor.png);opacity:1;border-radius:0}\n.i-health{-webkit-mask-image:url(/assets/icons/health.png);mask-image:url(/assets/icons/health.png);opacity:1;border-radius:0}\n.i-infrastructure{-webkit-mask-image:url(/assets/icons/infrastructure.png);mask-image:url(/assets/icons/infrastructure.png);opacity:1;border-radius:0}\n.i-veterans{-webkit-mask-image:url(/assets/icons/veterans.png);mask-image:url(/assets/icons/veterans.png);opacity:1;border-radius:0}\n.i-business{-webkit-mask-image:url(/assets/icons/business.png);mask-image:url(/assets/icons/business.png);opacity:1;border-radius:0}\n.i-safety{-webkit-mask-image:url(/assets/icons/safety.png);mask-image:url(/assets/icons/safety.png);opacity:1;border-radius:0}\n.i-education{-webkit-mask-image:url(/assets/icons/education.png);mask-image:url(/assets/icons/education.png);opacity:1;border-radius:0}\n.i-renters{-webkit-mask-image:url(/assets/icons/renters.png);mask-image:url(/assets/icons/renters.png);opacity:1;border-radius:0}\n.i-builders{-webkit-mask-image:url(/assets/icons/builders.png);mask-image:url(/assets/icons/builders.png);opacity:1;border-radius:0}\n.ph-georgia{background-image:url(/assets/photos/georgia.jpg)}\n.ph-rural{background-image:url(/assets/photos/rural.jpg)}\n.ph-cottage{background-image:url(/assets/photos/cottage.jpg)}\n.ph-street{background-image:url(/assets/photos/street.jpg)}\n.ph-meeting{background-image:url(/assets/photos/meeting.jpg)}\n.i-law{-webkit-mask-image:url(/assets/icons/law.png);mask-image:url(/assets/icons/law.png);opacity:1;border-radius:0}\n.i-hide{-webkit-mask-image:url(/assets/icons/hide.png);mask-image:url(/assets/icons/hide.png);opacity:1;border-radius:0}\n.chev{transition:transform .2s ease}.tile{transition:transform .15s ease}.tile:hover{transform:translateY(-2px)}\n.frail{display:flex;flex-wrap:wrap;gap:8px}.mi:hover{background:#F3F1EA}\n/* Motion: small, purposeful, and off when the reader asks for reduced motion. */\n@keyframes rise{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}\n@keyframes pageIn{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}\n@keyframes dotIn{0%{opacity:0;transform:translateY(-7px) scale(.4)}70%{transform:translateY(1px) scale(1.15)}100%{opacity:1;transform:none}}\n@keyframes dotHop{0%,100%{transform:none}40%{transform:translateY(-5px)}}\n@keyframes popA{0%{transform:scale(1)}40%{transform:scale(1.35)}100%{transform:scale(1)}}\n@keyframes popB{0%{transform:scale(1)}40%{transform:scale(1.35)}100%{transform:scale(1)}}\n@keyframes toastIn{from{opacity:0;translate:0 18px}to{opacity:1;translate:0 0}}\n@keyframes accIn{from{opacity:0;transform:translateY(-5px)}to{opacity:1;transform:none}}\n@keyframes menuIn{from{opacity:0;transform:translateY(-4px) scale(.97)}to{opacity:1;transform:none}}\n@keyframes sheetUp{from{transform:translateY(100%)}to{transform:none}}\n@keyframes fadeIn{from{opacity:0}to{opacity:1}}\n@keyframes grow{from{transform:scaleX(0)}to{transform:none}}\n@keyframes mark{to{background-size:100% 100%}}\n@keyframes develop{from{filter:saturate(.15) brightness(1.08);transform:scale(1.035)}to{filter:none;transform:none}}\n@keyframes drawA{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}\n@keyframes drawB{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}\n@keyframes chipA{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:none}}\n@keyframes chipB{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:none}}\n@keyframes ring{0%{box-shadow:0 0 0 0 rgba(22,24,29,.35)}100%{box-shadow:0 0 0 9px rgba(22,24,29,0)}}\nmain{animation:pageIn .45s cubic-bezier(.2,.7,.2,1) backwards}\n.dots>span{animation:dotIn .5s cubic-bezier(.3,1.4,.5,1) both}.dots>span:nth-child(2){animation-delay:.07s}.dots>span:nth-child(3){animation-delay:.14s}.dots>span:nth-child(4){animation-delay:.21s}\na:hover>.dots>span,a:focus-visible>.dots>span{animation:dotHop .5s ease both}a:hover>.dots>span:nth-child(2){animation-delay:.06s}a:hover>.dots>span:nth-child(3){animation-delay:.12s}a:hover>.dots>span:nth-child(4){animation-delay:.18s}\n.fc{display:inline-block;animation:popA .45s cubic-bezier(.3,1.6,.5,1)}.fc1,.fc3,.fc5,.fc7,.fc9,.fc11,.fc13,.fc15,.fc17,.fc19,.fc21,.fc23,.fc25,.fc27,.fc29,.fc31,.fc33,.fc35,.fc37,.fc39,.fc41,.fc43,.fc45,.fc47,.fc49,.fc51,.fc53,.fc55,.fc57,.fc59,.fc61,.fc63,.fc65,.fc67,.fc69,.fc71,.fc73,.fc75,.fc77,.fc79{animation-name:popB}\nbutton{transition:background-color .18s ease,color .18s ease,border-color .18s ease,box-shadow .18s ease,transform .12s ease,opacity .18s ease}button:active{transform:scale(.97)}\n.lcard,.card,.tcard,.tile{animation:rise .5s cubic-bezier(.2,.7,.2,1) backwards;animation-delay:calc(min(var(--i,0),8) * 45ms)}\n.lcard,.card{transition:transform .2s ease,box-shadow .2s ease,border-color .2s ease}.lcard:hover,.card:hover{transform:translateY(-2px);box-shadow:0 12px 28px -16px rgba(22,24,29,.35);border-color:#D8D6CE!important}\n.lc-ph,.card .ph{transition:transform .6s cubic-bezier(.2,.7,.2,1)}.lcard:hover .lc-ph,.card:hover .ph{transform:scale(1.04)}\n.feat-ph{transition:transform 1.2s cubic-bezier(.2,.7,.2,1)}.feat:hover .feat-ph{transform:scale(1.04)}\n.hero-ph{animation:develop 1.2s cubic-bezier(.2,.7,.2,1) both}\n.toast{animation:toastIn .35s cubic-bezier(.2,.9,.3,1.25) both}\n[aria-expanded=\"true\"]+*{animation:accIn .28s cubic-bezier(.2,.7,.2,1) both}\n.chev{transition:transform .28s cubic-bezier(.3,1.5,.5,1)}\n[role=\"menu\"]{transform-origin:top right;animation:menuIn .18s ease-out both}\n.sheet{animation:sheetUp .34s cubic-bezier(.2,.9,.3,1) both}.scrim{animation:fadeIn .25s ease both}.fsheet{animation:menuIn .22s ease-out both}\n.bar{transition:width .55s cubic-bezier(.2,.8,.2,1)}.tc-bar>span,.grow{transform-origin:left center;animation:grow .7s cubic-bezier(.2,.8,.2,1) both;animation-delay:calc(min(var(--i,0),8) * 45ms + .15s)}\n.mp{transition:fill .45s ease,opacity .12s ease}\n.sel-line{stroke-dasharray:1;stroke-dashoffset:0}.drawA{animation:drawA .7s cubic-bezier(.3,.7,.2,1) both}.drawB{animation:drawB .7s cubic-bezier(.3,.7,.2,1) both}\n.swapA .cal-chip{animation:chipA .35s ease both}.swapB .cal-chip{animation:chipB .35s ease both}.cal-cell{transition:background-color .15s ease,box-shadow .2s ease}.today{animation:ring 1.4s .6s ease-out 2}\nmark.hl{background:linear-gradient(#FCE7A8,#FCE7A8) no-repeat 0 0/0% 100%;animation:mark .6s .3s cubic-bezier(.2,.8,.2,1) forwards}\n.knob{transition:transform .22s cubic-bezier(.3,1.5,.5,1)}.track{transition:background-color .2s ease}\n.lp{position:relative;overflow:hidden}.lp::after{content:\"\";position:absolute;left:0;right:0;bottom:0;height:3px;background:#F5B83D;transform:scaleX(0);transform-origin:left}.lp:active::after{transform:scaleX(1);transition:transform .45s linear}\n.obar{transition:background-color .35s ease}\n@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:.01ms!important;animation-delay:0s!important;animation-iteration-count:1!important;transition-duration:.01ms!important}}\n@media (max-width:640px){\n.hdr-in{padding:10px 16px!important;gap:8px!important}.hdr-logo{margin-right:auto}.hdr-word{font-size:27px!important}.hdr-search{display:none!important}.hdr-sample{order:1;font-size:11px!important;padding:3px 8px!important}.hdr-sbtn{order:2;display:grid!important}.hdr-sign{order:3;padding:12px 14px!important;font-size:13px!important;gap:6px!important}.fol-t{display:none}\n.fsheet{animation-name:sheetUp!important}.hdr-nav{order:9;flex-basis:100%;display:grid!important;grid-template-columns:repeat(5,minmax(0,1fr));gap:2px!important;font-size:13px!important}.hdr-nav a{padding:12px 0!important;text-align:center}.nav-x{display:none}.nav-more{display:block!important}\n.pg{padding-left:16px!important;padding-right:16px!important}.pt{padding-top:20px!important}.cols{gap:24px!important;margin-top:24px!important}.rail-l,.rail-r{max-width:none!important;flex-basis:100%!important}.h2{font-size:30px!important}\n.seg{width:100%;box-sizing:border-box}.seg button{flex:1;padding:0 6px!important}.hero-ph{min-height:210px!important;flex-basis:100%!important}\n.frail{flex-wrap:nowrap;overflow-x:auto;margin:0 -16px;padding:0 16px 4px;scrollbar-width:none}.frail::-webkit-scrollbar{display:none}.frail>*{flex:none}.toast{left:16px!important;right:16px!important;transform:none!important;bottom:16px!important}\n.lcard{padding:14px!important;gap:12px!important;border-radius:16px!important}.lc-t{font-size:21px!important}.lc-s{font-size:13.5px!important;display:-webkit-box!important;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}.lc-ph{width:72px!important;height:72px!important;align-self:flex-start!important;border-radius:12px!important}.lc-id,.lc-cov{display:none}.foot{padding-top:28px!important;padding-bottom:32px!important;gap:24px!important}\n.h1{font-size:38px!important}.tiles{grid-template-columns:repeat(4,minmax(0,1fr))!important;gap:8px!important;margin-top:16px!important}.tile{min-height:0!important;padding:10px!important;gap:2px 6px!important;border-radius:14px!important;display:grid!important;grid-template-columns:auto 1fr;align-items:center}.tile-top{width:auto!important}.tile-short{grid-column:1/-1;display:block!important}.tile .ic{width:18px!important;height:18px!important}.tile-name,.tile-cap{display:none}.tile-count{font-size:34px!important}\n.card{padding:14px 16px 4px!important}.card-title{font-size:23px!important}.card-act{width:100%;margin-left:0!important;justify-content:space-between;border-top:1px solid #EFEEE9}.card-act>button:first-child{padding-left:0!important}.rail-l section{padding:0 0 4px!important}.rail-l>button{margin-top:10px!important}.feat-body{padding:18px!important}.feat-title{font-size:28px!important}.feat-ph{min-height:180px!important}\n}\n";

class MainPage extends DCLogic {
  constructor(props) {
    super(props);
    const narrow = typeof window !== 'undefined' && window.matchMedia ? window.matchMedia('(max-width: 640px)').matches : false;
    this.state = { data: this.loadStore(), focus: null, sort: 'newest', levels: {}, topics: {}, status: 'any', open: { topic: !narrow, status: !narrow, passed: false }, expanded: {}, menu: null, toast: null };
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
      Nation: { hue: '#5B5BD6', tint: '#EEEEFB', deep: '#3E3EA8', solid: '#5B5BD6', ink: '#FFFFFF', icon: 'nation', plural: 'national laws' },
      State: { hue: '#0E9384', tint: '#E3F4F2', deep: '#0A6B60', solid: '#0B7F72', ink: '#FFFFFF', icon: 'state', plural: 'state laws' },
      County: { hue: '#E0A21B', tint: '#FCF1D6', deep: '#7A5306', solid: '#F5B83D', ink: '#16181D', icon: 'county', plural: 'county ordinances' },
      City: { hue: '#D6457A', tint: '#FBE8EF', deep: '#A02A58', solid: '#C93A6E', ink: '#FFFFFF', icon: 'city', plural: 'city ordinances' }
    };
    const TI = { Housing: 'housing', Taxes: 'taxes', Transportation: 'transportation', Environment: 'environment', Labor: 'labor', Health: 'health', Infrastructure: 'infrastructure', Veterans: 'veterans', Business: 'business' };
    const LAWS = (typeof window !== 'undefined' && window.__enacted && window.__enacted.live) ? window.__enacted.laws : [
      { key: 'dk-tree', pk: 'dekalb', level: 'County', place: 'DeKalb County, GA', id: 'Ord. 2026-114', title: 'Tree canopy replanting fee update', summary: 'Raises the fee developers pay per removed canopy tree and sends it to a fund for street-tree planting.', passedLabel: 'Adopted Nov 25', eff: '2026-12-15', topic: 'Environment', cov: 3, vote: 'Board of Commissioners, 6–1', changes: ['Per-tree replacement fee goes up for removed canopy trees', 'Fees go to a street-tree planting fund', 'Small residential lots are exempt'] },
      { key: 'tk-dine', pk: 'tucker', level: 'City', place: 'Tucker, GA', id: 'Ord. 2026-22', title: 'Sidewalk dining permits move online', summary: 'Restaurants apply and renew sidewalk seating permits online; the paper application is retired.', passedLabel: 'Adopted Nov 24', eff: null, topic: 'Business', cov: 1, vote: 'City Council, unanimous', changes: ['Permits are applied for and renewed online', 'Paper applications are retired'] },
      { key: 'mi-sick', pk: 'mi', level: 'State', place: 'Michigan', id: 'HB 5120', title: 'Part-time workers added to paid sick leave', summary: 'Extends earned sick time to employees working under 25 hours a week, accrued at the same rate.', passedLabel: 'Signed Nov 21', eff: '2027-04-01', topic: 'Labor', cov: 14, vote: 'Legislature, then signed by the governor', changes: ['Part-time employees earn sick time at the same rate', 'Small employers get a phase-in period'] },
      { key: 'us-bb', pk: 'us', level: 'Nation', place: 'United States', id: 'H.R. 4412', title: 'Rural Broadband Access Extension Act', summary: 'Extends federal grants for rural broadband buildout through 2030 and adds yearly reporting on coverage gaps.', passedLabel: 'Signed Nov 20', eff: null, topic: 'Infrastructure', cov: 23, photo: 'rural', photoAlt: 'Rural road lined with utility poles', vote: 'House and Senate, then signed', changes: ['Grant program runs through 2030', 'States report coverage gaps every year'] },
      { key: 'ck-debt', pk: 'cook', level: 'County', place: 'Cook County, IL', id: 'Ord. 26-4410', title: 'Medical debt relief program renewed', summary: 'Funds another year of buying and forgiving residents’ medical debt through a nonprofit partner.', passedLabel: 'Adopted Nov 19', eff: null, topic: 'Health', cov: 7, vote: 'Board of Commissioners, 15–2', changes: ['Another year of debt purchase and forgiveness', 'Eligibility is tied to household income'] },
      { key: 'dc-adu', pk: 'decatur', level: 'City', place: 'Decatur, GA', id: 'Ord. O-26-31', title: 'Accessory dwelling units allowed by right', summary: 'Homeowners can add one backyard or basement unit without a variance, within size and setback limits.', passedLabel: 'Adopted Nov 18', eff: '2027-01-01', topic: 'Housing', cov: 4, photo: 'cottage', photoAlt: 'Small backyard unit', vote: 'City Commission, 4–1', changes: ['One accessory unit per lot without a variance', 'Size and setback limits apply', 'The owner must live on the property'] },
      { key: 'au-bike', pk: 'austin', level: 'City', place: 'Austin, TX', id: 'Ord. 20261117-041', title: 'Bike lane maintenance standards set', summary: 'Sets sweeping and repair timelines for protected bike lanes and a public request tracker.', passedLabel: 'Adopted Nov 17', eff: '2027-01-15', topic: 'Transportation', cov: 2, vote: 'City Council, 10–1', changes: ['Sweeping and repair timelines for protected lanes'] },
      { key: 'us-va', pk: 'us', level: 'Nation', place: 'United States', id: 'S. 1187', title: 'Veterans Benefits Claims Modernization Act', summary: 'Requires the VA to accept claims and evidence fully online and report decision times each quarter.', passedLabel: 'Signed Nov 14', eff: '2027-02-12', topic: 'Veterans', cov: 11, vote: 'House and Senate, then signed', changes: ['All claims and evidence accepted online', 'Quarterly public reports on decision times'] },
      { key: 'dk-str', pk: 'dekalb', level: 'County', place: 'DeKalb County, GA', id: 'Ord. 2026-109', title: 'Short-term rental registration', summary: 'Hosts in unincorporated DeKalb register each rental yearly and post a local contact number.', passedLabel: 'Adopted Nov 11', eff: '2027-01-01', topic: 'Housing', cov: 5, photo: 'street', photoAlt: 'Houses behind trees', vote: 'Board of Commissioners, 7–0', changes: ['Hosts register each rental every year', 'A local contact number must be posted'] },
      { key: 'ga-tax', pk: 'ga', level: 'State', place: 'Georgia', id: 'HB 214', title: 'School supply sales tax holiday', summary: 'Creates a yearly two-day sales tax holiday in late July for school supplies under $100 per item.', passedLabel: 'Signed May 6', eff: '2027-01-01', topic: 'Taxes', cov: 9, vote: 'General Assembly, then signed', changes: ['A two-day sales tax holiday each late July', 'Covers school supplies under $100 per item'] },
      { key: 'ga-hf', pk: 'ga', level: 'State', place: 'Georgia', id: 'SB 88', title: 'Hands-free driving fines updated', summary: 'Raises fines for repeat hand-held phone violations and adds a driver-education option for first offenses.', passedLabel: 'Signed Apr 29', eff: null, topic: 'Transportation', cov: 6, vote: 'General Assembly, then signed', changes: ['Higher fines for repeat hand-held phone violations', 'A driver-education option for a first offense'] }
    ];
    const SCOPE = { applies: 'applies here', only: 'only here', inside: 'and inside' };
    const MON = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
    const TODAY = '2026-11-28';
    const s = this.state;
    const d = s.data;
    const follows = d.follows;
    const focus = follows.some((f) => f.id === s.focus) ? s.focus : null;
    const iconOf = (f) => (f.kind === 'place' ? LV[f.level].icon : f.kind === 'topic' ? TI[f.topic] || 'housing' : 'law');
    const soonOf = (l) => !!(l.eff && l.eff > TODAY);
    const anyLevel = Object.keys(s.levels).length === 0;
    const anyTopic = Object.keys(s.topics).length === 0;
    const statusOk = (l) => s.status === 'any' || (s.status === 'effect' ? !soonOf(l) : soonOf(l));
    const matched = LAWS.map((l) => ({ l, by: follows.filter((f) => this.matches(f, l)) })).filter((x) => x.by.length && !d.hidden.includes(x.l.key) && !d.muted.includes(x.l.topic));
    const focused = matched.filter((x) => !focus || x.by.some((f) => f.id === focus));
    const base = focused.filter((x) => (anyTopic || s.topics[x.l.topic]) && statusOk(x.l));
    let shown = base.filter((x) => anyLevel || s.levels[x.l.level]);
    if (s.sort === 'effect') shown = shown.slice().sort((a, b) => { const ea = soonOf(a.l) ? a.l.eff : '9999'; const eb = soonOf(b.l) ? b.l.eff : '9999'; return ea < eb ? -1 : ea > eb ? 1 : 0; });
    const deco = (x) => {
      const l = x.l;
      const soon = soonOf(l);
      const m = soon ? MON[Number(l.eff.slice(5, 7)) - 1] : '';
      return { ...l, ...LV[l.level], icon: TI[l.topic], why: this.label(x.by[0]) + (x.by.length > 1 ? ' and ' + (x.by.length - 1) + ' more' : ''), whyIcon: iconOf(x.by[0]), status: soon ? 'Takes effect ' + m.charAt(0) + m.slice(1).toLowerCase() + ' ' + Number(l.eff.slice(8, 10)) : 'In effect', statusBg: soon ? '#FFFFFF' : '#DCF5D0', statusFg: soon ? '#16181D' : '#2E6B12', statusBorder: soon ? '#16181D' : '#DCF5D0', coverage: l.cov + (l.cov === 1 ? ' story' : ' stories') };
    };
    const withPhoto = shown.filter((x) => x.l.photo).sort((a, b) => b.l.cov - a.l.cov);
    const featureX = s.sort === 'newest' && withPhoto.length ? withPhoto[0] : null;
    const menuItems = (x) => {
      const l = x.l;
      const items = x.by.slice(0, 2).map((f) => ({ label: f.kind === 'law' ? 'Unfollow this law' : 'Unfollow ' + this.label(f), icon: iconOf(f), color: '#16181D', act: () => this.change('Unfollowed ' + this.label(f), (n) => { n.follows = n.follows.filter((y) => y.id !== f.id); }) }));
      if (!x.by.some((f) => f.kind === 'law')) items.push({ label: 'Follow this law', icon: 'law', color: '#16181D', act: () => this.change('Following this law', (n) => { n.follows.push({ id: 'l-' + l.key, kind: 'law', key: l.key, name: l.title, level: l.level, alerts: 'changes' }); }) });
      items.push({ label: 'Mute ' + l.topic, icon: TI[l.topic], color: '#16181D', act: () => this.change('Muted ' + l.topic, (n) => { n.muted.push(l.topic); }) });
      items.push({ label: 'Hide this law', icon: 'hide', color: '#A02A58', act: () => this.change('Hidden from your feed', (n) => { n.hidden.push(l.key); }) });
      return items;
    };
    const laws = shown.filter((x) => !featureX || x.l.key !== featureX.l.key).map((x) => {
      const k = x.l.key;
      const isOpen = !!s.expanded[k];
      const menuOpen = s.menu === k;
      return { ...deco(x), changes: x.l.changes.map((text) => ({ text })), open: isOpen, exp: isOpen ? 'true' : 'false', rot: isOpen ? '180deg' : '0deg', toggle: () => this.setState({ expanded: { ...this.state.expanded, [k]: !this.state.expanded[k] } }), menuOpen, menuExp: menuOpen ? 'true' : 'false', menuBtnBg: menuOpen ? '#F3F1EA' : 'transparent', openMenu: () => this.setState({ menu: this.state.menu === k ? null : k }), items: menuOpen ? menuItems(x) : [] };
    });
    const upcoming = shown.filter((x) => soonOf(x.l)).sort((a, b) => (a.l.eff < b.l.eff ? -1 : 1)).slice(0, 4).map((x) => ({ title: x.l.title, tint: LV[x.l.level].tint, deep: LV[x.l.level].deep, mon: MON[Number(x.l.eff.slice(5, 7)) - 1], day: Number(x.l.eff.slice(8, 10)) }));
    const tiles = ['Nation', 'State', 'County', 'City'].map((name) => {
      const sel = !!s.levels[name];
      const c = LV[name];
      const n = base.filter((x) => x.l.level === name).length;
      return { name, icon: c.icon, solid: c.solid, ink: c.ink, count: n, caption: n === 1 ? c.plural.replace(/s$/, '') : c.plural, pressed: sel ? 'true' : 'false', fade: anyLevel || sel ? '1' : '0.4', ring: sel ? '0 0 0 3px #FAFAF7, 0 0 0 5px ' + c.solid : 'none', pick: () => { const x = { ...this.state.levels }; if (x[name]) delete x[name]; else x[name] = true; this.setState({ levels: x }); } };
    });
    const chips = follows.map((f) => {
      const sel = focus === f.id;
      const c = f.kind === 'place' ? LV[f.level] : null;
      return { label: f.kind === 'place' ? f.name + ' · ' + SCOPE[f.scope] : this.label(f), icon: iconOf(f), count: matched.filter((x) => x.by.some((y) => y.id === f.id)).length, pressed: sel ? 'true' : 'false', bg: sel ? (c ? c.solid : '#16181D') : (c ? c.tint : '#FFFFFF'), fg: sel ? (c ? c.ink : '#FFFFFF') : (c ? c.deep : '#16181D'), border: sel ? (c ? c.solid : '#16181D') : (c ? c.tint : '#E7E6E1'), pick: () => this.setState({ focus: sel ? null : f.id }) };
    });
    const on = (v) => ({ border: v ? '#16181D' : '#E7E6E1', bg: v ? '#16181D' : '#FFFFFF', fg: v ? '#FFFFFF' : '#16181D', pressed: v ? 'true' : 'false' });
    const topicList = Object.keys(TI).map((name) => ({ name, icon: TI[name], ...on(!!s.topics[name]), pick: () => { const x = { ...this.state.topics }; if (x[name]) delete x[name]; else x[name] = true; this.setState({ topics: x }); } }));
    const ST = [['any', 'Any'], ['effect', 'In effect'], ['soon', 'Taking effect']];
    const statuses = ST.map(([k, name]) => ({ name, ...on(s.status === k), pick: () => this.setState({ status: k }) }));
    const sorts = [['newest', 'Newest'], ['effect', 'Taking effect']].map(([k, label]) => { const sel = s.sort === k; return { label, pressed: sel ? 'true' : 'false', border: sel ? '#E7E6E1' : 'transparent', bg: sel ? '#FFFFFF' : 'transparent', fg: sel ? '#16181D' : '#6B7080', pick: () => this.setState({ sort: k }) }; });
    const grp = (k) => () => this.setState({ open: { ...this.state.open, [k]: !this.state.open[k] } });
    const SUG = [
      { id: 'p-dekalb', kind: 'place', pk: 'dekalb', name: 'DeKalb County', level: 'County', scope: 'applies', alerts: 'passed', topics: [] },
      { id: 'p-ga', kind: 'place', pk: 'ga', name: 'Georgia', level: 'State', scope: 'only', alerts: 'feed', topics: [] },
      { id: 't-housing-ga', kind: 'topic', topic: 'Housing', area: 'ga', areaName: 'Georgia', alerts: 'feed' },
      { id: 'p-us', kind: 'place', pk: 'us', name: 'Congress', level: 'Nation', scope: 'only', alerts: 'feed', topics: [] }
    ];
    const suggest = SUG.filter((g) => !follows.some((f) => f.id === g.id)).map((g) => { const c = g.kind === 'place' ? LV[g.level] : null; return { label: this.label(g), icon: iconOf(g), bg: c ? c.solid : '#16181D', fg: c ? c.ink : '#FFFFFF', add: () => this.change('Following ' + this.label(g), (n) => { n.follows.push(g); }) }; });
    const topicCount = Object.keys(s.topics).length;
    const total = shown.length;
    const focusF = follows.find((f) => f.id === focus);
    return {
      followCount: follows.length,
      hasFollows: follows.length > 0,
      noFollows: follows.length === 0,
      heading: focusF ? 'From ' + this.label(focusF) : 'Your feed',
      countLabel: follows.length ? total + (total === 1 ? ' law' : ' laws') + ' from ' + follows.length + (follows.length === 1 ? ' follow' : ' follows') + (d.muted.length || d.hidden.length ? ' · ' + (d.muted.length + d.hidden.length) + ' muted or hidden' : '') : 'Nothing followed yet',
      sorts,
      chips,
      showAll: () => this.setState({ focus: null }),
      allCount: matched.length,
      allPressed: focus ? 'false' : 'true',
      allBg: focus ? '#FFFFFF' : '#16181D',
      allFg: focus ? '#16181D' : '#FFFFFF',
      allBorder: focus ? '#E7E6E1' : '#16181D',
      tiles,
      topics: topicList,
      statuses,
      statusName: ST.find((x) => x[0] === s.status)[1],
      hasTopicCount: topicCount > 0,
      topicCount,
      openTopic: !!s.open.topic, exTopic: s.open.topic ? 'true' : 'false', rotTopic: s.open.topic ? '180deg' : '0deg', tgTopic: grp('topic'),
      openStatus: !!s.open.status, exStatus: s.open.status ? 'true' : 'false', rotStatus: s.open.status ? '180deg' : '0deg', tgStatus: grp('status'),
      openPassed: !!s.open.passed, exPassed: s.open.passed ? 'true' : 'false', rotPassed: s.open.passed ? '180deg' : '0deg', tgPassed: grp('passed'),
      hasFeature: !!featureX,
      feature: featureX ? deco(featureX) : { photo: '', photoAlt: '' },
      laws,
      empty: follows.length > 0 && total === 0,
      upcoming,
      noUpcoming: upcoming.length === 0,
      suggest,
      menuIsOpen: !!s.menu,
      closeMenu: () => this.setState({ menu: null }),
      hasToast: !!s.toast,
      toastText: s.toast ? s.toast.text : '',
      undo: () => this.undoChange(),
      clearAll: () => this.setState({ levels: {}, topics: {}, status: 'any', focus: null })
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
<nav className="hdr-nav" aria-label="Main" style={{display: "flex", flexWrap: "wrap", gap: "4px", fontSize: "14px", fontWeight: "500"}}><a href="/" style={{padding: "8px 14px", borderRadius: "999px", background: "#16181D", color: "#FFFFFF"}}>Your feed</a>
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
<main className="pg pt" style={{maxWidth: "1280px", margin: "0 auto", padding: "36px 32px 96px", boxSizing: "border-box"}}><div style={{display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "20px"}}><div style={{flex: "1 1 420px"}}><span style={{display: "inline-flex", alignItems: "center", gap: "6px", padding: "4px 10px", borderRadius: "999px", background: "#EFEEE9", fontSize: "12px", fontWeight: "500", color: "#3D404A"}}><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#3D404A" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2" />
<path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>
Built on this device</span>
{' '}
<h1 className="h1" style={{margin: "12px 0 8px", fontFamily: "'Instrument Serif', serif", fontWeight: "400", fontSize: "54px", lineHeight: "1.04", letterSpacing: "-0.01em"}}>{v.heading}</h1>
{' '}
<p style={{margin: "0", color: "#6B7080"}}>{v.countLabel}</p></div>
{' '}
{(v.hasFollows) ? (<>
<div className="seg" role="group" aria-label="Sort" style={{display: "flex", gap: "2px", padding: "4px", background: "#EFEEE9", borderRadius: "999px"}}>{(v.sorts || []).map((s, i1) => (<React.Fragment key={i1}>
<button onClick={s?.pick} aria-pressed={s?.pressed} style={{height: "36px", padding: "0 16px", borderRadius: "999px", border: `1px solid ${s?.border ?? ""}`, background: s?.bg, color: s?.fg, fontSize: "14px", fontWeight: "500"}}>{s?.label}</button>
</React.Fragment>))}</div>
</>) : null}</div>
{' '}
{(v.hasFollows) ? (<>
<div style={{marginTop: "22px"}}><div style={{display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: "8px"}}><h2 style={{margin: "0", fontSize: "12px", fontWeight: "600", letterSpacing: "0.08em", textTransform: "uppercase", color: "#6B7080"}}>Following</h2>
{' '}
<a href="/following" style={{fontSize: "13px", fontWeight: "600", color: "#3E3EA8"}}>Manage</a></div>
{' '}
<div className="frail" role="group" aria-label="Show laws from"><button onClick={v.showAll} aria-pressed={v.allPressed} style={{height: "40px", padding: "0 14px", borderRadius: "999px", border: `1px solid ${v.allBorder ?? ""}`, background: v.allBg, color: v.allFg, fontSize: "13px", fontWeight: "600"}}>All{' '}
<span style={{fontFamily: "'JetBrains Mono', monospace", fontWeight: "400"}}>{v.allCount}</span></button>
{' '}
{(v.chips || []).map((c, i2) => (<React.Fragment key={i2}>
<button onClick={c?.pick} aria-pressed={c?.pressed} style={{display: "inline-flex", alignItems: "center", gap: "7px", height: "40px", padding: "0 14px 0 11px", borderRadius: "999px", border: `1px solid ${c?.border ?? ""}`, background: c?.bg, color: c?.fg, fontSize: "13px", fontWeight: "600"}}><span className={`ic i-${c?.icon ?? ""}`} style={{width: "15px", height: "15px"}} />
{c?.label}
<span style={{fontFamily: "'JetBrains Mono', monospace", fontWeight: "400", opacity: "0.75"}}>{c?.count}</span></button>
</React.Fragment>))}
{' '}
<a href="/place" style={{display: "inline-flex", alignItems: "center", gap: "6px", height: "40px", padding: "0 14px", borderRadius: "999px", border: "1px dashed #A9A79F", fontSize: "13px", fontWeight: "600", boxSizing: "border-box"}}><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#16181D" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>
Follow more</a></div></div>
{' '}
<div className="tiles" role="group" aria-label="Filter by level" style={{display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "12px", marginTop: "22px"}}>{(v.tiles || []).map((t, i3) => (<React.Fragment key={i3}>
<button className="tile" onClick={t?.pick} aria-pressed={t?.pressed} style={{"--i": i3, display: "flex", flexDirection: "column", gap: "8px", minHeight: "120px", padding: "18px 20px", border: "0", borderRadius: "18px", background: t?.solid, color: t?.ink, textAlign: "left", opacity: t?.fade, boxShadow: t?.ring}}><span className="tile-top" style={{display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%"}}><span className={`ic i-${t?.icon ?? ""}`} style={{width: "28px", height: "28px"}} />
{' '}
<span className="tile-name" style={{fontSize: "12px", fontWeight: "600", letterSpacing: "0.08em", textTransform: "uppercase"}}>{t?.name}</span></span>
{' '}
<span className="tile-count" style={{fontFamily: "'Instrument Serif', serif", fontSize: "50px", lineHeight: "0.9"}}>{t?.count}</span>
{' '}
<span className="tile-cap" style={{fontSize: "13px"}}>{t?.caption}</span>
{' '}
<span className="tile-short" style={{display: "none", fontSize: "11px", fontWeight: "600"}}>{t?.name}</span></button>
</React.Fragment>))}</div>
{' '}
<div className="cols" style={{display: "flex", flexWrap: "wrap", gap: "32px", marginTop: "32px", alignItems: "flex-start"}}><aside className="rail-l" aria-label="Filters" style={{flex: "1 1 220px", maxWidth: "250px", display: "flex", flexDirection: "column"}}><section style={{borderTop: "1px solid #E7E6E1", padding: "4px 0 14px"}}><button onClick={v.tgTopic} aria-expanded={v.exTopic} style={{width: "100%", height: "44px", padding: "0", border: "0", background: "none", display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: "12px", fontWeight: "600", letterSpacing: "0.08em", textTransform: "uppercase", color: "#6B7080"}}>Topic{' '}
<span style={{display: "flex", alignItems: "center", gap: "8px"}}>{(v.hasTopicCount) ? (<>
<span style={{minWidth: "20px", height: "20px", padding: "0 6px", boxSizing: "border-box", borderRadius: "999px", background: "#16181D", color: "#FFFFFF", fontSize: "11px", display: "grid", placeItems: "center", letterSpacing: "0"}}>{v.topicCount}</span>
</>) : null}
{' '}
<svg className="chev" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6B7080" strokeWidth="2" strokeLinecap="round" aria-hidden="true" style={{transform: `rotate(${v.rotTopic ?? ""})`}}><path d="M6 9l6 6 6-6" /></svg></span></button>
{' '}
{(v.openTopic) ? (<>
<div style={{display: "flex", flexWrap: "wrap", gap: "6px"}}>{(v.topics || []).map((t, i4) => (<React.Fragment key={i4}>
<button onClick={t?.pick} aria-pressed={t?.pressed} style={{display: "inline-flex", alignItems: "center", gap: "6px", height: "34px", padding: "0 12px 0 10px", borderRadius: "999px", border: `1px solid ${t?.border ?? ""}`, background: t?.bg, color: t?.fg, fontSize: "13px", fontWeight: "500"}}><span className={`ic i-${t?.icon ?? ""}`} style={{width: "14px", height: "14px"}} />
{t?.name}</button>
</React.Fragment>))}</div>
</>) : null}</section>
{' '}
<section style={{borderTop: "1px solid #E7E6E1", padding: "4px 0 14px"}}><button onClick={v.tgStatus} aria-expanded={v.exStatus} style={{width: "100%", height: "44px", padding: "0", border: "0", background: "none", display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: "12px", fontWeight: "600", letterSpacing: "0.08em", textTransform: "uppercase", color: "#6B7080"}}>Status{' '}
<span style={{display: "flex", alignItems: "center", gap: "8px"}}><span style={{fontSize: "12px", fontWeight: "500", letterSpacing: "0", textTransform: "none", color: "#16181D"}}>{v.statusName}</span>
{' '}
<svg className="chev" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6B7080" strokeWidth="2" strokeLinecap="round" aria-hidden="true" style={{transform: `rotate(${v.rotStatus ?? ""})`}}><path d="M6 9l6 6 6-6" /></svg></span></button>
{' '}
{(v.openStatus) ? (<>
<div style={{display: "flex", flexWrap: "wrap", gap: "6px"}}>{(v.statuses || []).map((st, i5) => (<React.Fragment key={i5}>
<button onClick={st?.pick} aria-pressed={st?.pressed} style={{height: "34px", padding: "0 12px", borderRadius: "999px", border: `1px solid ${st?.border ?? ""}`, background: st?.bg, color: st?.fg, fontSize: "13px", fontWeight: "500"}}>{st?.name}</button>
</React.Fragment>))}</div>
</>) : null}</section>
{' '}
<section style={{borderTop: "1px solid #E7E6E1", borderBottom: "1px solid #E7E6E1", padding: "4px 0 14px"}}><button onClick={v.tgPassed} aria-expanded={v.exPassed} style={{width: "100%", height: "44px", padding: "0", border: "0", background: "none", display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: "12px", fontWeight: "600", letterSpacing: "0.08em", textTransform: "uppercase", color: "#6B7080"}}>Dates{' '}
<span style={{display: "flex", alignItems: "center", gap: "8px"}}><span style={{fontSize: "12px", fontWeight: "500", letterSpacing: "0", textTransform: "none", color: "#16181D"}}>Any time</span>
{' '}
<svg className="chev" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6B7080" strokeWidth="2" strokeLinecap="round" aria-hidden="true" style={{transform: `rotate(${v.rotPassed ?? ""})`}}><path d="M6 9l6 6 6-6" /></svg></span></button>
{' '}
{(v.openPassed) ? (<>
<div style={{display: "flex", flexDirection: "column", gap: "10px"}}><label htmlFor="passed" style={{fontSize: "13px", color: "#6B7080"}}>Passed</label>
{' '}
<select id="passed" style={{height: "44px", padding: "0 12px", border: "1px solid #E7E6E1", borderRadius: "10px", background: "#FFFFFF", fontSize: "14px", color: "#16181D"}}><option>Any time</option>
<option>Last 7 days</option>
<option>Last 30 days</option>
<option>This year</option></select>
{' '}
<label htmlFor="eff" style={{fontSize: "13px", color: "#6B7080"}}>Takes effect</label>
{' '}
<select id="eff" style={{height: "44px", padding: "0 12px", border: "1px solid #E7E6E1", borderRadius: "10px", background: "#FFFFFF", fontSize: "14px", color: "#16181D"}}><option>Any time</option>
<option>Next 7 days</option>
<option>Next 30 days</option>
<option>Next 90 days</option></select></div>
</>) : null}</section>
{' '}
<button onClick={v.clearAll} style={{alignSelf: "flex-start", marginTop: "14px", padding: "0", border: "0", background: "none", fontSize: "14px", fontWeight: "500", color: "#3E3EA8", textDecoration: "underline", textUnderlineOffset: "3px"}}>Clear filters</button></aside>
{' '}
<section aria-label="Laws" style={{flex: "999 1 520px", minWidth: "0", display: "flex", flexDirection: "column", gap: "14px"}}>{(v.hasFeature) ? (<>
<article style={{display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", background: "#FFFFFF", border: "1px solid #E7E6E1", borderRadius: "18px", overflow: "hidden"}}><div className={`ph feat-ph ph-${v.feature?.photo ?? ""}`} role="img" aria-label={v.feature?.photoAlt} style={{minHeight: "210px"}} />
{' '}
<div className="feat-body" style={{padding: "24px 26px", display: "flex", flexDirection: "column", gap: "12px"}}><span style={{display: "flex", alignItems: "center", gap: "6px", fontSize: "12px", color: "#6B7080"}}><span className={`ic i-${v.feature?.whyIcon ?? ""}`} style={{width: "13px", height: "13px"}} />
Most covered · from {v.feature?.why}</span>
{' '}
<div style={{display: "flex", flexWrap: "wrap", alignItems: "center", gap: "10px", fontSize: "13px"}}><span style={{display: "inline-flex", alignItems: "center", gap: "6px", padding: "4px 10px", borderRadius: "999px", background: v.feature?.tint, color: v.feature?.deep, fontSize: "12px", fontWeight: "600"}}><span style={{width: "7px", height: "7px", borderRadius: "50%", background: v.feature?.hue}} />
{v.feature?.level}</span>
{' '}
<span style={{color: "#6B7080"}}>{v.feature?.place}</span>
{' '}
<span style={{fontFamily: "'JetBrains Mono', monospace", fontSize: "12px", color: "#6B7080"}}>{v.feature?.id}</span></div>
{' '}
<h2 className="feat-title" style={{margin: "0", fontFamily: "'Instrument Serif', serif", fontWeight: "400", fontSize: "36px", lineHeight: "1.08"}}><a href="/law">{v.feature?.title}</a></h2>
{' '}
<p style={{margin: "0", color: "#3D404A", lineHeight: "1.55"}}>{v.feature?.summary}</p>
{' '}
<div style={{display: "flex", flexWrap: "wrap", alignItems: "center", gap: "8px 16px", marginTop: "auto", fontSize: "13px", color: "#6B7080"}}><span style={{display: "inline-flex", alignItems: "center", gap: "6px", padding: "5px 10px", borderRadius: "999px", background: v.feature?.statusBg, color: v.feature?.statusFg, border: `1px solid ${v.feature?.statusBorder ?? ""}`, fontWeight: "500"}}>{v.feature?.status}</span>
{' '}
<span style={{display: "inline-flex", alignItems: "center", gap: "6px"}}><span className={`ic i-${v.feature?.icon ?? ""}`} style={{width: "15px", height: "15px"}} />
{v.feature?.topic}</span>
{' '}
<span style={{fontWeight: "600", color: "#16181D"}}>{v.feature?.coverage}</span></div></div></article>
</>) : null}
{' '}
{(v.laws || []).map((law, i6) => (<React.Fragment key={i6}>
<article className="card" style={{"--i": i6, position: "relative", background: "#FFFFFF", border: "1px solid #E7E6E1", borderRadius: "16px", padding: "16px 24px 12px", display: "flex", flexDirection: "column", gap: "10px"}}><span style={{display: "flex", alignItems: "center", gap: "6px", fontSize: "12px", color: "#6B7080"}}><span className={`ic i-${law?.whyIcon ?? ""}`} style={{width: "13px", height: "13px"}} />
From {law?.why}</span>
{' '}
<div className="card-top" style={{display: "flex", flexWrap: "nowrap", alignItems: "center", gap: "10px", fontSize: "13px"}}><span style={{flex: "none", display: "inline-flex", alignItems: "center", gap: "6px", padding: "4px 10px", borderRadius: "999px", background: law?.tint, color: law?.deep, fontSize: "12px", fontWeight: "600"}}><span style={{width: "7px", height: "7px", borderRadius: "50%", background: law?.hue}} />
{law?.level}</span>
{' '}
<span style={{minWidth: "0", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", color: "#6B7080"}}>{law?.place}</span>
{' '}
<span style={{marginLeft: "auto", flex: "none", whiteSpace: "nowrap", fontFamily: "'JetBrains Mono', monospace", fontSize: "12px", color: "#6B7080"}}>{law?.id}</span></div>
{' '}
<h3 className="card-title" style={{margin: "0", fontFamily: "'Instrument Serif', serif", fontWeight: "400", fontSize: "27px", lineHeight: "1.15"}}><a href="/law">{law?.title}</a></h3>
{' '}
<p style={{margin: "0", color: "#3D404A", lineHeight: "1.55"}}>{law?.summary}</p>
{' '}
<div style={{display: "flex", flexWrap: "wrap", alignItems: "center", gap: "8px 16px", fontSize: "13px", color: "#6B7080"}}><span style={{display: "inline-flex", alignItems: "center", gap: "6px", padding: "5px 10px", borderRadius: "999px", background: law?.statusBg, color: law?.statusFg, border: `1px solid ${law?.statusBorder ?? ""}`, fontWeight: "500"}}><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9" />
<path d="M12 7v5l3 2" /></svg>
{law?.status}</span>
{' '}
<span style={{fontFamily: "'JetBrains Mono', monospace", fontSize: "12px"}}>{law?.passedLabel}</span>
{' '}
<span style={{display: "inline-flex", alignItems: "center", gap: "6px"}}><span className={`ic i-${law?.icon ?? ""}`} style={{width: "15px", height: "15px"}} />
{law?.topic}</span>
{' '}
<span>{law?.coverage}</span>
{' '}
<span className="card-act" style={{marginLeft: "auto", display: "flex", alignItems: "center", gap: "2px", position: "relative"}}><button onClick={law?.toggle} aria-expanded={law?.exp} style={{height: "44px", padding: "0 10px", border: "0", borderRadius: "10px", background: "transparent", display: "inline-flex", alignItems: "center", gap: "6px", fontSize: "13px", fontWeight: "500", color: "#16181D"}}>What changes
<svg className="chev" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#16181D" strokeWidth="2" strokeLinecap="round" aria-hidden="true" style={{transform: `rotate(${law?.rot ?? ""})`}}><path d="M6 9l6 6 6-6" /></svg></button>
{' '}
<button onClick={law?.openMenu} aria-label={`More actions for ${law?.title ?? ""}`} aria-expanded={law?.menuExp} style={{width: "44px", height: "44px", border: "0", borderRadius: "10px", background: law?.menuBtnBg, display: "grid", placeItems: "center"}}><svg width="18" height="18" viewBox="0 0 24 24" fill="#16181D" aria-hidden="true"><circle cx="5" cy="12" r="1.8" />
<circle cx="12" cy="12" r="1.8" />
<circle cx="19" cy="12" r="1.8" /></svg></button>
{' '}
{(law?.menuOpen) ? (<>
<div role="menu" style={{position: "absolute", right: "0", top: "46px", zIndex: "6", width: "260px", padding: "6px", borderRadius: "14px", background: "#FFFFFF", border: "1px solid #E7E6E1", boxShadow: "0 12px 32px rgba(22, 24, 29, 0.16)"}}>{(law?.items || []).map((m, i7) => (<React.Fragment key={i7}>
<button className="mi" role="menuitem" onClick={m?.act} style={{width: "100%", minHeight: "42px", padding: "8px 12px", border: "0", borderRadius: "10px", background: "transparent", display: "flex", alignItems: "center", gap: "10px", textAlign: "left", fontSize: "14px", color: m?.color}}><span className={`ic i-${m?.icon ?? ""}`} style={{width: "15px", height: "15px"}} />
{m?.label}</button>
</React.Fragment>))}</div>
</>) : null}</span></div>
{' '}
{(law?.open) ? (<>
<div style={{display: "flex", flexWrap: "wrap", gap: "16px 28px", padding: "14px 0 10px", borderTop: "1px solid #EFEEE9"}}><ul style={{flex: "1 1 300px", margin: "0", padding: "0", listStyle: "none", display: "flex", flexDirection: "column", gap: "8px"}}>{(law?.changes || []).map((c, i8) => (<React.Fragment key={i8}>
<li style={{display: "flex", gap: "10px", lineHeight: "1.45"}}><span style={{flex: "none", width: "6px", height: "6px", marginTop: "8px", borderRadius: "50%", background: law?.hue}} />
{c?.text}</li>
</React.Fragment>))}</ul>
{' '}
<div style={{flex: "0 1 200px", display: "flex", flexDirection: "column", gap: "6px", fontSize: "13px", color: "#6B7080"}}><span>{law?.vote}</span>
{' '}
<a href="/law" style={{fontWeight: "600", color: "#3E3EA8"}}>Open the full law page</a></div></div>
</>) : null}</article>
</React.Fragment>))}
{' '}
{(v.empty) ? (<>
<div style={{padding: "40px 24px", border: "1px dashed #C9C7BF", borderRadius: "16px", textAlign: "center", color: "#6B7080"}}><p style={{margin: "0 0 12px", fontFamily: "'Instrument Serif', serif", fontSize: "26px", color: "#16181D"}}>Nothing here matches these filters</p>
{' '}
<button onClick={v.clearAll} style={{height: "44px", padding: "0 18px", border: "0", borderRadius: "999px", background: "#16181D", color: "#FFFFFF", fontSize: "14px", fontWeight: "500"}}>Clear filters</button></div>
</>) : null}</section>
{' '}
<aside className="rail-r" aria-label="Upcoming and privacy" style={{flex: "1 1 260px", maxWidth: "320px", display: "flex", flexDirection: "column", gap: "16px"}}><section id="calendar" style={{background: "#FFFFFF", border: "1px solid #E7E6E1", borderRadius: "16px", padding: "20px"}}><h2 style={{margin: "0 0 4px", fontFamily: "'Instrument Serif', serif", fontWeight: "400", fontSize: "26px"}}>Taking effect soon</h2>
{' '}
<p style={{margin: "0 0 12px", fontSize: "13px", color: "#6B7080"}}>From what you follow</p>
{' '}
<div style={{display: "flex", flexDirection: "column", gap: "8px"}}>{(v.upcoming || []).map((u, i9) => (<React.Fragment key={i9}>
<a href="/law" style={{display: "flex", gap: "12px", alignItems: "center"}}><span style={{width: "52px", height: "52px", flex: "none", borderRadius: "12px", background: u?.tint, color: u?.deep, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", fontFamily: "'JetBrains Mono', monospace", lineHeight: "1.05"}}><span style={{fontSize: "10px", fontWeight: "500"}}>{u?.mon}</span>
<span style={{fontSize: "20px", fontWeight: "500"}}>{u?.day}</span></span>
{' '}
<span style={{flex: "1", minWidth: "0", fontSize: "14px", lineHeight: "1.35"}}>{u?.title}</span></a>
</React.Fragment>))}
{' '}
{(v.noUpcoming) ? (<>
<p style={{margin: "0", fontSize: "14px", color: "#6B7080"}}>Everything here is already in effect.</p>
</>) : null}</div></section>
{' '}
<section style={{background: "#16181D", color: "#FFFFFF", borderRadius: "16px", padding: "22px"}}><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#F5B83D" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2" />
<path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>
{' '}
<h2 style={{margin: "10px 0 6px", fontFamily: "'Instrument Serif', serif", fontWeight: "400", fontSize: "27px", lineHeight: "1.1"}}>Your follows stay on this device</h2>
{' '}
<p style={{margin: "0 0 16px", fontSize: "14px", lineHeight: "1.5", color: "#C9CAD1"}}>No account and no tracking. Enacted downloads public law data and builds this feed here, in your browser.</p>
{' '}
<a href="/following" style={{height: "44px", display: "grid", placeItems: "center", borderRadius: "999px", background: "#F5B83D", color: "#16181D", fontSize: "14px", fontWeight: "600"}}>Manage what you follow</a></section></aside></div>
</>) : null}
{' '}
{(v.noFollows) ? (<>
<section style={{marginTop: "28px", padding: "36px 28px", borderRadius: "20px", background: "#FFFFFF", border: "1px solid #E7E6E1", textAlign: "center"}}><h2 style={{margin: "0 0 8px", fontFamily: "'Instrument Serif', serif", fontWeight: "400", fontSize: "34px"}}>Your feed is empty</h2>
{' '}
<p style={{margin: "0 auto 20px", maxWidth: "520px", color: "#3D404A", lineHeight: "1.55"}}>Follow a place, a topic or a law, and everything that passes there shows up here. Your choices stay on this device.</p>
{' '}
<div style={{display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "8px"}}>{(v.suggest || []).map((g, i10) => (<React.Fragment key={i10}>
<button onClick={g?.add} style={{display: "inline-flex", alignItems: "center", gap: "7px", height: "44px", padding: "0 16px 0 13px", borderRadius: "999px", border: "0", background: g?.bg, color: g?.fg, fontSize: "14px", fontWeight: "600"}}><span className={`ic i-${g?.icon ?? ""}`} style={{width: "16px", height: "16px"}} />
Follow {g?.label}</button>
</React.Fragment>))}</div>
{' '}
<a href="/place" style={{display: "inline-block", marginTop: "16px", fontSize: "14px", fontWeight: "600", color: "#3E3EA8"}}>Or explore places</a></section>
</>) : null}</main>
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
{(v.menuIsOpen) ? (<>
<button onClick={v.closeMenu} aria-label="Close menu" style={{position: "fixed", inset: "0", zIndex: "5", border: "0", background: "transparent"}} />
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

export default MainPage;
