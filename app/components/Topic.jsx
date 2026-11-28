'use client';
/* Generated from the mockup's Topic.dc.html by convert.mjs. Edit the mockup template, then regenerate. */
/* eslint-disable */
import React from 'react';
import { DCLogic } from '../lib/dc';

const CSS = "\nbody{margin:0;background:#FAFAF7}\na{color:#16181D;text-decoration:none}a:hover{color:#3E3EA8}\nbutton,input,select{font-family:inherit}button{cursor:pointer}\n.ic{display:inline-block;flex:none;width:18px;height:18px;background:currentColor;border-radius:50%;opacity:.35;-webkit-mask:center/contain no-repeat;mask:center/contain no-repeat}\n.ph{background:#E9E7E0 center/cover no-repeat}\n.i-nation{-webkit-mask-image:url(/assets/icons/nation.png);mask-image:url(/assets/icons/nation.png);opacity:1;border-radius:0}\n.i-state{-webkit-mask-image:url(/assets/icons/state.png);mask-image:url(/assets/icons/state.png);opacity:1;border-radius:0}\n.i-county{-webkit-mask-image:url(/assets/icons/county.png);mask-image:url(/assets/icons/county.png);opacity:1;border-radius:0}\n.i-city{-webkit-mask-image:url(/assets/icons/city.png);mask-image:url(/assets/icons/city.png);opacity:1;border-radius:0}\n.i-housing{-webkit-mask-image:url(/assets/icons/housing.png);mask-image:url(/assets/icons/housing.png);opacity:1;border-radius:0}\n.i-taxes{-webkit-mask-image:url(/assets/icons/taxes.png);mask-image:url(/assets/icons/taxes.png);opacity:1;border-radius:0}\n.i-transportation{-webkit-mask-image:url(/assets/icons/transportation.png);mask-image:url(/assets/icons/transportation.png);opacity:1;border-radius:0}\n.i-environment{-webkit-mask-image:url(/assets/icons/environment.png);mask-image:url(/assets/icons/environment.png);opacity:1;border-radius:0}\n.i-labor{-webkit-mask-image:url(/assets/icons/labor.png);mask-image:url(/assets/icons/labor.png);opacity:1;border-radius:0}\n.i-health{-webkit-mask-image:url(/assets/icons/health.png);mask-image:url(/assets/icons/health.png);opacity:1;border-radius:0}\n.i-infrastructure{-webkit-mask-image:url(/assets/icons/infrastructure.png);mask-image:url(/assets/icons/infrastructure.png);opacity:1;border-radius:0}\n.i-veterans{-webkit-mask-image:url(/assets/icons/veterans.png);mask-image:url(/assets/icons/veterans.png);opacity:1;border-radius:0}\n.i-business{-webkit-mask-image:url(/assets/icons/business.png);mask-image:url(/assets/icons/business.png);opacity:1;border-radius:0}\n.i-safety{-webkit-mask-image:url(/assets/icons/safety.png);mask-image:url(/assets/icons/safety.png);opacity:1;border-radius:0}\n.i-education{-webkit-mask-image:url(/assets/icons/education.png);mask-image:url(/assets/icons/education.png);opacity:1;border-radius:0}\n.i-renters{-webkit-mask-image:url(/assets/icons/renters.png);mask-image:url(/assets/icons/renters.png);opacity:1;border-radius:0}\n.i-builders{-webkit-mask-image:url(/assets/icons/builders.png);mask-image:url(/assets/icons/builders.png);opacity:1;border-radius:0}\n.ph-georgia{background-image:url(/assets/photos/georgia.jpg)}\n.ph-rural{background-image:url(/assets/photos/rural.jpg)}\n.ph-cottage{background-image:url(/assets/photos/cottage.jpg)}\n.ph-street{background-image:url(/assets/photos/street.jpg)}\n.ph-meeting{background-image:url(/assets/photos/meeting.jpg)}\n.i-law{-webkit-mask-image:url(/assets/icons/law.png);mask-image:url(/assets/icons/law.png);opacity:1;border-radius:0}\n.i-hide{-webkit-mask-image:url(/assets/icons/hide.png);mask-image:url(/assets/icons/hide.png);opacity:1;border-radius:0}\n.chev{transition:transform .2s ease}.tile{transition:transform .15s ease}.tile:hover{transform:translateY(-2px)}\n.frail{display:flex;flex-wrap:wrap;gap:8px}.mi:hover{background:#F3F1EA}\n/* Motion: small, purposeful, and off when the reader asks for reduced motion. */\n@keyframes rise{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}\n@keyframes pageIn{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}\n@keyframes dotIn{0%{opacity:0;transform:translateY(-7px) scale(.4)}70%{transform:translateY(1px) scale(1.15)}100%{opacity:1;transform:none}}\n@keyframes dotHop{0%,100%{transform:none}40%{transform:translateY(-5px)}}\n@keyframes popA{0%{transform:scale(1)}40%{transform:scale(1.35)}100%{transform:scale(1)}}\n@keyframes popB{0%{transform:scale(1)}40%{transform:scale(1.35)}100%{transform:scale(1)}}\n@keyframes toastIn{from{opacity:0;translate:0 18px}to{opacity:1;translate:0 0}}\n@keyframes accIn{from{opacity:0;transform:translateY(-5px)}to{opacity:1;transform:none}}\n@keyframes menuIn{from{opacity:0;transform:translateY(-4px) scale(.97)}to{opacity:1;transform:none}}\n@keyframes sheetUp{from{transform:translateY(100%)}to{transform:none}}\n@keyframes fadeIn{from{opacity:0}to{opacity:1}}\n@keyframes grow{from{transform:scaleX(0)}to{transform:none}}\n@keyframes mark{to{background-size:100% 100%}}\n@keyframes develop{from{filter:saturate(.15) brightness(1.08);transform:scale(1.035)}to{filter:none;transform:none}}\n@keyframes drawA{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}\n@keyframes drawB{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}\n@keyframes chipA{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:none}}\n@keyframes chipB{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:none}}\n@keyframes ring{0%{box-shadow:0 0 0 0 rgba(22,24,29,.35)}100%{box-shadow:0 0 0 9px rgba(22,24,29,0)}}\nmain{animation:pageIn .45s cubic-bezier(.2,.7,.2,1) backwards}\n.dots>span{animation:dotIn .5s cubic-bezier(.3,1.4,.5,1) both}.dots>span:nth-child(2){animation-delay:.07s}.dots>span:nth-child(3){animation-delay:.14s}.dots>span:nth-child(4){animation-delay:.21s}\na:hover>.dots>span,a:focus-visible>.dots>span{animation:dotHop .5s ease both}a:hover>.dots>span:nth-child(2){animation-delay:.06s}a:hover>.dots>span:nth-child(3){animation-delay:.12s}a:hover>.dots>span:nth-child(4){animation-delay:.18s}\n.fc{display:inline-block;animation:popA .45s cubic-bezier(.3,1.6,.5,1)}.fc1,.fc3,.fc5,.fc7,.fc9,.fc11,.fc13,.fc15,.fc17,.fc19,.fc21,.fc23,.fc25,.fc27,.fc29,.fc31,.fc33,.fc35,.fc37,.fc39,.fc41,.fc43,.fc45,.fc47,.fc49,.fc51,.fc53,.fc55,.fc57,.fc59,.fc61,.fc63,.fc65,.fc67,.fc69,.fc71,.fc73,.fc75,.fc77,.fc79{animation-name:popB}\nbutton{transition:background-color .18s ease,color .18s ease,border-color .18s ease,box-shadow .18s ease,transform .12s ease,opacity .18s ease}button:active{transform:scale(.97)}\n.lcard,.card,.tcard,.tile{animation:rise .5s cubic-bezier(.2,.7,.2,1) backwards;animation-delay:calc(min(var(--i,0),8) * 45ms)}\n.lcard,.card{transition:transform .2s ease,box-shadow .2s ease,border-color .2s ease}.lcard:hover,.card:hover{transform:translateY(-2px);box-shadow:0 12px 28px -16px rgba(22,24,29,.35);border-color:#D8D6CE!important}\n.lc-ph,.card .ph{transition:transform .6s cubic-bezier(.2,.7,.2,1)}.lcard:hover .lc-ph,.card:hover .ph{transform:scale(1.04)}\n.feat-ph{transition:transform 1.2s cubic-bezier(.2,.7,.2,1)}.feat:hover .feat-ph{transform:scale(1.04)}\n.hero-ph{animation:develop 1.2s cubic-bezier(.2,.7,.2,1) both}\n.toast{animation:toastIn .35s cubic-bezier(.2,.9,.3,1.25) both}\n[aria-expanded=\"true\"]+*{animation:accIn .28s cubic-bezier(.2,.7,.2,1) both}\n.chev{transition:transform .28s cubic-bezier(.3,1.5,.5,1)}\n[role=\"menu\"]{transform-origin:top right;animation:menuIn .18s ease-out both}\n.sheet{animation:sheetUp .34s cubic-bezier(.2,.9,.3,1) both}.scrim{animation:fadeIn .25s ease both}.fsheet{animation:menuIn .22s ease-out both}\n.bar{transition:width .55s cubic-bezier(.2,.8,.2,1)}.tc-bar>span,.grow{transform-origin:left center;animation:grow .7s cubic-bezier(.2,.8,.2,1) both;animation-delay:calc(min(var(--i,0),8) * 45ms + .15s)}\n.mp{transition:fill .45s ease,opacity .12s ease}\n.sel-line{stroke-dasharray:1;stroke-dashoffset:0}.drawA{animation:drawA .7s cubic-bezier(.3,.7,.2,1) both}.drawB{animation:drawB .7s cubic-bezier(.3,.7,.2,1) both}\n.swapA .cal-chip{animation:chipA .35s ease both}.swapB .cal-chip{animation:chipB .35s ease both}.cal-cell{transition:background-color .15s ease,box-shadow .2s ease}.today{animation:ring 1.4s .6s ease-out 2}\nmark.hl{background:linear-gradient(#FCE7A8,#FCE7A8) no-repeat 0 0/0% 100%;animation:mark .6s .3s cubic-bezier(.2,.8,.2,1) forwards}\n.knob{transition:transform .22s cubic-bezier(.3,1.5,.5,1)}.track{transition:background-color .2s ease}\n.lp{position:relative;overflow:hidden}.lp::after{content:\"\";position:absolute;left:0;right:0;bottom:0;height:3px;background:#F5B83D;transform:scaleX(0);transform-origin:left}.lp:active::after{transform:scaleX(1);transition:transform .45s linear}\n.obar{transition:background-color .35s ease}\n@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:.01ms!important;animation-delay:0s!important;animation-iteration-count:1!important;transition-duration:.01ms!important}}\n@media (max-width:640px){\n.hdr-in{padding:10px 16px!important;gap:8px!important}.hdr-logo{margin-right:auto}.hdr-word{font-size:27px!important}.hdr-search{display:none!important}.hdr-sample{order:1;font-size:11px!important;padding:3px 8px!important}.hdr-sbtn{order:2;display:grid!important}.hdr-sign{order:3;padding:12px 14px!important;font-size:13px!important;gap:6px!important}.fol-t{display:none}\n.fsheet{animation-name:sheetUp!important}.hdr-nav{order:9;flex-basis:100%;display:grid!important;grid-template-columns:repeat(5,minmax(0,1fr));gap:2px!important;font-size:13px!important}.hdr-nav a{padding:12px 0!important;text-align:center}.nav-x{display:none}.nav-more{display:block!important}\n.pg{padding-left:16px!important;padding-right:16px!important}.pt{padding-top:20px!important}.cols{gap:24px!important;margin-top:24px!important}.rail-l,.rail-r{max-width:none!important;flex-basis:100%!important}.h2{font-size:30px!important}\n.seg{width:100%;box-sizing:border-box}.seg button{flex:1;padding:0 6px!important}.hero-ph{min-height:210px!important;flex-basis:100%!important}\n.frail{flex-wrap:nowrap;overflow-x:auto;margin:0 -16px;padding:0 16px 4px;scrollbar-width:none}.frail::-webkit-scrollbar{display:none}.frail>*{flex:none}.toast{left:16px!important;right:16px!important;transform:none!important;bottom:16px!important}\n.lcard{padding:14px!important;gap:12px!important;border-radius:16px!important}.lc-t{font-size:21px!important}.lc-s{font-size:13.5px!important;display:-webkit-box!important;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}.lc-ph{width:72px!important;height:72px!important;align-self:flex-start!important;border-radius:12px!important}.lc-id,.lc-cov{display:none}.foot{padding-top:28px!important;padding-bottom:32px!important;gap:24px!important}\n.h1{font-size:46px!important}.lead2{font-size:15px!important}.hero-ph{min-height:180px!important;flex-basis:100%!important;order:-1}.tiles{gap:6px!important;margin-top:20px!important}.tile{padding:10px!important;gap:4px!important;border-radius:14px!important}.tile>span:first-child>span:last-child{font-size:9.5px!important;letter-spacing:.04em!important}.tile .ic{width:16px!important;height:16px!important}.tile-n{font-size:30px!important}.tile-l{display:none}\n}\n";

class TopicPage extends DCLogic {
  constructor(props) {
    super(props);
    const d = this.loadStore();
    const mine = d.follows.find((f) => f.kind === 'topic' && f.topic === 'Housing');
    this.state = { data: d, area: mine ? mine.area : 'ga', level: null, sub: 'All', about: false, rel: false, toast: null };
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
    const LVC = { Nation: ['#5B5BD6', '#FFFFFF', 'nation', 'national laws'], State: ['#0B7F72', '#FFFFFF', 'state', 'state laws'], County: ['#F5B83D', '#16181D', 'county', 'county ordinances'], City: ['#C93A6E', '#FFFFFF', 'city', 'city ordinances'] };
    const AREAS = [['us', 'Anywhere'], ['ga', 'Georgia'], ['dekalb', 'DeKalb County'], ['decatur', 'Decatur']];
    const s = this.state;
    const d = s.data;
    const housing = LAWS.filter((l) => l.topic === 'Housing');
    const mine = d.follows.filter((f) => f.kind === 'topic' && f.topic === 'Housing');
    const here = mine.find((f) => f.area === s.area);
    const areaName = AREAS.find((a) => a[0] === s.area)[1];
    const lbl = s.area === 'us' ? 'Housing anywhere' : 'Housing in ' + areaName;
    const areas = AREAS.map(([k, name]) => { const on = s.area === k; const has = mine.some((f) => f.area === k); return { name, isOn: has, checked: on ? 'true' : 'false', border: on ? '#16181D' : '#E7E6E1', bg: on ? '#16181D' : '#FFFFFF', fg: on ? '#FFFFFF' : '#16181D', pick: () => this.setState({ area: k }) }; });
    const counts = { Nation: 3, State: 14, County: 9, City: 12 };
    const tiles = Object.keys(LVC).map((lv) => { const on = s.level === lv; return { level: lv, count: counts[lv], label: LVC[lv][3], solid: LVC[lv][0], ink: LVC[lv][1], licon: LVC[lv][2], ring: on ? '#16181D' : LVC[lv][0], pressed: on ? 'true' : 'false', pick: () => this.setState({ level: on ? null : lv }) }; });
    const byLevel = housing.filter((l) => !s.level || l.level === s.level);
    const SUBS = ['All', 'Renters', 'Zoning', 'Short-term rentals', 'Backyard homes'];
    const subs = SUBS.map((name) => { const on = s.sub === name; return { name, n: name === 'All' ? byLevel.length : byLevel.filter((l) => l.sub === name).length, pressed: on ? 'true' : 'false', border: on ? '#16181D' : '#E7E6E1', bg: on ? '#16181D' : '#FFFFFF', fg: on ? '#FFFFFF' : '#16181D', pick: () => this.setState({ sub: name }) }; });
    const shown = byLevel.filter((l) => s.sub === 'All' || l.sub === s.sub);
    const MON = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
    const soonL = housing.filter((l) => l.eff && l.eff > '2026-11-28').sort((a, b) => (a.eff < b.eff ? -1 : 1));
    const soon = soonL.slice(0, 5).map((l) => { const x = this.decoLaw(l); return { title: l.title, place: l.place, tint: x.tint, deep: x.deep, mon: MON[Number(l.eff.slice(5, 7)) - 1], day: Number(l.eff.slice(8, 10)) }; });
    const ACT = [['Atlanta', 6, '#D6457A'], ['Austin', 5, '#D6457A'], ['DeKalb County', 4, '#E0A21B'], ['Georgia', 3, '#0E9384'], ['Decatur', 3, '#D6457A']];
    const flip = (k) => () => this.setState({ [k]: !this.state[k] });
    return {
      followCount: d.follows.length,
      soonCount: soonL.length,
      hasMine: mine.length > 0,
      mineText: mine.map((f) => this.label(f)).join(', '),
      areas,
      followLabel: here ? 'Unfollow ' + lbl : 'Follow ' + lbl,
      followBg: here ? '#FFFFFF' : '#F5B83D', followFg: here ? '#A02A58' : '#16181D', followBorder: here ? '1px solid #C93A6E' : '1px solid #F5B83D',
      followAct: () => here
        ? this.change('Unfollowed ' + lbl, (x) => { x.follows = x.follows.filter((f) => f.id !== here.id); })
        : this.change('Following ' + lbl, (x) => { x.follows.push({ id: 't-housing-' + s.area, kind: 'topic', topic: 'Housing', area: s.area, areaName: s.area === 'us' ? 'anywhere' : areaName, alerts: 'feed' }); }),
      tiles,
      subs,
      laws: shown.map((l) => this.decoLaw(l)),
      listCount: shown.length + (shown.length === 1 ? ' law' : ' laws') + (s.level ? ' · ' + s.level.toLowerCase() + ' only' : ''),
      noLaws: shown.length === 0,
      clearFilters: () => this.setState({ level: null, sub: 'All' }),
      soon,
      active: ACT.map(([name, n, hue]) => ({ name, n, hue, w: Math.round((n / 6) * 100) + '%' })),
      aboutOpen: s.about, aboutExp: s.about ? 'true' : 'false', aboutRot: s.about ? '180deg' : '0deg', tgAbout: flip('about'),
      relOpen: s.rel, relExp: s.rel ? 'true' : 'false', relRot: s.rel ? '180deg' : '0deg', tgRel: flip('rel'),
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
<main className="pg pt" style={{maxWidth: "1280px", margin: "0 auto", padding: "28px 32px 72px", boxSizing: "border-box"}}><nav aria-label="Breadcrumb" style={{display: "flex", alignItems: "center", gap: "8px", fontSize: "13px", color: "#6B7080"}}><a href="/topics" style={{color: "#3E3EA8", fontWeight: "500"}}>Topics</a>
<span aria-hidden="true">/</span>
<span aria-current="page">Housing</span></nav>
{' '}
<section style={{marginTop: "16px", display: "flex", flexWrap: "wrap", gap: "28px", alignItems: "stretch"}}><div style={{flex: "1 1 520px", display: "flex", flexDirection: "column", gap: "14px"}}><div style={{display: "flex", alignItems: "center", gap: "14px"}}><span style={{width: "56px", height: "56px", flex: "none", borderRadius: "16px", background: "#16181D", color: "#FFFFFF", display: "grid", placeItems: "center"}}><span className="ic i-housing" style={{width: "28px", height: "28px", opacity: "1"}} /></span>
{' '}
<h1 className="h1" style={{margin: "0", fontFamily: "'Instrument Serif', serif", fontWeight: "400", fontSize: "64px", lineHeight: "1"}}>Housing</h1></div>
{' '}
<p className="lead2" style={{margin: "0", maxWidth: "600px", fontSize: "17px", lineHeight: "1.5", color: "#3D404A"}}>Zoning, renting, short-term rentals and backyard homes: the laws that change where and how people live.</p>
{' '}
<div style={{display: "flex", flexWrap: "wrap", gap: "8px 22px", fontSize: "14px", color: "#3D404A"}}><span><span style={{fontFamily: "'JetBrains Mono', monospace", fontWeight: "500", color: "#16181D"}}>612</span>
{' '}laws in 2026</span>
{' '}
<span><span style={{fontFamily: "'JetBrains Mono', monospace", fontWeight: "500", color: "#16181D"}}>41</span>
{' '}this month</span>
{' '}
<span><span style={{fontFamily: "'JetBrains Mono', monospace", fontWeight: "500", color: "#16181D"}}>{v.soonCount}</span>
{' '}taking effect soon</span></div>
{' '}
<div style={{marginTop: "4px", padding: "16px", borderRadius: "18px", background: "#FFFFFF", border: "1px solid #E7E6E1", display: "flex", flexDirection: "column", gap: "12px"}}><div style={{display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "8px"}}><span style={{fontSize: "12px", fontWeight: "600", letterSpacing: "0.08em", textTransform: "uppercase", color: "#6B7080"}}>Follow Housing in</span>
{' '}
{(v.hasMine) ? (<>
<span style={{display: "inline-flex", alignItems: "center", gap: "6px", fontSize: "12.5px", color: "#2E6B12"}}><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#2E6B12" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12l5 5 9-10" /></svg>
In your feed: {v.mineText}</span>
</>) : null}</div>
{' '}
<div role="radiogroup" aria-label="Area" style={{display: "flex", flexWrap: "wrap", gap: "6px"}}>{(v.areas || []).map((a, i1) => (<React.Fragment key={i1}>
<button role="radio" aria-checked={a?.checked} onClick={a?.pick} style={{display: "inline-flex", alignItems: "center", gap: "6px", height: "38px", padding: "0 14px", borderRadius: "999px", border: `1px solid ${a?.border ?? ""}`, background: a?.bg, color: a?.fg, fontSize: "13.5px", fontWeight: "500"}}>{(a?.isOn) ? (<>
<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12l5 5 9-10" /></svg>
</>) : null}
{a?.name}</button>
</React.Fragment>))}</div>
{' '}
<div style={{display: "flex", flexWrap: "wrap", alignItems: "center", gap: "10px"}}><button onClick={v.followAct} style={{height: "44px", padding: "0 18px", borderRadius: "999px", border: v.followBorder, background: v.followBg, color: v.followFg, fontSize: "14px", fontWeight: "600"}}>{v.followLabel}</button>
{' '}
<span style={{fontSize: "12.5px", color: "#6B7080"}}>Saved on this device only</span></div></div></div>
{' '}
<div className="ph ph-cottage hero-ph" role="img" aria-label="A small backyard home behind a main house" style={{flex: "1 1 380px", minHeight: "340px", borderRadius: "22px"}} /></section>
{' '}
<div className="tiles" style={{marginTop: "28px", display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: "12px"}}>{(v.tiles || []).map((t, i2) => (<React.Fragment key={i2}>
<button className="tile" onClick={t?.pick} aria-pressed={t?.pressed} style={{"--i": i2, display: "flex", flexDirection: "column", gap: "6px", padding: "16px 18px", border: `2px solid ${t?.ring ?? ""}`, borderRadius: "18px", background: t?.solid, color: t?.ink, textAlign: "left"}}><span style={{display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%"}}><span className={`ic i-${t?.licon ?? ""}`} style={{width: "22px", height: "22px", opacity: "1"}} />
<span style={{fontSize: "11px", fontWeight: "600", letterSpacing: "0.08em", textTransform: "uppercase"}}>{t?.level}</span></span>
{' '}
<span className="tile-n" style={{fontFamily: "'Instrument Serif', serif", fontSize: "44px", lineHeight: "1"}}>{t?.count}</span>
{' '}
<span className="tile-l" style={{fontSize: "13px"}}>{t?.label}</span></button>
</React.Fragment>))}</div>
{' '}
<div className="cols" style={{marginTop: "32px", display: "flex", flexWrap: "wrap", gap: "32px", alignItems: "flex-start"}}><div style={{flex: "999 1 560px", minWidth: "0", display: "flex", flexDirection: "column", gap: "12px"}}><div style={{display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "baseline", gap: "8px"}}><h2 style={{margin: "0", fontFamily: "'Instrument Serif', serif", fontWeight: "400", fontSize: "32px"}}>Latest housing laws</h2>
{' '}
<span style={{fontSize: "13px", color: "#6B7080"}}>{v.listCount}</span></div>
{' '}
<div className="frail" role="group" aria-label="Subtopic">{(v.subs || []).map((sb, i3) => (<React.Fragment key={i3}>
<button onClick={sb?.pick} aria-pressed={sb?.pressed} style={{display: "inline-flex", alignItems: "center", gap: "6px", height: "36px", padding: "0 14px", borderRadius: "999px", border: `1px solid ${sb?.border ?? ""}`, background: sb?.bg, color: sb?.fg, fontSize: "13.5px", fontWeight: "500", whiteSpace: "nowrap"}}>{sb?.name}
<span style={{fontFamily: "'JetBrains Mono', monospace", fontSize: "11.5px", opacity: "0.7"}}>{sb?.n}</span></button>
</React.Fragment>))}</div>
{' '}
{(v.laws || []).map((law, i4) => (<React.Fragment key={i4}>
<a href="/law" className="lcard" style={{"--i": i4, display: "flex", gap: "20px", padding: "18px 20px", background: "#FFFFFF", border: "1px solid #E7E6E1", borderRadius: "18px"}}><span style={{flex: "1", minWidth: "0", display: "flex", flexDirection: "column", gap: "8px"}}><span style={{display: "flex", flexWrap: "wrap", alignItems: "center", gap: "6px 10px", fontSize: "13px", color: "#6B7080"}}><span style={{display: "inline-flex", alignItems: "center", gap: "5px", padding: "2px 9px", borderRadius: "999px", background: law?.tint, color: law?.deep, fontWeight: "600"}}><span style={{width: "6px", height: "6px", borderRadius: "50%", background: law?.hue}} />
{law?.level}</span>
{' '}
<span>{law?.place}</span>
{' '}
<span className="lc-id" style={{marginLeft: "auto", fontFamily: "'JetBrains Mono', monospace", fontSize: "12px"}}>{law?.id}</span></span>
{' '}
<span className="lc-t" style={{fontFamily: "'Instrument Serif', serif", fontSize: "25px", lineHeight: "1.12", color: "#16181D"}}>{law?.pre}
<mark className="hl" style={{color: "inherit", borderRadius: "3px"}}>{law?.hit}</mark>
{law?.post}</span>
{' '}
<span className="lc-s" style={{fontSize: "14.5px", lineHeight: "1.5", color: "#3D404A"}}>{law?.summary}</span>
{' '}
<span style={{display: "flex", flexWrap: "wrap", alignItems: "center", gap: "6px 14px", fontSize: "13px", color: "#6B7080"}}><span style={{padding: "3px 10px", borderRadius: "999px", background: law?.statusBg, color: law?.statusFg, border: `1px solid ${law?.statusBorder ?? ""}`, fontWeight: "500"}}>{law?.status}</span>
{' '}
<span style={{display: "inline-flex", alignItems: "center", gap: "5px"}}><span className={`ic i-${law?.icon ?? ""}`} style={{width: "14px", height: "14px"}} />
{law?.topic}</span>
{' '}
<span>{law?.passedLabel}</span>
{' '}
<span className="lc-cov">{law?.covLabel}</span></span></span>
{' '}
{(law?.hasPhoto) ? (<>
<span className={`ph ph-${law?.photo ?? ""} lc-ph`} role="img" aria-label={law?.photoAlt} style={{flex: "none", width: "132px", height: "132px", borderRadius: "14px", alignSelf: "center"}} />
</>) : null}</a>
</React.Fragment>))}
{' '}
{(v.noLaws) ? (<>
<div style={{padding: "32px", border: "1px dashed #C9C7BF", borderRadius: "18px", textAlign: "center", color: "#6B7080"}}>No housing laws match.{' '}
<button onClick={v.clearFilters} style={{border: "0", background: "none", padding: "0", font: "inherit", fontWeight: "600", color: "#3E3EA8"}}>Clear filters</button></div>
</>) : null}
{' '}
<div style={{marginTop: "12px", borderTop: "1px solid #E7E6E1"}}><button onClick={v.tgAbout} aria-expanded={v.aboutExp} style={{width: "100%", minHeight: "56px", padding: "0", border: "0", background: "none", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px", textAlign: "left", fontSize: "16px", fontWeight: "600", color: "#16181D"}}>What counts as a housing law
<svg className="chev" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6B7080" strokeWidth="2" strokeLinecap="round" aria-hidden="true" style={{transform: `rotate(${v.aboutRot ?? ""})`}}><path d="M6 9l6 6 6-6" /></svg></button>
{' '}
{(v.aboutOpen) ? (<>
<div style={{padding: "0 0 18px", fontSize: "14.5px", lineHeight: "1.6", color: "#3D404A", maxWidth: "680px"}}><p style={{margin: "0 0 8px"}}>A law lands here when its main effect is on homes or the people living in them: what can be built, who can rent and on what terms, and help for people without stable housing.</p>
{' '}
<p style={{margin: "0"}}>Property tax laws sit under Taxes, and building codes under Infrastructure, unless they mainly change rents or what can be built. A law can carry two topics.</p></div>
</>) : null}</div>
{' '}
<div style={{borderTop: "1px solid #E7E6E1", borderBottom: "1px solid #E7E6E1"}}><button onClick={v.tgRel} aria-expanded={v.relExp} style={{width: "100%", minHeight: "56px", padding: "0", border: "0", background: "none", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px", textAlign: "left", fontSize: "16px", fontWeight: "600", color: "#16181D"}}>Related topics
<svg className="chev" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6B7080" strokeWidth="2" strokeLinecap="round" aria-hidden="true" style={{transform: `rotate(${v.relRot ?? ""})`}}><path d="M6 9l6 6 6-6" /></svg></button>
{' '}
{(v.relOpen) ? (<>
<div style={{display: "flex", flexWrap: "wrap", gap: "8px", padding: "0 0 18px"}}><a href="/topics" style={{display: "inline-flex", alignItems: "center", gap: "6px", height: "36px", padding: "0 14px", borderRadius: "999px", border: "1px solid #E7E6E1", background: "#FFFFFF", fontSize: "13.5px"}}><span className="ic i-taxes" style={{width: "14px", height: "14px"}} />
Taxes</a>
{' '}
<a href="/topics" style={{display: "inline-flex", alignItems: "center", gap: "6px", height: "36px", padding: "0 14px", borderRadius: "999px", border: "1px solid #E7E6E1", background: "#FFFFFF", fontSize: "13.5px"}}><span className="ic i-infrastructure" style={{width: "14px", height: "14px"}} />
Infrastructure</a>
{' '}
<a href="/topics" style={{display: "inline-flex", alignItems: "center", gap: "6px", height: "36px", padding: "0 14px", borderRadius: "999px", border: "1px solid #E7E6E1", background: "#FFFFFF", fontSize: "13.5px"}}><span className="ic i-business" style={{width: "14px", height: "14px"}} />
Business</a></div>
</>) : null}</div></div>
{' '}
<aside className="rail-r" style={{flex: "1 1 320px", maxWidth: "380px", display: "flex", flexDirection: "column", gap: "16px"}}><section style={{padding: "20px", borderRadius: "20px", background: "#FFFFFF", border: "1px solid #E7E6E1"}}><h2 style={{margin: "0 0 4px", fontFamily: "'Instrument Serif', serif", fontWeight: "400", fontSize: "26px"}}>Taking effect soon</h2>
{' '}
<p style={{margin: "0 0 12px", fontSize: "13px", color: "#6B7080"}}>Housing laws with a start date ahead</p>
{' '}
<div style={{display: "flex", flexDirection: "column", gap: "10px"}}>{(v.soon || []).map((x, i5) => (<React.Fragment key={i5}>
<a href="/law" style={{display: "flex", alignItems: "center", gap: "12px"}}><span style={{width: "48px", height: "52px", flex: "none", borderRadius: "10px", background: x?.tint, color: x?.deep, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center"}}><span style={{fontSize: "10px", fontWeight: "600", letterSpacing: "0.06em"}}>{x?.mon}</span>
<span style={{fontFamily: "'Instrument Serif', serif", fontSize: "22px", lineHeight: "1"}}>{x?.day}</span></span>
{' '}
<span style={{minWidth: "0"}}><span style={{display: "block", fontSize: "14px", fontWeight: "500", lineHeight: "1.3"}}>{x?.title}</span>
<span style={{display: "block", marginTop: "2px", fontSize: "12px", color: "#6B7080"}}>{x?.place}</span></span></a>
</React.Fragment>))}</div>
{' '}
<a href="/calendar" style={{display: "inline-block", marginTop: "14px", fontSize: "13.5px", fontWeight: "600", color: "#3E3EA8"}}>Open calendar</a></section>
{' '}
<a href="/compare" style={{display: "flex", flexDirection: "column", gap: "10px", padding: "20px", borderRadius: "20px", background: "#0B7F72", color: "#FFFFFF"}}><span style={{fontSize: "11px", fontWeight: "600", letterSpacing: "0.08em", textTransform: "uppercase", opacity: "0.85"}}>Compare</span>
{' '}
<span style={{fontFamily: "'Instrument Serif', serif", fontSize: "26px", lineHeight: "1.1"}}>Short-term rental rules, side by side</span>
{' '}
<span style={{fontSize: "13.5px", lineHeight: "1.45", opacity: "0.92"}}>DeKalb County, Austin, Savannah and Tucker: fees, caps and who has to register.</span>
{' '}
<span style={{alignSelf: "flex-start", marginTop: "4px", display: "inline-flex", alignItems: "center", height: "38px", padding: "0 14px", borderRadius: "999px", background: "#FFFFFF", color: "#0A6B60", fontSize: "13.5px", fontWeight: "600"}}>Compare places</span></a>
{' '}
<section style={{padding: "20px", borderRadius: "20px", background: "#FFFFFF", border: "1px solid #E7E6E1"}}><h2 style={{margin: "0 0 12px", fontSize: "12px", fontWeight: "600", letterSpacing: "0.08em", textTransform: "uppercase", color: "#6B7080"}}>Most active places in 2026</h2>
{' '}
<div style={{display: "flex", flexDirection: "column", gap: "10px"}}>{(v.active || []).map((p, i6) => (<React.Fragment key={i6}>
<div style={{display: "grid", gridTemplateColumns: "110px minmax(0, 1fr) 28px", alignItems: "center", gap: "10px", fontSize: "13px"}}><span style={{whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis"}}>{p?.name}</span>
{' '}
<span style={{height: "8px", borderRadius: "4px", background: "#EFEEE9", overflow: "hidden"}}><span className="bar grow" style={{"--i": i6, display: "block", height: "100%", width: p?.w, borderRadius: "4px", background: p?.hue}} /></span>
{' '}
<span style={{textAlign: "right", fontFamily: "'JetBrains Mono', monospace", fontSize: "12px"}}>{p?.n}</span></div>
</React.Fragment>))}</div></section></aside></div></main>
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

export default TopicPage;
