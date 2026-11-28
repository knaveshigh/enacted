'use client';
/* Generated from the mockup's Law.dc.html by convert.mjs. Edit the mockup template, then regenerate. */
/* eslint-disable */
import React from 'react';
import { DCLogic } from '../lib/dc';

const CSS = "\nbody{margin:0;background:#FAFAF7}\na{color:#16181D;text-decoration:none}a:hover{color:#3E3EA8}\nbutton,input,select{font-family:inherit}button{cursor:pointer}\n.ic{display:inline-block;flex:none;width:18px;height:18px;background:currentColor;border-radius:50%;opacity:.35;-webkit-mask:center/contain no-repeat;mask:center/contain no-repeat}\n.ph{background:#E9E7E0 center/cover no-repeat}\n.i-nation{-webkit-mask-image:url(/assets/icons/nation.png);mask-image:url(/assets/icons/nation.png);opacity:1;border-radius:0}\n.i-state{-webkit-mask-image:url(/assets/icons/state.png);mask-image:url(/assets/icons/state.png);opacity:1;border-radius:0}\n.i-county{-webkit-mask-image:url(/assets/icons/county.png);mask-image:url(/assets/icons/county.png);opacity:1;border-radius:0}\n.i-city{-webkit-mask-image:url(/assets/icons/city.png);mask-image:url(/assets/icons/city.png);opacity:1;border-radius:0}\n.i-housing{-webkit-mask-image:url(/assets/icons/housing.png);mask-image:url(/assets/icons/housing.png);opacity:1;border-radius:0}\n.i-taxes{-webkit-mask-image:url(/assets/icons/taxes.png);mask-image:url(/assets/icons/taxes.png);opacity:1;border-radius:0}\n.i-transportation{-webkit-mask-image:url(/assets/icons/transportation.png);mask-image:url(/assets/icons/transportation.png);opacity:1;border-radius:0}\n.i-environment{-webkit-mask-image:url(/assets/icons/environment.png);mask-image:url(/assets/icons/environment.png);opacity:1;border-radius:0}\n.i-labor{-webkit-mask-image:url(/assets/icons/labor.png);mask-image:url(/assets/icons/labor.png);opacity:1;border-radius:0}\n.i-health{-webkit-mask-image:url(/assets/icons/health.png);mask-image:url(/assets/icons/health.png);opacity:1;border-radius:0}\n.i-infrastructure{-webkit-mask-image:url(/assets/icons/infrastructure.png);mask-image:url(/assets/icons/infrastructure.png);opacity:1;border-radius:0}\n.i-veterans{-webkit-mask-image:url(/assets/icons/veterans.png);mask-image:url(/assets/icons/veterans.png);opacity:1;border-radius:0}\n.i-business{-webkit-mask-image:url(/assets/icons/business.png);mask-image:url(/assets/icons/business.png);opacity:1;border-radius:0}\n.i-safety{-webkit-mask-image:url(/assets/icons/safety.png);mask-image:url(/assets/icons/safety.png);opacity:1;border-radius:0}\n.i-education{-webkit-mask-image:url(/assets/icons/education.png);mask-image:url(/assets/icons/education.png);opacity:1;border-radius:0}\n.i-renters{-webkit-mask-image:url(/assets/icons/renters.png);mask-image:url(/assets/icons/renters.png);opacity:1;border-radius:0}\n.i-builders{-webkit-mask-image:url(/assets/icons/builders.png);mask-image:url(/assets/icons/builders.png);opacity:1;border-radius:0}\n.ph-georgia{background-image:url(/assets/photos/georgia.jpg)}\n.ph-rural{background-image:url(/assets/photos/rural.jpg)}\n.ph-cottage{background-image:url(/assets/photos/cottage.jpg)}\n.ph-street{background-image:url(/assets/photos/street.jpg)}\n.ph-meeting{background-image:url(/assets/photos/meeting.jpg)}\n.i-law{-webkit-mask-image:url(/assets/icons/law.png);mask-image:url(/assets/icons/law.png);opacity:1;border-radius:0}\n.i-hide{-webkit-mask-image:url(/assets/icons/hide.png);mask-image:url(/assets/icons/hide.png);opacity:1;border-radius:0}\n.chev{transition:transform .2s ease}.tile{transition:transform .15s ease}.tile:hover{transform:translateY(-2px)}\n.frail{display:flex;flex-wrap:wrap;gap:8px}.mi:hover{background:#F3F1EA}\n/* Motion: small, purposeful, and off when the reader asks for reduced motion. */\n@keyframes rise{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}\n@keyframes pageIn{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}\n@keyframes dotIn{0%{opacity:0;transform:translateY(-7px) scale(.4)}70%{transform:translateY(1px) scale(1.15)}100%{opacity:1;transform:none}}\n@keyframes dotHop{0%,100%{transform:none}40%{transform:translateY(-5px)}}\n@keyframes popA{0%{transform:scale(1)}40%{transform:scale(1.35)}100%{transform:scale(1)}}\n@keyframes popB{0%{transform:scale(1)}40%{transform:scale(1.35)}100%{transform:scale(1)}}\n@keyframes toastIn{from{opacity:0;translate:0 18px}to{opacity:1;translate:0 0}}\n@keyframes accIn{from{opacity:0;transform:translateY(-5px)}to{opacity:1;transform:none}}\n@keyframes menuIn{from{opacity:0;transform:translateY(-4px) scale(.97)}to{opacity:1;transform:none}}\n@keyframes sheetUp{from{transform:translateY(100%)}to{transform:none}}\n@keyframes fadeIn{from{opacity:0}to{opacity:1}}\n@keyframes grow{from{transform:scaleX(0)}to{transform:none}}\n@keyframes mark{to{background-size:100% 100%}}\n@keyframes develop{from{filter:saturate(.15) brightness(1.08);transform:scale(1.035)}to{filter:none;transform:none}}\n@keyframes drawA{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}\n@keyframes drawB{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}\n@keyframes chipA{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:none}}\n@keyframes chipB{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:none}}\n@keyframes ring{0%{box-shadow:0 0 0 0 rgba(22,24,29,.35)}100%{box-shadow:0 0 0 9px rgba(22,24,29,0)}}\nmain{animation:pageIn .45s cubic-bezier(.2,.7,.2,1) backwards}\n.dots>span{animation:dotIn .5s cubic-bezier(.3,1.4,.5,1) both}.dots>span:nth-child(2){animation-delay:.07s}.dots>span:nth-child(3){animation-delay:.14s}.dots>span:nth-child(4){animation-delay:.21s}\na:hover>.dots>span,a:focus-visible>.dots>span{animation:dotHop .5s ease both}a:hover>.dots>span:nth-child(2){animation-delay:.06s}a:hover>.dots>span:nth-child(3){animation-delay:.12s}a:hover>.dots>span:nth-child(4){animation-delay:.18s}\n.fc{display:inline-block;animation:popA .45s cubic-bezier(.3,1.6,.5,1)}.fc1,.fc3,.fc5,.fc7,.fc9,.fc11,.fc13,.fc15,.fc17,.fc19,.fc21,.fc23,.fc25,.fc27,.fc29,.fc31,.fc33,.fc35,.fc37,.fc39,.fc41,.fc43,.fc45,.fc47,.fc49,.fc51,.fc53,.fc55,.fc57,.fc59,.fc61,.fc63,.fc65,.fc67,.fc69,.fc71,.fc73,.fc75,.fc77,.fc79{animation-name:popB}\nbutton{transition:background-color .18s ease,color .18s ease,border-color .18s ease,box-shadow .18s ease,transform .12s ease,opacity .18s ease}button:active{transform:scale(.97)}\n.lcard,.card,.tcard,.tile{animation:rise .5s cubic-bezier(.2,.7,.2,1) backwards;animation-delay:calc(min(var(--i,0),8) * 45ms)}\n.lcard,.card{transition:transform .2s ease,box-shadow .2s ease,border-color .2s ease}.lcard:hover,.card:hover{transform:translateY(-2px);box-shadow:0 12px 28px -16px rgba(22,24,29,.35);border-color:#D8D6CE!important}\n.lc-ph,.card .ph{transition:transform .6s cubic-bezier(.2,.7,.2,1)}.lcard:hover .lc-ph,.card:hover .ph{transform:scale(1.04)}\n.feat-ph{transition:transform 1.2s cubic-bezier(.2,.7,.2,1)}.feat:hover .feat-ph{transform:scale(1.04)}\n.hero-ph{animation:develop 1.2s cubic-bezier(.2,.7,.2,1) both}\n.toast{animation:toastIn .35s cubic-bezier(.2,.9,.3,1.25) both}\n[aria-expanded=\"true\"]+*{animation:accIn .28s cubic-bezier(.2,.7,.2,1) both}\n.chev{transition:transform .28s cubic-bezier(.3,1.5,.5,1)}\n[role=\"menu\"]{transform-origin:top right;animation:menuIn .18s ease-out both}\n.sheet{animation:sheetUp .34s cubic-bezier(.2,.9,.3,1) both}.scrim{animation:fadeIn .25s ease both}.fsheet{animation:menuIn .22s ease-out both}\n.bar{transition:width .55s cubic-bezier(.2,.8,.2,1)}.tc-bar>span,.grow{transform-origin:left center;animation:grow .7s cubic-bezier(.2,.8,.2,1) both;animation-delay:calc(min(var(--i,0),8) * 45ms + .15s)}\n.mp{transition:fill .45s ease,opacity .12s ease}\n.sel-line{stroke-dasharray:1;stroke-dashoffset:0}.drawA{animation:drawA .7s cubic-bezier(.3,.7,.2,1) both}.drawB{animation:drawB .7s cubic-bezier(.3,.7,.2,1) both}\n.swapA .cal-chip{animation:chipA .35s ease both}.swapB .cal-chip{animation:chipB .35s ease both}.cal-cell{transition:background-color .15s ease,box-shadow .2s ease}.today{animation:ring 1.4s .6s ease-out 2}\nmark.hl{background:linear-gradient(#FCE7A8,#FCE7A8) no-repeat 0 0/0% 100%;animation:mark .6s .3s cubic-bezier(.2,.8,.2,1) forwards}\n.knob{transition:transform .22s cubic-bezier(.3,1.5,.5,1)}.track{transition:background-color .2s ease}\n.lp{position:relative;overflow:hidden}.lp::after{content:\"\";position:absolute;left:0;right:0;bottom:0;height:3px;background:#F5B83D;transform:scaleX(0);transform-origin:left}.lp:active::after{transform:scaleX(1);transition:transform .45s linear}\n.obar{transition:background-color .35s ease}\n@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:.01ms!important;animation-delay:0s!important;animation-iteration-count:1!important;transition-duration:.01ms!important}}\n@media (max-width:640px){\n.hdr-in{padding:10px 16px!important;gap:8px!important}.hdr-logo{margin-right:auto}.hdr-word{font-size:27px!important}.hdr-search{display:none!important}.hdr-sample{order:1;font-size:11px!important;padding:3px 8px!important}.hdr-sbtn{order:2;display:grid!important}.hdr-sign{order:3;padding:12px 14px!important;font-size:13px!important;gap:6px!important}.fol-t{display:none}\n.fsheet{animation-name:sheetUp!important}.hdr-nav{order:9;flex-basis:100%;display:grid!important;grid-template-columns:repeat(5,minmax(0,1fr));gap:2px!important;font-size:13px!important}.hdr-nav a{padding:12px 0!important;text-align:center}.nav-x{display:none}.nav-more{display:block!important}\n.pg{padding-left:16px!important;padding-right:16px!important}.pt{padding-top:20px!important}.cols{gap:24px!important;margin-top:24px!important}.rail-l,.rail-r{max-width:none!important;flex-basis:100%!important}.h2{font-size:30px!important}\n.seg{width:100%;box-sizing:border-box}.seg button{flex:1;padding:0 6px!important}.hero-ph{min-height:210px!important;flex-basis:100%!important}\n.frail{flex-wrap:nowrap;overflow-x:auto;margin:0 -16px;padding:0 16px 4px;scrollbar-width:none}.frail::-webkit-scrollbar{display:none}.frail>*{flex:none}.toast{left:16px!important;right:16px!important;transform:none!important;bottom:16px!important}\n.lcard{padding:14px!important;gap:12px!important;border-radius:16px!important}.lc-t{font-size:21px!important}.lc-s{font-size:13.5px!important;display:-webkit-box!important;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}.lc-ph{width:72px!important;height:72px!important;align-self:flex-start!important;border-radius:12px!important}.lc-id,.lc-cov{display:none}.foot{padding-top:28px!important;padding-bottom:32px!important;gap:24px!important}\n.h1-law{font-size:40px!important}.lead{font-size:17px!important}.hero-act>*{flex:1 1 auto;justify-content:center}.hero-act>*:first-child{flex-basis:100%}.facts{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:8px!important}.fact{padding:12px 14px!important}.fact-v{font-size:16px!important}\n.acc-body{padding:0 16px 14px 18px!important}.sec-body{padding:0 4px 16px 0!important}.sec-num{width:44px!important}.path{grid-template-columns:1fr!important}.path li{border-top:0!important;border-left:4px var(--s,solid) var(--c);padding:0 0 18px 20px!important;position:relative}.path li:last-child{padding-bottom:0!important}.path .dot{position:absolute;top:2px;left:calc(-2px - var(--d) / 2);margin:0!important}.path .pd{margin-top:0!important}\n}\n";

class LawPage extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { data: this.loadStore(), open: { c1: true }, method: false, toast: null };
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
    const flip = (k) => () => this.setState({ open: { ...this.state.open, [k]: !this.state.open[k] } });
    const acc = (k) => ({ open: !!o[k], exp: o[k] ? 'true' : 'false', rot: o[k] ? '180deg' : '0deg', toggle: flip(k) });
    const CH = [
      ['c1', 'One accessory unit per lot, no variance needed', 'In single-family zones, a homeowner may build one accessory unit: a detached cottage, a unit over a garage, or a basement apartment. Permits are reviewed by staff instead of going to the zoning board.', 'Sec. 3(a)'],
      ['c2', 'Size and setback limits', 'The unit is capped at a set share of the main house’s floor area and must meet the zone’s rear and side setbacks. Height may not exceed the main house.', 'Sec. 3(b)–(d)'],
      ['c3', 'The owner lives on the property', 'The owner must live in either the main house or the accessory unit. This was the provision behind the one vote against.', 'Sec. 4']
    ];
    const changes = CH.map(([k, title, detail, ref], i) => {
      const a = acc(k);
      return { ...a, n: i + 1, title, detail, ref, border: a.open ? '#E0A9BE' : '#E7E6E1', numBg: a.open ? '#C93A6E' : '#FBE8EF', numFg: a.open ? '#FFFFFF' : '#A02A58' };
    });
    const SEC = [
      ['s1', 'Sec. 1', 'Purpose', 'States the city’s aim of adding modest housing options within existing neighborhoods. (Sample text.)'],
      ['s2', 'Sec. 2', 'Definitions', 'Defines accessory dwelling unit, principal dwelling, and owner-occupant for this ordinance. (Sample text.)'],
      ['s3', 'Sec. 3', 'Standards', 'Sets the size cap, setbacks, height limit and parking rules for accessory units. (Sample text.)'],
      ['s4', 'Sec. 4', 'Owner occupancy', 'Requires the owner to live on the property and record a covenant with the county. (Sample text.)'],
      ['s5', 'Sec. 5', 'Effective date', 'This ordinance takes effect January 1, 2027. (Sample text.)']
    ];
    const sections = SEC.map(([k, num, title, body]) => ({ ...acc(k), num, title, body }));
    const allOpen = SEC.every(([k]) => o[k]);
    const FQ = [
      ['f1', 'Can I rent out the new unit?', 'Yes. Either the main house or the accessory unit can be rented, as long as the owner lives in the other one. Short-term rental rules still apply. (Sample answer.)'],
      ['f2', 'When can I apply for a permit?', 'Applications open when the ordinance takes effect on January 1, 2027. (Sample answer.)'],
      ['f3', 'Does this apply outside city limits?', 'No. It covers the City of Decatur only. Unincorporated DeKalb County follows county zoning. (Sample answer.)']
    ];
    const faqs = FQ.map(([k, q, a]) => {
      const x = acc(k);
      return { ...x, q, a, bg: x.open ? '#FBE8EF' : '#F3F1EA', sign: x.open ? '−' : '+', btnBg: x.open ? '#C93A6E' : '#FFFFFF', btnFg: x.open ? '#FFFFFF' : '#16181D' };
    });
    const LAW = { key: 'dc-adu', pk: 'decatur', topic: 'Housing', title: 'Accessory dwelling units allowed by right', level: 'City' };
    const follows = this.state.data.follows;
    const by = follows.filter((f) => this.matches(f, LAW));
    const lawF = follows.find((f) => f.kind === 'law' && f.key === LAW.key);
    const lawFollowed = !!lawF;
    const others = by.filter((f) => f.kind !== 'law');
    const toggleLawFollow = () => lawFollowed
      ? this.change('Unfollowed this law', (n) => { n.follows = n.follows.filter((f) => !(f.kind === 'law' && f.key === LAW.key)); })
      : this.change('Following this law', (n) => { n.follows.push({ id: 'l-' + LAW.key, kind: 'law', key: LAW.key, name: LAW.title, level: LAW.level, alerts: 'changes' }); });
    return {
      followCount: follows.length,
      lawFollowed: lawFollowed ? 'true' : 'false',
      toggleLawFollow,
      fbLabel: lawFollowed ? 'Following this law' : 'Follow this law',
      fbBg: lawFollowed ? '#FFFFFF' : '#16181D',
      fbFg: lawFollowed ? '#16181D' : '#FFFFFF',
      fbFill: lawFollowed ? 'currentColor' : 'none',
      inFeedLine: by.length ? 'In your feed from ' + this.label(by[0]) + (by.length > 1 ? ' and ' + (by.length - 1) + ' more' : '') : 'Not in your feed',
      feedPillBg: by.length ? '#FFFFFF' : 'transparent',
      feedPillFg: by.length ? '#16181D' : '#5A2A40',
      sideTitle: lawFollowed ? 'You follow this law' : 'Follow this law',
      sideText: lawFollowed ? 'You get an alert on this device when it takes effect, is amended, or is challenged in court.' : (others.length ? 'It is already in your feed from ' + this.label(others[0]) + '. Follow it to get status alerts too.' : 'Get an alert on this device when it takes effect, is amended, or is challenged in court.'),
      sbLabel: lawFollowed ? 'Unfollow' : 'Follow',
      sbBg: lawFollowed ? 'transparent' : '#FFFFFF',
      sbFg: lawFollowed ? '#FFFFFF' : '#16181D',
      hasToast: !!this.state.toast,
      toastText: this.state.toast ? this.state.toast.text : '',
      undo: () => this.undoChange(),
      changes,
      sections,
      allSectionsLabel: allOpen ? 'Collapse all' : 'Expand all',
      toggleAllSections: () => { const n = { ...this.state.open }; SEC.forEach(([k]) => { n[k] = !allOpen; }); this.setState({ open: n }); },
      faqs,
      methodOpen: this.state.method,
      methodExp: this.state.method ? 'true' : 'false',
      methodRot: this.state.method ? '180deg' : '0deg',
      toggleMethod: () => this.setState({ method: !this.state.method })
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
<section style={{background: "#FBE8EF"}}><div className="pg pt" style={{maxWidth: "1280px", margin: "0 auto", padding: "28px 32px 36px", boxSizing: "border-box"}}><nav aria-label="Breadcrumb" style={{display: "flex", flexWrap: "wrap", gap: "8px", fontSize: "13px", color: "#7A3A55"}}><a href="/place" style={{color: "#7A3A55"}}>United States</a>
<span aria-hidden="true">/</span>
{' '}
<a href="/place" style={{color: "#7A3A55"}}>Georgia</a>
<span aria-hidden="true">/</span>
{' '}
<a href="/" style={{color: "#7A3A55"}}>DeKalb County</a>
<span aria-hidden="true">/</span>
{' '}
<a href="/place" style={{color: "#7A3A55"}}>Decatur</a>
<span aria-hidden="true">/</span>
{' '}
<span style={{color: "#16181D", fontWeight: "500"}}>Ord. O-26-31</span></nav>
{' '}
<div style={{display: "flex", flexWrap: "wrap", gap: "32px", marginTop: "22px", alignItems: "stretch"}}><div style={{flex: "999 1 520px", display: "flex", flexDirection: "column", gap: "16px"}}><div style={{display: "flex", flexWrap: "wrap", alignItems: "center", gap: "10px", fontSize: "13px"}}><span style={{display: "inline-flex", alignItems: "center", gap: "6px", padding: "5px 12px", borderRadius: "999px", background: "#C93A6E", color: "#FFFFFF", fontSize: "12px", fontWeight: "600"}}><span className="ic i-city" style={{width: "14px", height: "14px"}} />
City</span>
{' '}
<span style={{color: "#5A2A40"}}>Decatur, GA · City Commission</span>
{' '}
<span style={{display: "inline-flex", alignItems: "center", gap: "6px", padding: "5px 12px", borderRadius: "999px", background: v.feedPillBg, color: v.feedPillFg, fontSize: "12px", fontWeight: "500"}}><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2" />
<path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>
{v.inFeedLine}</span>
{' '}
<span style={{fontFamily: "'JetBrains Mono', monospace", fontSize: "12px", color: "#5A2A40"}}>Ord. O-26-31</span>
{' '}
<span style={{display: "inline-flex", alignItems: "center", gap: "6px", padding: "5px 12px", borderRadius: "999px", background: "#FFFFFF", fontSize: "12px", fontWeight: "500"}}><span className="ic i-housing" style={{width: "14px", height: "14px"}} />
Housing</span></div>
{' '}
<h1 className="h1-law" style={{margin: "0", fontFamily: "'Instrument Serif', serif", fontWeight: "400", fontSize: "64px", lineHeight: "1", letterSpacing: "-0.015em"}}>Accessory dwelling units allowed by right</h1>
{' '}
<p className="lead" style={{margin: "0", maxWidth: "640px", fontSize: "19px", lineHeight: "1.55", color: "#2A2D35"}}>Decatur homeowners can add one small second home on their lot, in a backyard cottage, over a garage or in a basement, without asking for a variance.</p>
{' '}
<div className="hero-act" style={{display: "flex", flexWrap: "wrap", gap: "10px", marginTop: "auto"}}><button onClick={v.toggleLawFollow} aria-pressed={v.lawFollowed} style={{height: "44px", padding: "0 20px", display: "inline-flex", alignItems: "center", gap: "8px", borderRadius: "999px", border: "1px solid #16181D", background: v.fbBg, color: v.fbFg, fontSize: "14px", fontWeight: "600"}}><svg width="16" height="16" viewBox="0 0 24 24" fill={v.fbFill} stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true"><path d="M6 4h12v17l-6-4-6 4z" /></svg>
{v.fbLabel}</button>
{' '}
<a href="#text" style={{height: "44px", padding: "0 20px", display: "inline-flex", alignItems: "center", gap: "8px", borderRadius: "999px", background: "#FFFFFF", fontSize: "14px", fontWeight: "600"}}>Read the adopted text</a>
{' '}
<a href="#share" style={{height: "44px", padding: "0 20px", display: "inline-flex", alignItems: "center", borderRadius: "999px", border: "1px solid #16181D", fontSize: "14px", fontWeight: "600"}}>Share</a></div></div>
{' '}
<div className="ph hero-ph ph-cottage" role="img" aria-label="Small wooden backyard unit with a patio" style={{flex: "1 1 380px", minHeight: "340px", borderRadius: "20px"}} /></div></div></section>
{' '}
<main className="pg" style={{maxWidth: "1280px", margin: "0 auto", padding: "0 32px 80px", boxSizing: "border-box"}}><div className="facts" style={{display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "12px", marginTop: "-1px", paddingTop: "24px"}}><div className="fact" style={{background: "#FFFFFF", border: "1px solid #E7E6E1", borderRadius: "16px", padding: "18px 20px"}}><div style={{fontSize: "12px", color: "#6B7080"}}>Adopted</div>
{' '}
<div className="fact-v" style={{marginTop: "6px", fontFamily: "'JetBrains Mono', monospace", fontSize: "20px", fontWeight: "500"}}>Nov 18, 2026</div>
{' '}
<div style={{marginTop: "2px", fontSize: "12px", color: "#6B7080"}}>City Commission meeting</div></div>
{' '}
<div className="fact" style={{background: "#C93A6E", color: "#FFFFFF", borderRadius: "16px", padding: "18px 20px"}}><div style={{fontSize: "12px"}}>Takes effect</div>
{' '}
<div className="fact-v" style={{marginTop: "6px", fontFamily: "'JetBrains Mono', monospace", fontSize: "20px", fontWeight: "500"}}>Jan 1, 2027</div>
{' '}
<div style={{marginTop: "2px", fontSize: "12px"}}>in 34 days</div></div>
{' '}
<div className="fact" style={{background: "#FFFFFF", border: "1px solid #E7E6E1", borderRadius: "16px", padding: "18px 20px"}}><div style={{fontSize: "12px", color: "#6B7080"}}>Final vote</div>
{' '}
<div className="fact-v" style={{marginTop: "6px", fontFamily: "'JetBrains Mono', monospace", fontSize: "20px", fontWeight: "500"}}>4 – 1</div>
{' '}
<div style={{display: "grid", gridTemplateColumns: "repeat(5, minmax(0, 1fr))", gap: "3px", marginTop: "8px"}} role="img" aria-label="4 yes, 1 no"><span style={{height: "6px", borderRadius: "3px", background: "#16181D"}} />
<span style={{height: "6px", borderRadius: "3px", background: "#16181D"}} />
<span style={{height: "6px", borderRadius: "3px", background: "#16181D"}} />
<span style={{height: "6px", borderRadius: "3px", background: "#16181D"}} />
<span style={{height: "6px", borderRadius: "3px", background: "#D8D6CE"}} /></div></div>
{' '}
<div className="fact" style={{background: "#FFFFFF", border: "1px solid #E7E6E1", borderRadius: "16px", padding: "18px 20px"}}><div style={{fontSize: "12px", color: "#6B7080"}}>News coverage</div>
{' '}
<div className="fact-v" style={{marginTop: "6px", fontFamily: "'JetBrains Mono', monospace", fontSize: "20px", fontWeight: "500"}}>4 stories</div>
{' '}
<div style={{marginTop: "2px", fontSize: "12px", color: "#6B7080"}}>3 local · 1 state</div></div></div>
{' '}
<div className="cols" style={{display: "flex", flexWrap: "wrap", gap: "40px", marginTop: "40px", alignItems: "flex-start"}}><article style={{flex: "999 1 560px", minWidth: "0", display: "flex", flexDirection: "column", gap: "44px"}}><section><h2 className="h2" style={{margin: "0 0 14px", fontFamily: "'Instrument Serif', serif", fontWeight: "400", fontSize: "34px"}}>What changes</h2>
{' '}
<div style={{display: "flex", flexDirection: "column", gap: "8px"}}>{(v.changes || []).map((c, i1) => (<React.Fragment key={i1}>
<div style={{background: "#FFFFFF", border: `1px solid ${c?.border ?? ""}`, borderRadius: "14px"}}><button onClick={c?.toggle} aria-expanded={c?.exp} style={{width: "100%", minHeight: "56px", padding: "12px 18px", border: "0", background: "none", display: "flex", alignItems: "center", gap: "14px", textAlign: "left", fontSize: "16px", fontWeight: "500", color: "#16181D"}}><span style={{flex: "none", width: "28px", height: "28px", borderRadius: "50%", background: c?.numBg, color: c?.numFg, display: "grid", placeItems: "center", fontFamily: "'JetBrains Mono', monospace", fontSize: "13px"}}>{c?.n}</span>
{' '}
<span style={{flex: "1"}}>{c?.title}</span>
{' '}
<svg className="chev" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6B7080" strokeWidth="2" strokeLinecap="round" aria-hidden="true" style={{transform: `rotate(${c?.rot ?? ""})`}}><path d="M6 9l6 6 6-6" /></svg></button>
{' '}
{(c?.open) ? (<>
<div className="acc-body" style={{padding: "0 18px 16px 60px", display: "flex", flexDirection: "column", gap: "8px", lineHeight: "1.55", color: "#3D404A"}}><p style={{margin: "0"}}>{c?.detail}</p>
{' '}
<span style={{fontFamily: "'JetBrains Mono', monospace", fontSize: "12px", color: "#A02A58"}}>{c?.ref}</span></div>
</>) : null}</div>
</React.Fragment>))}</div>
{' '}
<div style={{display: "flex", flexWrap: "wrap", alignItems: "center", gap: "8px", marginTop: "16px", fontSize: "13px", color: "#6B7080"}}>Who it affects{' '}
<span style={{display: "inline-flex", alignItems: "center", gap: "6px", padding: "6px 12px", borderRadius: "999px", background: "#FBE8EF", color: "#16181D"}}><span className="ic i-housing" style={{width: "14px", height: "14px"}} />
Homeowners</span>
{' '}
<span style={{display: "inline-flex", alignItems: "center", gap: "6px", padding: "6px 12px", borderRadius: "999px", background: "#EEEEFB", color: "#16181D"}}><span className="ic i-renters" style={{width: "14px", height: "14px"}} />
Renters</span>
{' '}
<span style={{display: "inline-flex", alignItems: "center", gap: "6px", padding: "6px 12px", borderRadius: "999px", background: "#FCF1D6", color: "#16181D"}}><span className="ic i-builders" style={{width: "14px", height: "14px"}} />
Builders</span></div></section>
{' '}
<section><h2 className="h2" style={{margin: "0 0 18px", fontFamily: "'Instrument Serif', serif", fontWeight: "400", fontSize: "34px"}}>The path</h2>
{' '}
<ol className="path" style={{margin: "0", padding: "0", listStyle: "none", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))"}}><li style={{"--c": "#16181D", paddingRight: "12px", borderTop: "4px solid var(--c)"}}><div className="dot" style={{"--d": "14px", width: "14px", height: "14px", marginTop: "-9px", borderRadius: "50%", boxSizing: "border-box", background: "var(--c)"}} />
<div className="pd" style={{marginTop: "12px", fontFamily: "'JetBrains Mono', monospace", fontSize: "12px", color: "#6B7080"}}>Sep 8</div>
<div style={{marginTop: "4px", fontWeight: "500", color: "#16181D"}}>Introduced</div></li>
{' '}
<li style={{"--c": "#16181D", paddingRight: "12px", borderTop: "4px solid var(--c)"}}><div className="dot" style={{"--d": "14px", width: "14px", height: "14px", marginTop: "-9px", borderRadius: "50%", boxSizing: "border-box", background: "var(--c)"}} />
<div className="pd" style={{marginTop: "12px", fontFamily: "'JetBrains Mono', monospace", fontSize: "12px", color: "#6B7080"}}>Oct 6</div>
<div style={{marginTop: "4px", fontWeight: "500", color: "#16181D"}}>First reading</div></li>
{' '}
<li style={{"--c": "#16181D", paddingRight: "12px", borderTop: "4px solid var(--c)"}}><div className="dot" style={{"--d": "14px", width: "14px", height: "14px", marginTop: "-9px", borderRadius: "50%", boxSizing: "border-box", background: "var(--c)"}} />
<div className="pd" style={{marginTop: "12px", fontFamily: "'JetBrains Mono', monospace", fontSize: "12px", color: "#6B7080"}}>Nov 3</div>
<div style={{marginTop: "4px", fontWeight: "500", color: "#16181D"}}>Public hearing</div></li>
{' '}
<li style={{"--c": "#C93A6E", paddingRight: "12px", borderTop: "4px solid var(--c)"}}><div className="dot" style={{"--d": "18px", width: "18px", height: "18px", marginTop: "-11px", borderRadius: "50%", boxSizing: "border-box", background: "var(--c)", boxShadow: "0 0 0 4px #FBE8EF"}} />
<div className="pd" style={{marginTop: "12px", fontFamily: "'JetBrains Mono', monospace", fontSize: "12px", color: "#A02A58"}}>Nov 18</div>
<div style={{marginTop: "4px", fontWeight: "600", color: "#16181D"}}>Adopted, 4–1</div></li>
{' '}
<li style={{"--c": "#E0A9BE", "--s": "dashed", paddingRight: "12px", borderTop: "4px dashed var(--c)"}}><div className="dot" style={{"--d": "14px", width: "14px", height: "14px", marginTop: "-9px", borderRadius: "50%", boxSizing: "border-box", background: "#FAFAF7", border: "2px solid var(--c)"}} />
<div className="pd" style={{marginTop: "12px", fontFamily: "'JetBrains Mono', monospace", fontSize: "12px", color: "#6B7080"}}>Jan 1</div>
<div style={{marginTop: "4px", fontWeight: "500", color: "#6B7080"}}>Takes effect</div></li></ol></section>
{' '}
<section id="text"><div style={{display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "baseline", gap: "12px", marginBottom: "10px"}}><h2 className="h2" style={{margin: "0", fontFamily: "'Instrument Serif', serif", fontWeight: "400", fontSize: "34px"}}>The adopted text, by section</h2>
{' '}
<button onClick={v.toggleAllSections} style={{padding: "0", border: "0", background: "none", fontSize: "14px", fontWeight: "600", color: "#3E3EA8"}}>{v.allSectionsLabel}</button></div>
{' '}
<div style={{borderTop: "1px solid #E7E6E1"}}>{(v.sections || []).map((s, i2) => (<React.Fragment key={i2}>
<div style={{borderBottom: "1px solid #E7E6E1"}}><button onClick={s?.toggle} aria-expanded={s?.exp} style={{width: "100%", minHeight: "52px", padding: "10px 0", border: "0", background: "none", display: "flex", alignItems: "center", gap: "16px", textAlign: "left", fontSize: "15px", color: "#16181D"}}><span className="sec-num" style={{width: "56px", flex: "none", fontFamily: "'JetBrains Mono', monospace", fontSize: "12px", color: "#6B7080"}}>{s?.num}</span>
{' '}
<span style={{flex: "1", fontWeight: "500"}}>{s?.title}</span>
{' '}
<svg className="chev" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6B7080" strokeWidth="2" strokeLinecap="round" aria-hidden="true" style={{transform: `rotate(${s?.rot ?? ""})`}}><path d="M6 9l6 6 6-6" /></svg></button>
{' '}
{(s?.open) ? (<>
<p className="sec-body" style={{margin: "0", padding: "0 32px 18px 72px", lineHeight: "1.6", color: "#3D404A"}}>{s?.body}</p>
</>) : null}</div>
</React.Fragment>))}</div></section>
{' '}
<section><h2 className="h2" style={{margin: "0 0 10px", fontFamily: "'Instrument Serif', serif", fontWeight: "400", fontSize: "34px"}}>Questions people ask</h2>
{' '}
<div style={{display: "flex", flexDirection: "column", gap: "8px"}}>{(v.faqs || []).map((f, i3) => (<React.Fragment key={i3}>
<div style={{borderRadius: "14px", background: f?.bg}}><button onClick={f?.toggle} aria-expanded={f?.exp} style={{width: "100%", minHeight: "52px", padding: "12px 18px", border: "0", background: "none", display: "flex", alignItems: "center", gap: "12px", textAlign: "left", fontSize: "16px", fontWeight: "500", color: "#16181D"}}><span style={{flex: "1"}}>{f?.q}</span>
{' '}
<span style={{flex: "none", width: "26px", height: "26px", borderRadius: "50%", background: f?.btnBg, color: f?.btnFg, display: "grid", placeItems: "center", fontSize: "18px", lineHeight: "1"}}>{f?.sign}</span></button>
{' '}
{(f?.open) ? (<>
<p style={{margin: "0", padding: "0 18px 16px", lineHeight: "1.6", color: "#3D404A"}}>{f?.a}</p>
</>) : null}</div>
</React.Fragment>))}</div></section>
{' '}
<section><div style={{display: "flex", flexWrap: "wrap", alignItems: "baseline", justifyContent: "space-between", gap: "12px", marginBottom: "8px"}}><h2 className="h2" style={{margin: "0", fontFamily: "'Instrument Serif', serif", fontWeight: "400", fontSize: "34px"}}>Coverage</h2>
{' '}
<span style={{fontSize: "13px", color: "#6B7080"}}>Grouped by outlet · sample headlines</span></div>
{' '}
<div style={{display: "flex", flexDirection: "column"}}><a href="#story1" style={{display: "flex", gap: "16px", alignItems: "center", padding: "14px 0", borderTop: "1px solid #E7E6E1"}}><span className="ph ph-cottage" role="img" aria-label="Backyard cottage" style={{width: "88px", height: "64px", flex: "none", borderRadius: "10px"}} />
<span style={{flex: "1", minWidth: "0"}}><span style={{display: "block", fontSize: "17px", fontWeight: "500", lineHeight: "1.35"}}>Backyard cottages get the green light after two-month debate</span>
<span style={{display: "block", marginTop: "4px", fontSize: "13px", color: "#6B7080"}}>[Local weekly] · Nov 19 · Local</span></span></a>
{' '}
<a href="#story2" style={{display: "flex", gap: "16px", alignItems: "center", padding: "14px 0", borderTop: "1px solid #E7E6E1"}}><span className="ph ph-street" role="img" aria-label="Residential street" style={{width: "88px", height: "64px", flex: "none", borderRadius: "10px"}} />
<span style={{flex: "1", minWidth: "0"}}><span style={{display: "block", fontSize: "17px", fontWeight: "500", lineHeight: "1.35"}}>What the new accessory unit rules mean for your lot</span>
<span style={{display: "block", marginTop: "4px", fontSize: "13px", color: "#6B7080"}}>[Metro daily] · Nov 20 · Local</span></span></a>
{' '}
<a href="#story3" style={{display: "flex", gap: "16px", alignItems: "center", padding: "14px 0", borderTop: "1px solid #E7E6E1"}}><span className="ph ph-meeting" role="img" aria-label="Public meeting" style={{width: "88px", height: "64px", flex: "none", borderRadius: "10px"}} />
<span style={{flex: "1", minWidth: "0"}}><span style={{display: "block", fontSize: "17px", fontWeight: "500", lineHeight: "1.35"}}>Commission splits 4–1 on owner-occupancy requirement</span>
<span style={{display: "block", marginTop: "4px", fontSize: "13px", color: "#6B7080"}}>[Public radio] · Nov 18 · Local</span></span></a>
{' '}
<a href="#story4" style={{display: "flex", gap: "16px", alignItems: "center", padding: "14px 0", borderTop: "1px solid #E7E6E1", borderBottom: "1px solid #E7E6E1"}}><span style={{width: "88px", height: "64px", flex: "none", borderRadius: "10px", background: "#E3F4F2", color: "#0A6B60", display: "grid", placeItems: "center"}}><span className="ic i-state" style={{width: "28px", height: "28px"}} /></span>
<span style={{flex: "1", minWidth: "0"}}><span style={{display: "block", fontSize: "17px", fontWeight: "500", lineHeight: "1.35"}}>More Georgia cities loosen rules on second units</span>
<span style={{display: "block", marginTop: "4px", fontSize: "13px", color: "#6B7080"}}>[State outlet] · Nov 24 · State</span></span></a></div></section></article>
{' '}
<aside className="rail-r" style={{flex: "1 1 300px", maxWidth: "360px", display: "flex", flexDirection: "column", gap: "16px"}}><section id="follow" style={{background: "#C93A6E", color: "#FFFFFF", borderRadius: "16px", padding: "22px"}}><span className="ic i-city" style={{width: "30px", height: "30px"}} />
{' '}
<h2 style={{margin: "10px 0 6px", fontFamily: "'Instrument Serif', serif", fontWeight: "400", fontSize: "28px"}}>{v.sideTitle}</h2>
{' '}
<p style={{margin: "0 0 16px", fontSize: "14px", lineHeight: "1.5"}}>{v.sideText}</p>
{' '}
<button onClick={v.toggleLawFollow} aria-pressed={v.lawFollowed} style={{width: "100%", height: "44px", border: "1px solid #FFFFFF", borderRadius: "999px", background: v.sbBg, color: v.sbFg, fontSize: "14px", fontWeight: "600"}}>{v.sbLabel}</button></section>
{' '}
<section style={{background: "#FFFFFF", border: "1px solid #E7E6E1", borderRadius: "16px", padding: "20px"}}><h2 style={{margin: "0 0 12px", fontSize: "12px", fontWeight: "600", letterSpacing: "0.08em", textTransform: "uppercase", color: "#6B7080"}}>Official record</h2>
{' '}
<div style={{display: "flex", flexDirection: "column", gap: "8px"}}><a href="#text" style={{display: "flex", alignItems: "center", gap: "10px", height: "44px", padding: "0 14px", border: "1px solid #E7E6E1", borderRadius: "10px", fontSize: "14px", fontWeight: "500"}}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#16181D" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true"><path d="M6 3h8l4 4v14H6z" />
<path d="M14 3v4h4M9 12h6M9 16h6" /></svg>
Adopted text (PDF)</a>
{' '}
<a href="#record" style={{display: "flex", alignItems: "center", gap: "10px", height: "44px", padding: "0 14px", border: "1px solid #E7E6E1", borderRadius: "10px", fontSize: "14px", fontWeight: "500"}}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#16181D" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9" />
<path d="M18 14v6H4V6h6" /></svg>
City record page</a></div>
{' '}
<button onClick={v.toggleMethod} aria-expanded={v.methodExp} style={{width: "100%", marginTop: "12px", padding: "8px 0 0", border: "0", borderTop: "1px solid #EFEEE9", background: "none", display: "flex", alignItems: "center", justifyContent: "space-between", minHeight: "40px", fontSize: "13px", fontWeight: "500", color: "#16181D"}}>How this summary was made
<svg className="chev" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6B7080" strokeWidth="2" strokeLinecap="round" aria-hidden="true" style={{transform: `rotate(${v.methodRot ?? ""})`}}><path d="M6 9l6 6 6-6" /></svg></button>
{' '}
{(v.methodOpen) ? (<>
<p style={{margin: "4px 0 0", fontSize: "13px", lineHeight: "1.55", color: "#3D404A"}}>Drafted from the adopted text, then checked line by line against it. The official record wins wherever the two differ. Source checked Nov 27.</p>
</>) : null}</section>
{' '}
<section style={{background: "#FFFFFF", border: "1px solid #E7E6E1", borderRadius: "16px", padding: "20px"}}><h2 style={{margin: "0 0 12px", fontSize: "12px", fontWeight: "600", letterSpacing: "0.08em", textTransform: "uppercase", color: "#6B7080"}}>Same topic nearby</h2>
{' '}
<a href="/law" style={{display: "flex", gap: "12px", alignItems: "center", padding: "10px 0", borderTop: "1px solid #EFEEE9"}}><span style={{width: "40px", height: "40px", flex: "none", borderRadius: "12px", background: "#F5B83D", color: "#16181D", display: "grid", placeItems: "center"}}><span className="ic i-county" style={{width: "22px", height: "22px"}} /></span>
{' '}
<span><span style={{display: "block", fontSize: "12px", fontWeight: "600", color: "#7A5306"}}>County · DeKalb</span>
<span style={{display: "block", marginTop: "2px", fontSize: "15px", lineHeight: "1.3"}}>Short-term rental registration</span></span></a>
{' '}
<a href="/law" style={{display: "flex", gap: "12px", alignItems: "center", padding: "10px 0", borderTop: "1px solid #EFEEE9"}}><span style={{width: "40px", height: "40px", flex: "none", borderRadius: "12px", background: "#C93A6E", color: "#FFFFFF", display: "grid", placeItems: "center"}}><span className="ic i-city" style={{width: "22px", height: "22px"}} /></span>
{' '}
<span><span style={{display: "block", fontSize: "12px", fontWeight: "600", color: "#A02A58"}}>City · Tucker</span>
<span style={{display: "block", marginTop: "2px", fontSize: "15px", lineHeight: "1.3"}}>Sidewalk dining permits move online</span></span></a>
{' '}
<a href="#compare" style={{display: "block", paddingTop: "12px", borderTop: "1px solid #EFEEE9", fontSize: "14px", fontWeight: "600", color: "#3E3EA8"}}>Compare second-unit rules across metro cities</a></section></aside></div></main>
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

export default LawPage;
