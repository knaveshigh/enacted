'use client';
/* Generated from the mockup's Calendar.dc.html by convert.mjs. Edit the mockup template, then regenerate. */
/* eslint-disable */
import React from 'react';
import { DCLogic } from '../lib/dc';

const CSS = "\nbody{margin:0;background:#FAFAF7}\na{color:#16181D;text-decoration:none}a:hover{color:#3E3EA8}\nbutton,input,select{font-family:inherit}button{cursor:pointer}\n.ic{display:inline-block;flex:none;width:18px;height:18px;background:currentColor;border-radius:50%;opacity:.35;-webkit-mask:center/contain no-repeat;mask:center/contain no-repeat}\n.ph{background:#E9E7E0 center/cover no-repeat}\n.i-nation{-webkit-mask-image:url(/assets/icons/nation.png);mask-image:url(/assets/icons/nation.png);opacity:1;border-radius:0}\n.i-state{-webkit-mask-image:url(/assets/icons/state.png);mask-image:url(/assets/icons/state.png);opacity:1;border-radius:0}\n.i-county{-webkit-mask-image:url(/assets/icons/county.png);mask-image:url(/assets/icons/county.png);opacity:1;border-radius:0}\n.i-city{-webkit-mask-image:url(/assets/icons/city.png);mask-image:url(/assets/icons/city.png);opacity:1;border-radius:0}\n.i-housing{-webkit-mask-image:url(/assets/icons/housing.png);mask-image:url(/assets/icons/housing.png);opacity:1;border-radius:0}\n.i-taxes{-webkit-mask-image:url(/assets/icons/taxes.png);mask-image:url(/assets/icons/taxes.png);opacity:1;border-radius:0}\n.i-transportation{-webkit-mask-image:url(/assets/icons/transportation.png);mask-image:url(/assets/icons/transportation.png);opacity:1;border-radius:0}\n.i-environment{-webkit-mask-image:url(/assets/icons/environment.png);mask-image:url(/assets/icons/environment.png);opacity:1;border-radius:0}\n.i-labor{-webkit-mask-image:url(/assets/icons/labor.png);mask-image:url(/assets/icons/labor.png);opacity:1;border-radius:0}\n.i-health{-webkit-mask-image:url(/assets/icons/health.png);mask-image:url(/assets/icons/health.png);opacity:1;border-radius:0}\n.i-infrastructure{-webkit-mask-image:url(/assets/icons/infrastructure.png);mask-image:url(/assets/icons/infrastructure.png);opacity:1;border-radius:0}\n.i-veterans{-webkit-mask-image:url(/assets/icons/veterans.png);mask-image:url(/assets/icons/veterans.png);opacity:1;border-radius:0}\n.i-business{-webkit-mask-image:url(/assets/icons/business.png);mask-image:url(/assets/icons/business.png);opacity:1;border-radius:0}\n.i-safety{-webkit-mask-image:url(/assets/icons/safety.png);mask-image:url(/assets/icons/safety.png);opacity:1;border-radius:0}\n.i-education{-webkit-mask-image:url(/assets/icons/education.png);mask-image:url(/assets/icons/education.png);opacity:1;border-radius:0}\n.i-renters{-webkit-mask-image:url(/assets/icons/renters.png);mask-image:url(/assets/icons/renters.png);opacity:1;border-radius:0}\n.i-builders{-webkit-mask-image:url(/assets/icons/builders.png);mask-image:url(/assets/icons/builders.png);opacity:1;border-radius:0}\n.ph-georgia{background-image:url(/assets/photos/georgia.jpg)}\n.ph-rural{background-image:url(/assets/photos/rural.jpg)}\n.ph-cottage{background-image:url(/assets/photos/cottage.jpg)}\n.ph-street{background-image:url(/assets/photos/street.jpg)}\n.ph-meeting{background-image:url(/assets/photos/meeting.jpg)}\n.i-law{-webkit-mask-image:url(/assets/icons/law.png);mask-image:url(/assets/icons/law.png);opacity:1;border-radius:0}\n.i-hide{-webkit-mask-image:url(/assets/icons/hide.png);mask-image:url(/assets/icons/hide.png);opacity:1;border-radius:0}\n.chev{transition:transform .2s ease}.tile{transition:transform .15s ease}.tile:hover{transform:translateY(-2px)}\n.frail{display:flex;flex-wrap:wrap;gap:8px}.mi:hover{background:#F3F1EA}\n/* Motion: small, purposeful, and off when the reader asks for reduced motion. */\n@keyframes rise{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}\n@keyframes pageIn{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}\n@keyframes dotIn{0%{opacity:0;transform:translateY(-7px) scale(.4)}70%{transform:translateY(1px) scale(1.15)}100%{opacity:1;transform:none}}\n@keyframes dotHop{0%,100%{transform:none}40%{transform:translateY(-5px)}}\n@keyframes popA{0%{transform:scale(1)}40%{transform:scale(1.35)}100%{transform:scale(1)}}\n@keyframes popB{0%{transform:scale(1)}40%{transform:scale(1.35)}100%{transform:scale(1)}}\n@keyframes toastIn{from{opacity:0;translate:0 18px}to{opacity:1;translate:0 0}}\n@keyframes accIn{from{opacity:0;transform:translateY(-5px)}to{opacity:1;transform:none}}\n@keyframes menuIn{from{opacity:0;transform:translateY(-4px) scale(.97)}to{opacity:1;transform:none}}\n@keyframes sheetUp{from{transform:translateY(100%)}to{transform:none}}\n@keyframes fadeIn{from{opacity:0}to{opacity:1}}\n@keyframes grow{from{transform:scaleX(0)}to{transform:none}}\n@keyframes mark{to{background-size:100% 100%}}\n@keyframes develop{from{filter:saturate(.15) brightness(1.08);transform:scale(1.035)}to{filter:none;transform:none}}\n@keyframes drawA{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}\n@keyframes drawB{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}\n@keyframes chipA{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:none}}\n@keyframes chipB{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:none}}\n@keyframes ring{0%{box-shadow:0 0 0 0 rgba(22,24,29,.35)}100%{box-shadow:0 0 0 9px rgba(22,24,29,0)}}\nmain{animation:pageIn .45s cubic-bezier(.2,.7,.2,1) backwards}\n.dots>span{animation:dotIn .5s cubic-bezier(.3,1.4,.5,1) both}.dots>span:nth-child(2){animation-delay:.07s}.dots>span:nth-child(3){animation-delay:.14s}.dots>span:nth-child(4){animation-delay:.21s}\na:hover>.dots>span,a:focus-visible>.dots>span{animation:dotHop .5s ease both}a:hover>.dots>span:nth-child(2){animation-delay:.06s}a:hover>.dots>span:nth-child(3){animation-delay:.12s}a:hover>.dots>span:nth-child(4){animation-delay:.18s}\n.fc{display:inline-block;animation:popA .45s cubic-bezier(.3,1.6,.5,1)}.fc1,.fc3,.fc5,.fc7,.fc9,.fc11,.fc13,.fc15,.fc17,.fc19,.fc21,.fc23,.fc25,.fc27,.fc29,.fc31,.fc33,.fc35,.fc37,.fc39,.fc41,.fc43,.fc45,.fc47,.fc49,.fc51,.fc53,.fc55,.fc57,.fc59,.fc61,.fc63,.fc65,.fc67,.fc69,.fc71,.fc73,.fc75,.fc77,.fc79{animation-name:popB}\nbutton{transition:background-color .18s ease,color .18s ease,border-color .18s ease,box-shadow .18s ease,transform .12s ease,opacity .18s ease}button:active{transform:scale(.97)}\n.lcard,.card,.tcard,.tile{animation:rise .5s cubic-bezier(.2,.7,.2,1) backwards;animation-delay:calc(min(var(--i,0),8) * 45ms)}\n.lcard,.card{transition:transform .2s ease,box-shadow .2s ease,border-color .2s ease}.lcard:hover,.card:hover{transform:translateY(-2px);box-shadow:0 12px 28px -16px rgba(22,24,29,.35);border-color:#D8D6CE!important}\n.lc-ph,.card .ph{transition:transform .6s cubic-bezier(.2,.7,.2,1)}.lcard:hover .lc-ph,.card:hover .ph{transform:scale(1.04)}\n.feat-ph{transition:transform 1.2s cubic-bezier(.2,.7,.2,1)}.feat:hover .feat-ph{transform:scale(1.04)}\n.hero-ph{animation:develop 1.2s cubic-bezier(.2,.7,.2,1) both}\n.toast{animation:toastIn .35s cubic-bezier(.2,.9,.3,1.25) both}\n[aria-expanded=\"true\"]+*{animation:accIn .28s cubic-bezier(.2,.7,.2,1) both}\n.chev{transition:transform .28s cubic-bezier(.3,1.5,.5,1)}\n[role=\"menu\"]{transform-origin:top right;animation:menuIn .18s ease-out both}\n.sheet{animation:sheetUp .34s cubic-bezier(.2,.9,.3,1) both}.scrim{animation:fadeIn .25s ease both}.fsheet{animation:menuIn .22s ease-out both}\n.bar{transition:width .55s cubic-bezier(.2,.8,.2,1)}.tc-bar>span,.grow{transform-origin:left center;animation:grow .7s cubic-bezier(.2,.8,.2,1) both;animation-delay:calc(min(var(--i,0),8) * 45ms + .15s)}\n.mp{transition:fill .45s ease,opacity .12s ease}\n.sel-line{stroke-dasharray:1;stroke-dashoffset:0}.drawA{animation:drawA .7s cubic-bezier(.3,.7,.2,1) both}.drawB{animation:drawB .7s cubic-bezier(.3,.7,.2,1) both}\n.swapA .cal-chip{animation:chipA .35s ease both}.swapB .cal-chip{animation:chipB .35s ease both}.cal-cell{transition:background-color .15s ease,box-shadow .2s ease}.today{animation:ring 1.4s .6s ease-out 2}\nmark.hl{background:linear-gradient(#FCE7A8,#FCE7A8) no-repeat 0 0/0% 100%;animation:mark .6s .3s cubic-bezier(.2,.8,.2,1) forwards}\n.knob{transition:transform .22s cubic-bezier(.3,1.5,.5,1)}.track{transition:background-color .2s ease}\n.lp{position:relative;overflow:hidden}.lp::after{content:\"\";position:absolute;left:0;right:0;bottom:0;height:3px;background:#F5B83D;transform:scaleX(0);transform-origin:left}.lp:active::after{transform:scaleX(1);transition:transform .45s linear}\n.obar{transition:background-color .35s ease}\n@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:.01ms!important;animation-delay:0s!important;animation-iteration-count:1!important;transition-duration:.01ms!important}}\n@media (max-width:640px){\n.hdr-in{padding:10px 16px!important;gap:8px!important}.hdr-logo{margin-right:auto}.hdr-word{font-size:27px!important}.hdr-search{display:none!important}.hdr-sample{order:1;font-size:11px!important;padding:3px 8px!important}.hdr-sbtn{order:2;display:grid!important}.hdr-sign{order:3;padding:12px 14px!important;font-size:13px!important;gap:6px!important}.fol-t{display:none}\n.fsheet{animation-name:sheetUp!important}.hdr-nav{order:9;flex-basis:100%;display:grid!important;grid-template-columns:repeat(5,minmax(0,1fr));gap:2px!important;font-size:13px!important}.hdr-nav a{padding:12px 0!important;text-align:center}.nav-x{display:none}.nav-more{display:block!important}\n.pg{padding-left:16px!important;padding-right:16px!important}.pt{padding-top:20px!important}.cols{gap:24px!important;margin-top:24px!important}.rail-l,.rail-r{max-width:none!important;flex-basis:100%!important}.h2{font-size:30px!important}\n.seg{width:100%;box-sizing:border-box}.seg button{flex:1;padding:0 6px!important}.hero-ph{min-height:210px!important;flex-basis:100%!important}\n.frail{flex-wrap:nowrap;overflow-x:auto;margin:0 -16px;padding:0 16px 4px;scrollbar-width:none}.frail::-webkit-scrollbar{display:none}.frail>*{flex:none}.toast{left:16px!important;right:16px!important;transform:none!important;bottom:16px!important}\n.lcard{padding:14px!important;gap:12px!important;border-radius:16px!important}.lc-t{font-size:21px!important}.lc-s{font-size:13.5px!important;display:-webkit-box!important;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}.lc-ph{width:72px!important;height:72px!important;align-self:flex-start!important;border-radius:12px!important}.lc-id,.lc-cov{display:none}.foot{padding-top:28px!important;padding-bottom:32px!important;gap:24px!important}\n.h1{font-size:40px!important}.cal-ctl{width:100%}.cal-ctl>.seg{flex:1 1 0}.cal-m{font-size:26px!important}.cal-sum{order:3;width:100%}.cal-cell{min-height:50px!important;padding:5px 2px!important;align-items:center!important;gap:4px!important}.cal-cell>span:first-child{justify-content:center!important}.cal-chip,.cal-n{display:none!important}.cal-dots{display:flex!important}.cal-legend{padding:10px 14px!important}\n}\n.cal-cell{transition:background .12s ease}.cal-cell:hover{background:#F6F5F0!important}.cal-dots{display:none}\n";

class CalendarPage extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { data: this.loadStore(), m: 1, src: 'mine', view: 'month', sel: '2026-12-01', feeds: false, note: null };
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
    const LAWS = (typeof window !== 'undefined' && window.__enacted && window.__enacted.live) ? window.__enacted.laws : [
      { key: 'dk-tenant', pk: 'dekalb', level: 'County', place: 'DeKalb County, GA', id: 'Ord. 2026-117', title: 'Tenant right-to-counsel pilot', summary: 'Funds free legal help for tenants facing eviction on two magistrate court calendars.', passed: '2026-11-26', eff: '2026-12-01', topic: 'Housing', sub: 'Renters', cov: 6 },
      { key: 'dk-tree', pk: 'dekalb', level: 'County', place: 'DeKalb County, GA', id: 'Ord. 2026-114', title: 'Tree canopy replanting fee update', summary: 'Raises the fee developers pay per removed canopy tree and sends it to a fund for street-tree planting.', passed: '2026-11-25', eff: '2026-12-15', topic: 'Environment', sub: 'Trees', cov: 3 },
      { key: 'tk-dine', pk: 'tucker', level: 'City', place: 'Tucker, GA', id: 'Ord. 2026-22', title: 'Sidewalk dining permits move online', summary: 'Restaurants apply and renew sidewalk seating permits online; the paper application is retired.', passed: '2026-11-24', eff: null, topic: 'Business', sub: 'Permits', cov: 1 },
      { key: 'mi-sick', pk: 'mi', level: 'State', place: 'Michigan', id: 'HB 5120', title: 'Part-time workers added to paid sick leave', summary: 'Extends earned sick time to employees working under 25 hours a week, accrued at the same rate.', passed: '2026-11-21', eff: '2027-04-01', topic: 'Labor', sub: 'Leave', cov: 14 },
      { key: 'us-bb', pk: 'us', level: 'Nation', place: 'United States', id: 'H.R. 4412', title: 'Rural Broadband Access Extension Act', summary: 'Extends federal grants for rural broadband buildout through 2030 and adds yearly reporting on coverage gaps.', passed: '2026-11-20', eff: null, topic: 'Infrastructure', sub: 'Broadband', cov: 23, photo: 'rural', photoAlt: 'Rural road lined with utility poles' },
      { key: 'ck-debt', pk: 'cook', level: 'County', place: 'Cook County, IL', id: 'Ord. 26-4410', title: 'Medical debt relief program renewed', summary: 'Funds another year of buying and forgiving residents’ medical debt through a nonprofit partner.', passed: '2026-11-19', eff: null, topic: 'Health', sub: 'Costs', cov: 7 },
      { key: 'dc-adu', pk: 'decatur', level: 'City', place: 'Decatur, GA', id: 'Ord. O-26-31', title: 'Accessory dwelling units allowed by right', summary: 'Homeowners can add one backyard or basement unit without a variance, within size and setback limits.', passed: '2026-11-18', eff: '2027-01-01', topic: 'Housing', sub: 'Backyard homes', cov: 4, photo: 'cottage', photoAlt: 'Small backyard unit' },
      { key: 'au-bike', pk: 'austin', level: 'City', place: 'Austin, TX', id: 'Ord. 20261117-041', title: 'Bike lane maintenance standards set', summary: 'Sets sweeping and repair timelines for protected bike lanes and a public request tracker.', passed: '2026-11-17', eff: '2027-01-15', topic: 'Transportation', sub: 'Bikes', cov: 2 },
      { key: 'atl-incl', pk: 'atlanta', level: 'City', place: 'Atlanta, GA', id: 'Ord. 26-O-1402', title: 'Inclusionary zoning expanded near transit', summary: 'New buildings with ten or more units within a half mile of rail stations set aside 15% of homes as affordable.', passed: '2026-11-16', eff: '2027-03-01', topic: 'Housing', sub: 'Zoning', cov: 9 },
      { key: 'us-va', pk: 'us', level: 'Nation', place: 'United States', id: 'S. 1187', title: 'Veterans Benefits Claims Modernization Act', summary: 'Requires the VA to accept claims and evidence fully online and report decision times each quarter.', passed: '2026-11-14', eff: '2027-02-12', topic: 'Veterans', sub: 'Benefits', cov: 11 },
      { key: 'dk-str', pk: 'dekalb', level: 'County', place: 'DeKalb County, GA', id: 'Ord. 2026-109', title: 'Short-term rental registration', summary: 'Hosts in unincorporated DeKalb register each rental yearly and post a local contact number.', passed: '2026-11-11', eff: '2027-01-01', topic: 'Housing', sub: 'Short-term rentals', cov: 5, photo: 'street', photoAlt: 'Houses behind trees' },
      { key: 'tk-park', pk: 'tucker', level: 'City', place: 'Tucker, GA', id: 'Ord. 2026-19', title: 'Park hours extended to 11 pm', summary: 'City parks with lighting stay open until 11 pm; unlit parks still close at dusk.', passed: '2026-11-10', eff: '2026-12-05', topic: 'Safety', sub: 'Parks', cov: 2 },
      { key: 'au-str', pk: 'austin', level: 'City', place: 'Austin, TX', id: 'Ord. 20261022-077', title: 'Short-term rental density limits', summary: 'Caps whole-home short-term rentals at three per block face and requires a yearly license.', passed: '2026-10-22', eff: '2027-02-01', topic: 'Housing', sub: 'Short-term rentals', cov: 8 },
      { key: 'dc-bag', pk: 'decatur', level: 'City', place: 'Decatur, GA', id: 'Ord. O-26-28', title: 'Plastic checkout bag fee', summary: 'Adds a 10-cent fee on plastic checkout bags; the money goes to litter cleanup.', passed: '2026-10-20', eff: '2026-12-01', topic: 'Environment', sub: 'Waste', cov: 3 },
      { key: 'us-rent', pk: 'us', level: 'Nation', place: 'United States', id: 'H.R. 2290', title: 'Disaster Rental Assistance Extension Act', summary: 'Lets renters displaced by declared disasters keep federal rent help for up to 24 months.', passed: '2026-10-02', eff: null, topic: 'Housing', sub: 'Renters', cov: 15 },
      { key: 'dk-water', pk: 'dekalb', level: 'County', place: 'DeKalb County, GA', id: 'Ord. 2026-98', title: 'Water and sewer rates adjusted', summary: 'Raises water and sewer rates 4% to pay for pipe replacement, with a discount for seniors on fixed incomes.', passed: '2026-09-23', eff: '2026-12-20', topic: 'Infrastructure', sub: 'Water', cov: 4 },
      { key: 'ga-rent', pk: 'ga', level: 'State', place: 'Georgia', id: 'HB 404', title: 'Rental application fees capped', summary: 'Landlords may charge no more than the actual cost of screening, up to $50 per application.', passed: '2026-05-02', eff: '2027-01-01', topic: 'Housing', sub: 'Renters', cov: 12 },
      { key: 'ga-tax', pk: 'ga', level: 'State', place: 'Georgia', id: 'HB 214', title: 'School supply sales tax holiday', summary: 'Creates a yearly two-day sales tax holiday in late July for school supplies under $100 per item.', passed: '2026-05-06', eff: '2027-01-01', topic: 'Taxes', sub: 'Sales tax', cov: 9 },
      { key: 'ga-hf', pk: 'ga', level: 'State', place: 'Georgia', id: 'SB 88', title: 'Hands-free driving fines updated', summary: 'Raises fines for repeat hand-held phone violations and adds a driver-education option for first offenses.', passed: '2026-04-29', eff: null, topic: 'Transportation', sub: 'Driving', cov: 6 },
      { key: 'ga-ev', pk: 'ga', level: 'State', place: 'Georgia', id: 'SB 301', title: 'EV charger price display required', summary: 'Public chargers must show the price per kilowatt-hour before a session starts.', passed: '2026-04-15', eff: '2027-01-01', topic: 'Transportation', sub: 'Vehicles', cov: 3 }
    ];
    const MONTHS = [[2026, 11], [2026, 12], [2027, 1], [2027, 2], [2027, 3], [2027, 4]];
    const MN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    const DOW = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const TODAY = '2026-11-28';
    const s = this.state;
    const d = s.data;
    const pad = (n) => (n < 10 ? '0' : '') + n;
    const mine = (l) => d.follows.some((f) => this.matches(f, l)) && !d.hidden.includes(l.key) && !d.muted.includes(l.topic);
    const pool = LAWS.filter((l) => l.eff && (s.src === 'all' || mine(l)));
    const [yr, mo] = MONTHS[s.m];
    const pre = yr + '-' + pad(mo) + '-';
    const inMonth = pool.filter((l) => l.eff.startsWith(pre));
    const onDay = (iso) => inMonth.filter((l) => l.eff === iso).map((l) => this.decoLaw(l));
    const first = new Date(Date.UTC(yr, mo - 1, 1)).getUTCDay();
    const dim = new Date(Date.UTC(yr, mo, 0)).getUTCDate();
    const prevDim = new Date(Date.UTC(yr, mo - 1, 0)).getUTCDate();
    const total = Math.ceil((first + dim) / 7) * 7;
    const cells = [];
    for (let i = 0; i < total; i++) {
      const dn = i - first + 1;
      const inside = dn >= 1 && dn <= dim;
      const iso = inside ? pre + pad(dn) : null;
      const items = iso ? onDay(iso) : [];
      const isToday = iso === TODAY;
      const isSel = iso && iso === s.sel;
      cells.push({
        day: inside ? dn : (dn < 1 ? prevDim + dn : dn - dim),
        bg: inside ? (isSel ? '#F3F1EA' : '#FFFFFF') : '#FAFAF7',
        ring: isSel ? 'inset 0 0 0 2px #16181D' : 'none',
        numFg: inside ? (isToday ? '#FFFFFF' : '#16181D') : '#B4B6BD',
        numBg: isToday ? '#16181D' : 'transparent',
        weight: items.length || isToday ? '600' : '400',
        hasCount: items.length > 2, count: items.length,
        chips: items.slice(0, 2).map((x) => ({ title: x.title, tint: x.tint, deep: x.deep, hue: x.hue })),
        hasMore: items.length > 2, more: items.length - 2,
        dots: items.slice(0, 3).map((x) => ({ hue: x.hue })),
        pressed: isSel ? 'true' : 'false',
        todayCls: isToday ? 'today' : '',
        aria: inside ? MN[mo - 1] + ' ' + dn + (items.length ? ', ' + items.length + (items.length === 1 ? ' law takes effect' : ' laws take effect') : '') : 'Outside this month',
        pick: () => { if (inside) this.setState({ sel: iso }); }
      });
    }
    const days = [...new Set(inMonth.map((l) => l.eff))].sort();
    const agenda = days.map((iso) => { const dt = new Date(iso + 'T12:00:00Z'); return { dow: DOW[dt.getUTCDay()].toUpperCase(), day: Number(iso.slice(8, 10)), items: onDay(iso) }; });
    const LV = { Nation: ['#5B5BD6', '#EEEEFB', '#3E3EA8'], State: ['#0E9384', '#E3F4F2', '#0A6B60'], County: ['#E0A21B', '#FCF1D6', '#7A5306'], City: ['#D6457A', '#FBE8EF', '#A02A58'] };
    const sum = Object.keys(LV).map((lv) => ({ level: lv, n: inMonth.filter((l) => l.level === lv).length, hue: LV[lv][0], tint: LV[lv][1], deep: LV[lv][2] })).filter((x) => x.n > 0);
    const selIn = s.sel && s.sel.startsWith(pre);
    const selItems = selIn ? onDay(s.sel) : [];
    const selDt = selIn ? new Date(s.sel + 'T12:00:00Z') : null;
    const go = (k) => { const nm = Math.max(0, Math.min(MONTHS.length - 1, k)); const [y2, m2] = MONTHS[nm]; const p2 = y2 + '-' + pad(m2) + '-'; const firstHit = pool.filter((l) => l.eff.startsWith(p2)).map((l) => l.eff).sort()[0]; this.setState({ m: nm, sel: firstHit || p2 + '01' }); };
    const on = (v) => ({ pressed: v ? 'true' : 'false', border: v ? '#E7E6E1' : 'transparent', bg: v ? '#FFFFFF' : 'transparent', fg: v ? '#16181D' : '#6B7080' });
    const upcoming = LAWS.filter((l) => l.eff && l.eff > TODAY && mine(l)).length;
    const FEEDS = [['DeKalb County', '/cal/us/ga/dekalb-county.ics'], ['Decatur', '/cal/us/ga/decatur.ics'], ['Georgia', '/cal/us/ga.ics'], ['Congress', '/cal/us.ics']];
    return {
      followCount: d.follows.length,
      sourceNote: s.src === 'mine' ? 'from what you follow' : 'everywhere we track',
      sources: [['mine', 'Your follows'], ['all', 'Everywhere']].map(([k, name]) => ({ name, ...on(s.src === k), pick: () => this.setState({ src: k }) })),
      views: [['month', 'Month'], ['list', 'List']].map(([k, name]) => ({ name, ...on(s.view === k), pick: () => this.setState({ view: k }) })),
      monthName: MN[mo - 1] + ' ' + yr,
      swapCls: (s.m + (s.src === 'all' ? 1 : 0)) % 2 ? 'swapA' : 'swapB',
      sum,
      prev: () => go(s.m - 1), next: () => go(s.m + 1),
      prevOff: s.m === 0 ? 'true' : 'false', nextOff: s.m === MONTHS.length - 1 ? 'true' : 'false',
      prevOp: s.m === 0 ? '0.4' : '1', nextOp: s.m === MONTHS.length - 1 ? '0.4' : '1',
      isMonth: s.view === 'month', isList: s.view === 'list',
      dows: DOW.map((name) => ({ name })),
      cells,
      agenda,
      noAgenda: agenda.length === 0,
      emptySuffix: s.src === 'mine' ? ' in your follows' : '',
      selDow: selDt ? DOW[selDt.getUTCDay()] : MN[mo - 1],
      selLabel: selDt ? MN[mo - 1] + ' ' + Number(s.sel.slice(8, 10)) : 'Pick a date',
      selItems: selItems.map((x) => ({ ...x })),
      selEmpty: selItems.length === 0,
      icsCount: upcoming,
      download: () => this.note('Saved enacted-dates.ics with ' + upcoming + ' dates'),
      feedsOpen: s.feeds, feedsExp: s.feeds ? 'true' : 'false', feedsRot: s.feeds ? '180deg' : '0deg', tgFeeds: () => this.setState({ feeds: !this.state.feeds }),
      feeds: FEEDS.map(([name, path]) => ({ name, path, copy: () => this.note('Copied the ' + name + ' feed link') })),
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
<a href="/calendar" style={{padding: "8px 14px", borderRadius: "999px", background: "#16181D", color: "#FFFFFF"}}>Calendar</a>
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
<main className="pg pt" style={{maxWidth: "1280px", margin: "0 auto", padding: "36px 32px 72px", boxSizing: "border-box"}}><div style={{display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "16px 20px"}}><div style={{flex: "1 1 360px"}}><h1 className="h1" style={{margin: "0 0 8px", fontFamily: "'Instrument Serif', serif", fontWeight: "400", fontSize: "54px", lineHeight: "1.04"}}>Calendar</h1>
{' '}
<p style={{margin: "0", color: "#6B7080"}}>When passed laws take effect · {v.sourceNote}</p></div>
{' '}
<div className="cal-ctl" style={{display: "flex", flexWrap: "wrap", gap: "8px"}}><div className="seg" role="group" aria-label="Show" style={{display: "flex", gap: "2px", padding: "4px", background: "#EFEEE9", borderRadius: "999px"}}>{(v.sources || []).map((o, i1) => (<React.Fragment key={i1}>
<button onClick={o?.pick} aria-pressed={o?.pressed} style={{height: "36px", padding: "0 16px", borderRadius: "999px", border: `1px solid ${o?.border ?? ""}`, background: o?.bg, color: o?.fg, fontSize: "14px", fontWeight: "500", whiteSpace: "nowrap"}}>{o?.name}</button>
</React.Fragment>))}</div>
{' '}
<div className="seg" role="group" aria-label="View" style={{display: "flex", gap: "2px", padding: "4px", background: "#EFEEE9", borderRadius: "999px"}}>{(v.views || []).map((o, i2) => (<React.Fragment key={i2}>
<button onClick={o?.pick} aria-pressed={o?.pressed} style={{height: "36px", padding: "0 16px", borderRadius: "999px", border: `1px solid ${o?.border ?? ""}`, background: o?.bg, color: o?.fg, fontSize: "14px", fontWeight: "500"}}>{o?.name}</button>
</React.Fragment>))}</div></div></div>
{' '}
<div className="cols" style={{marginTop: "28px", display: "flex", flexWrap: "wrap", gap: "28px", alignItems: "flex-start"}}><section aria-label={v.monthName} style={{flex: "999 1 600px", minWidth: "0", background: "#FFFFFF", border: "1px solid #E7E6E1", borderRadius: "22px", overflow: "hidden"}}><div style={{display: "flex", flexWrap: "wrap", alignItems: "center", gap: "10px 16px", padding: "14px 16px 14px 22px", borderBottom: "1px solid #EFEEE9"}}><h2 className="cal-m" style={{margin: "0", flex: "1 1 auto", fontFamily: "'Instrument Serif', serif", fontWeight: "400", fontSize: "32px"}}>{v.monthName}</h2>
{' '}
<div className="cal-sum" style={{display: "flex", flexWrap: "wrap", gap: "6px"}}>{(v.sum || []).map((x, i3) => (<React.Fragment key={i3}>
<span style={{display: "inline-flex", alignItems: "center", gap: "5px", padding: "3px 9px", borderRadius: "999px", background: x?.tint, color: x?.deep, fontSize: "12px", fontWeight: "600"}}><span style={{width: "6px", height: "6px", borderRadius: "50%", background: x?.hue}} />
{x?.n} {x?.level}</span>
</React.Fragment>))}</div>
{' '}
<div style={{display: "flex", gap: "4px"}}><button onClick={v.prev} aria-label="Previous month" aria-disabled={v.prevOff} style={{width: "40px", height: "40px", borderRadius: "999px", border: "1px solid #E7E6E1", background: "#FFFFFF", display: "grid", placeItems: "center", opacity: v.prevOp}}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#16181D" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg></button>
{' '}
<button onClick={v.next} aria-label="Next month" aria-disabled={v.nextOff} style={{width: "40px", height: "40px", borderRadius: "999px", border: "1px solid #E7E6E1", background: "#FFFFFF", display: "grid", placeItems: "center", opacity: v.nextOp}}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#16181D" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg></button></div></div>
{' '}
{(v.isMonth) ? (<>
<div aria-hidden="true" style={{display: "grid", gridTemplateColumns: "repeat(7, minmax(0, 1fr))", borderBottom: "1px solid #EFEEE9", fontSize: "11px", fontWeight: "600", letterSpacing: "0.08em", textTransform: "uppercase", color: "#6B7080"}}>{(v.dows || []).map((w, i4) => (<React.Fragment key={i4}>
<span style={{padding: "10px 10px 8px"}}>{w?.name}</span>
</React.Fragment>))}</div>
{' '}
<div className={`cal-grid ${v.swapCls ?? ""}`} style={{display: "grid", gridTemplateColumns: "repeat(7, minmax(0, 1fr))"}}>{(v.cells || []).map((c, i5) => (<React.Fragment key={i5}>
<button className="cal-cell" onClick={c?.pick} aria-label={c?.aria} aria-pressed={c?.pressed} style={{minHeight: "116px", padding: "8px", border: "0", borderRight: "1px solid #EFEEE9", borderBottom: "1px solid #EFEEE9", background: c?.bg, display: "flex", flexDirection: "column", alignItems: "stretch", gap: "4px", textAlign: "left", boxShadow: c?.ring, color: "#16181D"}}><span style={{display: "flex", alignItems: "center", justifyContent: "space-between"}}><span className={c?.todayCls} style={{minWidth: "26px", height: "26px", padding: "0 4px", boxSizing: "border-box", borderRadius: "999px", display: "grid", placeItems: "center", fontSize: "13px", fontWeight: c?.weight, color: c?.numFg, background: c?.numBg}}>{c?.day}</span>
{(c?.hasCount) ? (<>
<span className="cal-n" style={{fontFamily: "'JetBrains Mono', monospace", fontSize: "11px", color: "#6B7080"}}>{c?.count}</span>
</>) : null}</span>
{' '}
{(c?.chips || []).map((ch, i6) => (<React.Fragment key={i6}>
<span className="cal-chip" style={{display: "flex", alignItems: "flex-start", gap: "5px", padding: "4px 6px", borderRadius: "6px", background: ch?.tint, color: ch?.deep, fontSize: "11.5px", fontWeight: "500", lineHeight: "1.3", overflow: "hidden"}}><span style={{width: "5px", height: "5px", flex: "none", marginTop: "5px", borderRadius: "50%", background: ch?.hue}} />
<span style={{display: "-webkit-box", WebkitLineClamp: "2", WebkitBoxOrient: "vertical", overflow: "hidden"}}>{ch?.title}</span></span>
</React.Fragment>))}
{' '}
{(c?.hasMore) ? (<>
<span className="cal-chip" style={{padding: "0 6px", fontSize: "11.5px", fontWeight: "600", color: "#3D404A"}}>+{c?.more} more</span>
</>) : null}
{' '}
<span className="cal-dots" style={{gap: "3px", justifyContent: "center"}}>{(c?.dots || []).map((dt, i7) => (<React.Fragment key={i7}>
<span style={{width: "6px", height: "6px", borderRadius: "50%", background: dt?.hue}} />
</React.Fragment>))}</span></button>
</React.Fragment>))}</div>
</>) : null}
{' '}
{(v.isList) ? (<>
<div style={{display: "flex", flexDirection: "column"}}>{(v.agenda || []).map((g, i8) => (<React.Fragment key={i8}>
<div style={{display: "flex", gap: "18px", padding: "16px 22px", borderBottom: "1px solid #EFEEE9"}}><span style={{width: "56px", flex: "none", display: "flex", flexDirection: "column", alignItems: "center"}}><span style={{fontSize: "11px", fontWeight: "600", letterSpacing: "0.08em", color: "#6B7080"}}>{g?.dow}</span>
<span style={{fontFamily: "'Instrument Serif', serif", fontSize: "34px", lineHeight: "1"}}>{g?.day}</span></span>
{' '}
<span style={{flex: "1", minWidth: "0", display: "flex", flexDirection: "column", gap: "8px"}}>{(g?.items || []).map((it, i9) => (<React.Fragment key={i9}>
<a href="/law" style={{display: "flex", flexDirection: "column", gap: "3px"}}><span style={{display: "flex", alignItems: "center", gap: "8px", fontSize: "12.5px", color: "#6B7080"}}><span style={{display: "inline-flex", alignItems: "center", gap: "5px", padding: "2px 8px", borderRadius: "999px", background: it?.tint, color: it?.deep, fontWeight: "600"}}><span style={{width: "5px", height: "5px", borderRadius: "50%", background: it?.hue}} />
{it?.level}</span>
{it?.place}</span>
{' '}
<span style={{fontFamily: "'Instrument Serif', serif", fontSize: "22px", lineHeight: "1.15"}}>{it?.title}</span></a>
</React.Fragment>))}</span></div>
</React.Fragment>))}
{' '}
{(v.noAgenda) ? (<>
<p style={{margin: "0", padding: "40px 22px", textAlign: "center", color: "#6B7080"}}>Nothing takes effect this month{v.emptySuffix}.</p>
</>) : null}</div>
</>) : null}
{' '}
<div className="cal-legend" style={{display: "flex", flexWrap: "wrap", gap: "6px 16px", padding: "12px 22px", fontSize: "12px", color: "#6B7080"}}><span style={{display: "inline-flex", alignItems: "center", gap: "6px"}}><span style={{width: "14px", height: "14px", boxSizing: "border-box", borderRadius: "50%", border: "2px solid #16181D"}} />
Today</span>
{' '}
<span style={{display: "inline-flex", alignItems: "center", gap: "6px"}}><span style={{width: "8px", height: "8px", borderRadius: "50%", background: "#5B5BD6"}} />
Nation</span>
{' '}
<span style={{display: "inline-flex", alignItems: "center", gap: "6px"}}><span style={{width: "8px", height: "8px", borderRadius: "50%", background: "#0E9384"}} />
State</span>
{' '}
<span style={{display: "inline-flex", alignItems: "center", gap: "6px"}}><span style={{width: "8px", height: "8px", borderRadius: "50%", background: "#E0A21B"}} />
County</span>
{' '}
<span style={{display: "inline-flex", alignItems: "center", gap: "6px"}}><span style={{width: "8px", height: "8px", borderRadius: "50%", background: "#D6457A"}} />
City</span></div></section>
{' '}
<aside className="rail-r" style={{flex: "1 1 320px", maxWidth: "380px", display: "flex", flexDirection: "column", gap: "16px"}}><section aria-live="polite" style={{padding: "20px", borderRadius: "20px", background: "#FFFFFF", border: "1px solid #E7E6E1"}}><span style={{fontSize: "12px", fontWeight: "600", letterSpacing: "0.08em", textTransform: "uppercase", color: "#6B7080"}}>{v.selDow}</span>
{' '}
<h2 style={{margin: "2px 0 14px", fontFamily: "'Instrument Serif', serif", fontWeight: "400", fontSize: "34px", lineHeight: "1"}}>{v.selLabel}</h2>
{' '}
<div style={{display: "flex", flexDirection: "column", gap: "12px"}}>{(v.selItems || []).map((it, i10) => (<React.Fragment key={i10}>
<a href="/law" style={{display: "flex", flexDirection: "column", gap: "6px", padding: "14px", borderRadius: "14px", background: it?.tint}}><span style={{display: "flex", alignItems: "center", gap: "6px", fontSize: "12px", color: it?.deep, fontWeight: "600"}}><span className={`ic i-${it?.licon ?? ""}`} style={{width: "14px", height: "14px", opacity: "1"}} />
{it?.level} · {it?.place}</span>
{' '}
<span style={{fontFamily: "'Instrument Serif', serif", fontSize: "22px", lineHeight: "1.15", color: "#16181D"}}>{it?.title}</span>
{' '}
<span style={{fontSize: "13px", lineHeight: "1.45", color: "#3D404A"}}>{it?.summary}</span></a>
</React.Fragment>))}
{' '}
{(v.selEmpty) ? (<>
<p style={{margin: "0", fontSize: "14px", color: "#6B7080"}}>Nothing takes effect this day. Pick a date with a dot.</p>
</>) : null}</div></section>
{' '}
<section style={{padding: "20px", borderRadius: "20px", background: "#16181D", color: "#FFFFFF", display: "flex", flexDirection: "column", gap: "12px"}}><h2 style={{margin: "0", fontFamily: "'Instrument Serif', serif", fontWeight: "400", fontSize: "26px"}}>Add to your calendar</h2>
{' '}
<p style={{margin: "0", fontSize: "13.5px", lineHeight: "1.5", color: "#C9CAD1"}}>The file is made on this device from your follows: {v.icsCount} upcoming dates. Download again after you follow more.</p>
{' '}
<button onClick={v.download} style={{height: "46px", border: "0", borderRadius: "999px", background: "#F5B83D", color: "#16181D", fontSize: "14px", fontWeight: "600"}}>Download .ics file</button>
{' '}
<div style={{borderTop: "1px solid #2E3039"}}><button onClick={v.tgFeeds} aria-expanded={v.feedsExp} style={{width: "100%", minHeight: "48px", padding: "0", border: "0", background: "none", display: "flex", alignItems: "center", justifyContent: "space-between", color: "#FFFFFF", fontSize: "14px", fontWeight: "600", textAlign: "left"}}>Subscribe to a public feed
<svg className="chev" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#C9CAD1" strokeWidth="2" strokeLinecap="round" aria-hidden="true" style={{transform: `rotate(${v.feedsRot ?? ""})`}}><path d="M6 9l6 6 6-6" /></svg></button>
{' '}
{(v.feedsOpen) ? (<>
<p style={{margin: "0 0 10px", fontSize: "12.5px", lineHeight: "1.5", color: "#C9CAD1"}}>Each place has one public feed, the same for everyone, so subscribing says nothing about what else you follow.</p>
{' '}
<div style={{display: "flex", flexDirection: "column", gap: "6px"}}>{(v.feeds || []).map((f, i11) => (<React.Fragment key={i11}>
<div style={{display: "flex", alignItems: "center", gap: "10px", padding: "8px 8px 8px 12px", borderRadius: "12px", background: "#23252D"}}><span style={{flex: "1", minWidth: "0"}}><span style={{display: "block", fontSize: "13.5px", fontWeight: "600"}}>{f?.name}</span>
<span style={{display: "block", fontFamily: "'JetBrains Mono', monospace", fontSize: "11px", color: "#9A9CA5", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis"}}>{f?.path}</span></span>
{' '}
<button onClick={f?.copy} aria-label={`Copy feed link for ${f?.name ?? ""}`} style={{height: "34px", padding: "0 12px", border: "0", borderRadius: "999px", background: "#FFFFFF", color: "#16181D", fontSize: "12.5px", fontWeight: "600"}}>Copy</button></div>
</React.Fragment>))}</div>
</>) : null}</div></section></aside></div></main>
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

export default CalendarPage;
