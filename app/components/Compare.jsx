'use client';
/* Generated from the mockup's Compare.dc.html by convert.mjs. Edit the mockup template, then regenerate. */
/* eslint-disable */
import React from 'react';
import { DCLogic } from '../lib/dc';

const CSS = "\nbody{margin:0;background:#FAFAF7}\na{color:#16181D;text-decoration:none}a:hover{color:#3E3EA8}\nbutton,input,select{font-family:inherit}button{cursor:pointer}\n.ic{display:inline-block;flex:none;width:18px;height:18px;background:currentColor;border-radius:50%;opacity:.35;-webkit-mask:center/contain no-repeat;mask:center/contain no-repeat}\n.ph{background:#E9E7E0 center/cover no-repeat}\n.i-nation{-webkit-mask-image:url(/assets/icons/nation.png);mask-image:url(/assets/icons/nation.png);opacity:1;border-radius:0}\n.i-state{-webkit-mask-image:url(/assets/icons/state.png);mask-image:url(/assets/icons/state.png);opacity:1;border-radius:0}\n.i-county{-webkit-mask-image:url(/assets/icons/county.png);mask-image:url(/assets/icons/county.png);opacity:1;border-radius:0}\n.i-city{-webkit-mask-image:url(/assets/icons/city.png);mask-image:url(/assets/icons/city.png);opacity:1;border-radius:0}\n.i-housing{-webkit-mask-image:url(/assets/icons/housing.png);mask-image:url(/assets/icons/housing.png);opacity:1;border-radius:0}\n.i-taxes{-webkit-mask-image:url(/assets/icons/taxes.png);mask-image:url(/assets/icons/taxes.png);opacity:1;border-radius:0}\n.i-transportation{-webkit-mask-image:url(/assets/icons/transportation.png);mask-image:url(/assets/icons/transportation.png);opacity:1;border-radius:0}\n.i-environment{-webkit-mask-image:url(/assets/icons/environment.png);mask-image:url(/assets/icons/environment.png);opacity:1;border-radius:0}\n.i-labor{-webkit-mask-image:url(/assets/icons/labor.png);mask-image:url(/assets/icons/labor.png);opacity:1;border-radius:0}\n.i-health{-webkit-mask-image:url(/assets/icons/health.png);mask-image:url(/assets/icons/health.png);opacity:1;border-radius:0}\n.i-infrastructure{-webkit-mask-image:url(/assets/icons/infrastructure.png);mask-image:url(/assets/icons/infrastructure.png);opacity:1;border-radius:0}\n.i-veterans{-webkit-mask-image:url(/assets/icons/veterans.png);mask-image:url(/assets/icons/veterans.png);opacity:1;border-radius:0}\n.i-business{-webkit-mask-image:url(/assets/icons/business.png);mask-image:url(/assets/icons/business.png);opacity:1;border-radius:0}\n.i-safety{-webkit-mask-image:url(/assets/icons/safety.png);mask-image:url(/assets/icons/safety.png);opacity:1;border-radius:0}\n.i-education{-webkit-mask-image:url(/assets/icons/education.png);mask-image:url(/assets/icons/education.png);opacity:1;border-radius:0}\n.i-renters{-webkit-mask-image:url(/assets/icons/renters.png);mask-image:url(/assets/icons/renters.png);opacity:1;border-radius:0}\n.i-builders{-webkit-mask-image:url(/assets/icons/builders.png);mask-image:url(/assets/icons/builders.png);opacity:1;border-radius:0}\n.ph-georgia{background-image:url(/assets/photos/georgia.jpg)}\n.ph-rural{background-image:url(/assets/photos/rural.jpg)}\n.ph-cottage{background-image:url(/assets/photos/cottage.jpg)}\n.ph-street{background-image:url(/assets/photos/street.jpg)}\n.ph-meeting{background-image:url(/assets/photos/meeting.jpg)}\n.i-law{-webkit-mask-image:url(/assets/icons/law.png);mask-image:url(/assets/icons/law.png);opacity:1;border-radius:0}\n.i-hide{-webkit-mask-image:url(/assets/icons/hide.png);mask-image:url(/assets/icons/hide.png);opacity:1;border-radius:0}\n.chev{transition:transform .2s ease}.tile{transition:transform .15s ease}.tile:hover{transform:translateY(-2px)}\n.frail{display:flex;flex-wrap:wrap;gap:8px}.mi:hover{background:#F3F1EA}\n/* Motion: small, purposeful, and off when the reader asks for reduced motion. */\n@keyframes rise{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}\n@keyframes pageIn{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}\n@keyframes dotIn{0%{opacity:0;transform:translateY(-7px) scale(.4)}70%{transform:translateY(1px) scale(1.15)}100%{opacity:1;transform:none}}\n@keyframes dotHop{0%,100%{transform:none}40%{transform:translateY(-5px)}}\n@keyframes popA{0%{transform:scale(1)}40%{transform:scale(1.35)}100%{transform:scale(1)}}\n@keyframes popB{0%{transform:scale(1)}40%{transform:scale(1.35)}100%{transform:scale(1)}}\n@keyframes toastIn{from{opacity:0;translate:0 18px}to{opacity:1;translate:0 0}}\n@keyframes accIn{from{opacity:0;transform:translateY(-5px)}to{opacity:1;transform:none}}\n@keyframes menuIn{from{opacity:0;transform:translateY(-4px) scale(.97)}to{opacity:1;transform:none}}\n@keyframes sheetUp{from{transform:translateY(100%)}to{transform:none}}\n@keyframes fadeIn{from{opacity:0}to{opacity:1}}\n@keyframes grow{from{transform:scaleX(0)}to{transform:none}}\n@keyframes mark{to{background-size:100% 100%}}\n@keyframes develop{from{filter:saturate(.15) brightness(1.08);transform:scale(1.035)}to{filter:none;transform:none}}\n@keyframes drawA{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}\n@keyframes drawB{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}\n@keyframes chipA{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:none}}\n@keyframes chipB{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:none}}\n@keyframes ring{0%{box-shadow:0 0 0 0 rgba(22,24,29,.35)}100%{box-shadow:0 0 0 9px rgba(22,24,29,0)}}\nmain{animation:pageIn .45s cubic-bezier(.2,.7,.2,1) backwards}\n.dots>span{animation:dotIn .5s cubic-bezier(.3,1.4,.5,1) both}.dots>span:nth-child(2){animation-delay:.07s}.dots>span:nth-child(3){animation-delay:.14s}.dots>span:nth-child(4){animation-delay:.21s}\na:hover>.dots>span,a:focus-visible>.dots>span{animation:dotHop .5s ease both}a:hover>.dots>span:nth-child(2){animation-delay:.06s}a:hover>.dots>span:nth-child(3){animation-delay:.12s}a:hover>.dots>span:nth-child(4){animation-delay:.18s}\n.fc{display:inline-block;animation:popA .45s cubic-bezier(.3,1.6,.5,1)}.fc1,.fc3,.fc5,.fc7,.fc9,.fc11,.fc13,.fc15,.fc17,.fc19,.fc21,.fc23,.fc25,.fc27,.fc29,.fc31,.fc33,.fc35,.fc37,.fc39,.fc41,.fc43,.fc45,.fc47,.fc49,.fc51,.fc53,.fc55,.fc57,.fc59,.fc61,.fc63,.fc65,.fc67,.fc69,.fc71,.fc73,.fc75,.fc77,.fc79{animation-name:popB}\nbutton{transition:background-color .18s ease,color .18s ease,border-color .18s ease,box-shadow .18s ease,transform .12s ease,opacity .18s ease}button:active{transform:scale(.97)}\n.lcard,.card,.tcard,.tile{animation:rise .5s cubic-bezier(.2,.7,.2,1) backwards;animation-delay:calc(min(var(--i,0),8) * 45ms)}\n.lcard,.card{transition:transform .2s ease,box-shadow .2s ease,border-color .2s ease}.lcard:hover,.card:hover{transform:translateY(-2px);box-shadow:0 12px 28px -16px rgba(22,24,29,.35);border-color:#D8D6CE!important}\n.lc-ph,.card .ph{transition:transform .6s cubic-bezier(.2,.7,.2,1)}.lcard:hover .lc-ph,.card:hover .ph{transform:scale(1.04)}\n.feat-ph{transition:transform 1.2s cubic-bezier(.2,.7,.2,1)}.feat:hover .feat-ph{transform:scale(1.04)}\n.hero-ph{animation:develop 1.2s cubic-bezier(.2,.7,.2,1) both}\n.toast{animation:toastIn .35s cubic-bezier(.2,.9,.3,1.25) both}\n[aria-expanded=\"true\"]+*{animation:accIn .28s cubic-bezier(.2,.7,.2,1) both}\n.chev{transition:transform .28s cubic-bezier(.3,1.5,.5,1)}\n[role=\"menu\"]{transform-origin:top right;animation:menuIn .18s ease-out both}\n.sheet{animation:sheetUp .34s cubic-bezier(.2,.9,.3,1) both}.scrim{animation:fadeIn .25s ease both}.fsheet{animation:menuIn .22s ease-out both}\n.bar{transition:width .55s cubic-bezier(.2,.8,.2,1)}.tc-bar>span,.grow{transform-origin:left center;animation:grow .7s cubic-bezier(.2,.8,.2,1) both;animation-delay:calc(min(var(--i,0),8) * 45ms + .15s)}\n.mp{transition:fill .45s ease,opacity .12s ease}\n.sel-line{stroke-dasharray:1;stroke-dashoffset:0}.drawA{animation:drawA .7s cubic-bezier(.3,.7,.2,1) both}.drawB{animation:drawB .7s cubic-bezier(.3,.7,.2,1) both}\n.swapA .cal-chip{animation:chipA .35s ease both}.swapB .cal-chip{animation:chipB .35s ease both}.cal-cell{transition:background-color .15s ease,box-shadow .2s ease}.today{animation:ring 1.4s .6s ease-out 2}\nmark.hl{background:linear-gradient(#FCE7A8,#FCE7A8) no-repeat 0 0/0% 100%;animation:mark .6s .3s cubic-bezier(.2,.8,.2,1) forwards}\n.knob{transition:transform .22s cubic-bezier(.3,1.5,.5,1)}.track{transition:background-color .2s ease}\n.lp{position:relative;overflow:hidden}.lp::after{content:\"\";position:absolute;left:0;right:0;bottom:0;height:3px;background:#F5B83D;transform:scaleX(0);transform-origin:left}.lp:active::after{transform:scaleX(1);transition:transform .45s linear}\n.obar{transition:background-color .35s ease}\n@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:.01ms!important;animation-delay:0s!important;animation-iteration-count:1!important;transition-duration:.01ms!important}}\n@media (max-width:640px){\n.hdr-in{padding:10px 16px!important;gap:8px!important}.hdr-logo{margin-right:auto}.hdr-word{font-size:27px!important}.hdr-search{display:none!important}.hdr-sample{order:1;font-size:11px!important;padding:3px 8px!important}.hdr-sbtn{order:2;display:grid!important}.hdr-sign{order:3;padding:12px 14px!important;font-size:13px!important;gap:6px!important}.fol-t{display:none}\n.fsheet{animation-name:sheetUp!important}.hdr-nav{order:9;flex-basis:100%;display:grid!important;grid-template-columns:repeat(5,minmax(0,1fr));gap:2px!important;font-size:13px!important}.hdr-nav a{padding:12px 0!important;text-align:center}.nav-x{display:none}.nav-more{display:block!important}\n.pg{padding-left:16px!important;padding-right:16px!important}.pt{padding-top:20px!important}.cols{gap:24px!important;margin-top:24px!important}.rail-l,.rail-r{max-width:none!important;flex-basis:100%!important}.h2{font-size:30px!important}\n.seg{width:100%;box-sizing:border-box}.seg button{flex:1;padding:0 6px!important}.hero-ph{min-height:210px!important;flex-basis:100%!important}\n.frail{flex-wrap:nowrap;overflow-x:auto;margin:0 -16px;padding:0 16px 4px;scrollbar-width:none}.frail::-webkit-scrollbar{display:none}.frail>*{flex:none}.toast{left:16px!important;right:16px!important;transform:none!important;bottom:16px!important}\n.lcard{padding:14px!important;gap:12px!important;border-radius:16px!important}.lc-t{font-size:21px!important}.lc-s{font-size:13.5px!important;display:-webkit-box!important;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}.lc-ph{width:72px!important;height:72px!important;align-self:flex-start!important;border-radius:12px!important}.lc-id,.lc-cov{display:none}.foot{padding-top:28px!important;padding-bottom:32px!important;gap:24px!important}\n.h1{font-size:40px!important}.lead2{font-size:15px!important}.cmp-box{border-radius:16px!important;margin-left:-16px;margin-right:-16px;border-left:0!important;border-right:0!important;border-radius:0!important}.cgrid{grid-template-columns:108px repeat(var(--n),176px)!important}.cc{padding-left:14px!important;padding-right:14px!important}.cmp-name{font-size:22px!important}\n}\n.cgrid{grid-template-columns:200px repeat(var(--n),minmax(220px,1fr))}.cc{border-bottom:1px solid #EFEEE9;min-width:0}.cc.last{border-bottom:0}.cc.lab{position:sticky;left:0;z-index:1;background:#FFFFFF}\n.addm button:hover{background:#F3F1EA}\n";

class ComparePage extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { data: this.loadStore(), topic: 'str', places: { str: ['dekalb', 'austin', 'savannah', 'tucker'], adu: ['decatur', 'atlanta', 'austin', 'dekalb'] }, diff: false, add: false, toast: null };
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
    const PL = {
      dekalb: ['DeKalb County, GA', 'County'], decatur: ['Decatur, GA', 'City'], tucker: ['Tucker, GA', 'City'], atlanta: ['Atlanta, GA', 'City'],
      savannah: ['Savannah, GA', 'City'], austin: ['Austin, TX', 'City'], ga: ['Georgia', 'State']
    };
    const LV = { State: ['#0E9384', '#E3F4F2', '#0A6B60'], County: ['#E0A21B', '#FCF1D6', '#7A5306'], City: ['#D6457A', '#FBE8EF', '#A02A58'] };
    const TOPICS = {
      str: { name: 'Short-term rentals', fields: [['status', 'Status', ''], ['adopted', 'Adopted', ''], ['who', 'Who registers', ''], ['fee', 'Yearly fee', 'Per rental unit'], ['cap', 'Limit on rentals', ''], ['owner', 'Host must live there', ''], ['contact', 'Local contact', 'Reachable during stays'], ['fine', 'Fine without one', '']],
        data: {
          dekalb: { title: 'Short-term rental registration', id: 'Ord. 2026-109', status: 'From Jan 1, 2027', adopted: 'Nov 11, 2026', who: 'Every host, yearly', fee: '$150', cap: 'None', owner: 'No', contact: 'Yes, 24/7 phone', fine: '$500 a day' },
          austin: { title: 'Short-term rental density limits', id: 'Ord. 20261022-077', status: 'From Feb 1, 2027', adopted: 'Oct 22, 2026', who: 'Every host, yearly', fee: '$300', cap: 'Three whole-home rentals per block face', owner: 'No', contact: 'Yes, 24/7 phone', fine: '$1,000 a day' },
          savannah: { title: 'Short-term vacation rental certificates', id: 'Ord. 2026-0412', status: 'In effect', adopted: 'Jun 9, 2026', who: 'Every host, yearly', fee: '$250', cap: '20% of homes per ward', owner: 'Only in some wards', contact: 'Yes, within 25 miles', fine: '$500 a day' },
          atlanta: { title: 'Short-term rental licensing', id: 'Ord. 26-O-1188', status: 'In effect', adopted: 'Mar 2, 2026', who: 'Every host, yearly', fee: '$150', cap: 'Your home plus one more', owner: 'For the second rental, no', contact: 'Yes, 24/7 phone', fine: '$500 a day' }
        } },
      adu: { name: 'Backyard homes', fields: [['status', 'Status', ''], ['adopted', 'Adopted', ''], ['right', 'Allowed without a variance', ''], ['size', 'Largest size', ''], ['owner', 'Owner must live on site', ''], ['parking', 'Parking required', ''], ['str', 'Can be a short-term rental', '']],
        data: {
          decatur: { title: 'Accessory dwelling units allowed by right', id: 'Ord. O-26-31', status: 'From Jan 1, 2027', adopted: 'Nov 18, 2026', right: 'Yes', size: '850 sq ft or half the main home', owner: 'No', parking: 'None', str: 'No' },
          atlanta: { title: 'Backyard home rules eased', id: 'Ord. 26-O-1021', status: 'In effect', adopted: 'Feb 17, 2026', right: 'Yes, most residential zones', size: '750 sq ft', owner: 'No', parking: 'None near transit', str: 'No' },
          austin: { title: 'More homes per lot', id: 'Ord. 20260514-012', status: 'In effect', adopted: 'May 14, 2026', right: 'Yes, up to three homes per lot', size: '1,100 sq ft', owner: 'No', parking: 'None', str: 'Yes, with a license' }
        } }
    };
    const s = this.state;
    const d = s.data;
    const T = TOPICS[s.topic];
    const keys = s.places[s.topic];
    const cols = keys.map((k) => {
      const [name, level] = PL[k];
      const law = T.data[k];
      const pk = k;
      const fol = d.follows.find((f) => f.kind === 'place' && f.pk === pk);
      const lab = name.split(',')[0];
      return { k, name, level, hue: LV[level][0], tint: LV[level][1], deep: LV[level][2], has: !!law, none: !law, title: law ? law.title : '', id: law ? law.id : '', law,
        fLabel: fol ? 'Following ' + lab : 'Follow ' + lab, fBorder: fol ? '#16181D' : '#F5B83D', fBg: fol ? '#FFFFFF' : '#F5B83D',
        follow: () => fol ? this.change('Unfollowed ' + lab, (x) => { x.follows = x.follows.filter((f) => f.id !== fol.id); })
          : this.change('Following ' + lab, (x) => { x.follows.push({ id: 'p-' + pk, kind: 'place', pk, name: lab, level, scope: 'only', alerts: 'passed', topics: [] }); }) };
    });
    const withLaw = cols.filter((c) => c.has);
    let hidden = 0;
    const rows = T.fields.map(([f, label, hint]) => {
      const vals = withLaw.map((c) => c.law[f]);
      const same = vals.length > 1 && vals.every((v) => v === vals[0]);
      if (s.diff && same) { hidden++; return null; }
      const cells = cols.map((c) => {
        const v = c.law ? c.law[f] : (f === 'status' ? 'No law yet' : '—');
        const isStatus = f === 'status' && c.law;
        const soon = isStatus && v.startsWith('From');
        return { text: v, pill: !!isStatus, plain: !isStatus, pillBg: soon ? '#FFFFFF' : '#DCF5D0', pillFg: soon ? '#16181D' : '#2E6B12', pillBorder: soon ? '#16181D' : '#DCF5D0', fg: c.law ? '#16181D' : '#9A9CA5', bg: c.law && !same && withLaw.length > 1 && s.diff ? '#FFFDF5' : 'transparent' };
      });
      return { label, hint, cells };
    }).filter(Boolean);
    const avail = ['dekalb', 'decatur', 'tucker', 'atlanta', 'savannah', 'austin'].filter((k) => !keys.includes(k));
    const setPlaces = (arr) => this.setState({ places: { ...this.state.places, [s.topic]: arr }, add: false });
    return {
      followCount: d.follows.length,
      topics: Object.keys(TOPICS).map((k) => { const v = s.topic === k; return { name: TOPICS[k].name, pressed: v ? 'true' : 'false', border: v ? '#E7E6E1' : 'transparent', bg: v ? '#FFFFFF' : 'transparent', fg: v ? '#16181D' : '#6B7080', pick: () => this.setState({ topic: k, add: false }) }; }),
      topicName: T.name,
      diffOn: s.diff ? 'true' : 'false', diffTrack: s.diff ? '#16181D' : '#C9C7BF', diffKnob: s.diff ? '16px' : '0px', tgDiff: () => this.setState({ diff: !this.state.diff }),
      placeCount: keys.length,
      chips: cols.map((c) => ({ name: c.name.split(',')[0], hue: c.hue, tint: c.tint, deep: c.deep, remove: () => setPlaces(keys.filter((k) => k !== c.k)) })),
      canAdd: keys.length < 4 && avail.length > 0,
      addOpen: s.add && keys.length < 4, addExp: s.add ? 'true' : 'false', tgAdd: () => this.setState({ add: !this.state.add }),
      addable: avail.map((k) => ({ name: PL[k][0], hue: LV[PL[k][1]][0], hint: T.data[k] ? 'Has a law' : 'Nothing yet', add: () => setPlaces([...keys, k]) })),
      n: keys.length,
      caption: T.name + ' compared across ' + cols.map((c) => c.name).join(', '),
      cols,
      rows,
      hiddenNote: s.diff && hidden > 0,
      hiddenText: hidden + (hidden === 1 ? ' row is' : ' rows are') + ' hidden because every place says the same thing.',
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
<a className="nav-x" href="/compare" style={{padding: "8px 14px", borderRadius: "999px", background: "#16181D", color: "#FFFFFF"}}>Compare</a>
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
<main className="pg pt" style={{maxWidth: "1280px", margin: "0 auto", padding: "36px 32px 72px", boxSizing: "border-box"}}><h1 className="h1" style={{margin: "0 0 8px", fontFamily: "'Instrument Serif', serif", fontWeight: "400", fontSize: "54px", lineHeight: "1.04"}}>Compare</h1>
{' '}
<p className="lead2" style={{margin: "0", maxWidth: "620px", fontSize: "16px", lineHeight: "1.5", color: "#3D404A"}}>One topic, side by side. See how places handle the same question and where the rules differ.</p>
{' '}
<div style={{marginTop: "24px", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "12px 20px"}}><div className="seg" role="group" aria-label="Topic" style={{display: "flex", gap: "2px", padding: "4px", background: "#EFEEE9", borderRadius: "999px"}}>{(v.topics || []).map((t, i1) => (<React.Fragment key={i1}>
<button onClick={t?.pick} aria-pressed={t?.pressed} style={{display: "inline-flex", alignItems: "center", gap: "6px", height: "38px", padding: "0 16px", borderRadius: "999px", border: `1px solid ${t?.border ?? ""}`, background: t?.bg, color: t?.fg, fontSize: "14px", fontWeight: "500", whiteSpace: "nowrap"}}><span className="ic i-housing" style={{width: "14px", height: "14px"}} />
{t?.name}</button>
</React.Fragment>))}</div>
{' '}
<button onClick={v.tgDiff} role="switch" aria-checked={v.diffOn} style={{display: "inline-flex", alignItems: "center", gap: "10px", height: "44px", padding: "0 4px", border: "0", background: "none", fontSize: "14px", fontWeight: "500", color: "#16181D"}}><span className="track" style={{width: "40px", height: "24px", boxSizing: "border-box", padding: "3px", borderRadius: "999px", background: v.diffTrack, display: "flex"}}><span className="knob" style={{transform: `translateX(${v.diffKnob ?? ""})`, width: "18px", height: "18px", borderRadius: "50%", background: "#FFFFFF", boxShadow: "0 1px 2px rgba(22, 24, 29, 0.25)"}} /></span>
Only show differences</button>
{' '}
<span style={{flex: "1"}} />
{' '}
<span style={{fontSize: "13px", color: "#6B7080"}}>{v.placeCount} of 4 places</span></div>
{' '}
<div style={{marginTop: "14px", display: "flex", flexWrap: "wrap", gap: "8px", position: "relative"}}>{(v.chips || []).map((c, i2) => (<React.Fragment key={i2}>
<span style={{display: "inline-flex", alignItems: "center", gap: "6px", height: "38px", padding: "0 4px 0 12px", borderRadius: "999px", background: c?.tint, color: c?.deep, fontSize: "13.5px", fontWeight: "600"}}><span style={{width: "7px", height: "7px", borderRadius: "50%", background: c?.hue}} />
{c?.name}
<button onClick={c?.remove} aria-label={`Remove ${c?.name ?? ""}`} style={{width: "30px", height: "30px", border: "0", borderRadius: "999px", background: "transparent", display: "grid", placeItems: "center", color: c?.deep}}><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg></button></span>
</React.Fragment>))}
{' '}
{(v.canAdd) ? (<>
<button onClick={v.tgAdd} aria-expanded={v.addExp} style={{display: "inline-flex", alignItems: "center", gap: "6px", height: "38px", padding: "0 14px", borderRadius: "999px", border: "1px dashed #9A9CA5", background: "#FFFFFF", fontSize: "13.5px", fontWeight: "600", color: "#16181D"}}><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>
Add place</button>
</>) : null}
{' '}
{(v.addOpen) ? (<>
<div className="addm" role="menu" style={{position: "absolute", top: "46px", left: "0", zIndex: "10", width: "260px", padding: "6px", borderRadius: "14px", background: "#FFFFFF", border: "1px solid #E7E6E1", boxShadow: "0 12px 32px rgba(22, 24, 29, 0.14)"}}>{(v.addable || []).map((a, i3) => (<React.Fragment key={i3}>
<button role="menuitem" onClick={a?.add} style={{width: "100%", display: "flex", alignItems: "center", gap: "10px", minHeight: "44px", padding: "0 10px", border: "0", borderRadius: "10px", background: "transparent", textAlign: "left", fontSize: "14px", color: "#16181D"}}><span style={{width: "8px", height: "8px", borderRadius: "50%", background: a?.hue}} />
<span style={{flex: "1"}}>{a?.name}</span>
<span style={{fontSize: "12px", color: "#6B7080"}}>{a?.hint}</span></button>
</React.Fragment>))}</div>
</>) : null}</div>
{' '}
<div className="cmp-box" style={{marginTop: "20px", overflowX: "auto", background: "#FFFFFF", border: "1px solid #E7E6E1", borderRadius: "22px"}}><div role="table" aria-label={v.caption} className="cgrid" style={{"--n": v.n, display: "grid", fontSize: "14px"}}><div role="row" style={{display: "contents"}}><div role="columnheader" className="cc lab" style={{padding: "20px", fontSize: "12px", fontWeight: "600", letterSpacing: "0.08em", textTransform: "uppercase", color: "#6B7080", display: "flex", alignItems: "flex-end"}}>{v.topicName}</div>
{' '}
{(v.cols || []).map((c, i4) => (<React.Fragment key={i4}>
<div role="columnheader" className="cc" style={{padding: "20px", display: "flex", flexDirection: "column", gap: "8px", alignItems: "flex-start"}}><span style={{display: "inline-flex", alignItems: "center", gap: "5px", padding: "2px 9px", borderRadius: "999px", background: c?.tint, color: c?.deep, fontSize: "12px", fontWeight: "600"}}><span style={{width: "6px", height: "6px", borderRadius: "50%", background: c?.hue}} />
{c?.level}</span>
{' '}
<span className="cmp-name" style={{fontFamily: "'Instrument Serif', serif", fontSize: "28px", lineHeight: "1.05"}}>{c?.name}</span>
{' '}
{(c?.has) ? (<>
<a href="/law" style={{fontSize: "13.5px", lineHeight: "1.35", fontWeight: "500", color: "#3E3EA8"}}>{c?.title}</a>
</>) : null}
{' '}
{(c?.none) ? (<>
<span style={{fontSize: "13.5px", color: "#6B7080"}}>Nothing passed on this yet</span>
</>) : null}</div>
</React.Fragment>))}</div>
{' '}
{(v.rows || []).map((r, i5) => (<React.Fragment key={i5}>
<div role="row" style={{display: "contents"}}><div role="rowheader" className="cc lab" style={{padding: "14px 20px", fontSize: "13.5px", fontWeight: "600", color: "#16181D"}}>{r?.label}
<span style={{display: "block", marginTop: "2px", fontSize: "12px", fontWeight: "400", color: "#6B7080"}}>{r?.hint}</span></div>
{' '}
{(r?.cells || []).map((v, i6) => (<React.Fragment key={i6}>
<div role="cell" className="cc" style={{padding: "14px 20px", color: v?.fg, background: v?.bg, lineHeight: "1.45"}}>{(v?.pill) ? (<>
<span style={{display: "inline-block", padding: "3px 10px", borderRadius: "999px", background: v?.pillBg, color: v?.pillFg, border: `1px solid ${v?.pillBorder ?? ""}`, fontSize: "13px", fontWeight: "500"}}>{v?.text}</span>
</>) : null}
{(v?.plain) ? (<>
{v?.text}
</>) : null}</div>
</React.Fragment>))}</div>
</React.Fragment>))}
{' '}
<div role="row" style={{display: "contents"}}><div role="rowheader" className="cc lab last" style={{padding: "14px 20px", fontSize: "13.5px", fontWeight: "600"}}>Official text</div>
{' '}
{(v.cols || []).map((c, i7) => (<React.Fragment key={i7}>
<div role="cell" className="cc last" style={{padding: "14px 20px"}}>{(c?.has) ? (<>
<a href="/law" style={{display: "inline-flex", alignItems: "center", gap: "6px", fontFamily: "'JetBrains Mono', monospace", fontSize: "12.5px", color: "#3E3EA8"}}>{c?.id}
<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8" /></svg></a>
</>) : null}
{' '}
{(c?.none) ? (<>
<button onClick={c?.follow} style={{display: "inline-flex", alignItems: "center", gap: "6px", height: "36px", padding: "0 12px", borderRadius: "999px", border: `1px solid ${c?.fBorder ?? ""}`, background: c?.fBg, fontSize: "12.5px", fontWeight: "600", color: "#16181D"}}>{c?.fLabel}</button>
</>) : null}</div>
</React.Fragment>))}</div></div></div>
{' '}
{(v.hiddenNote) ? (<>
<p style={{margin: "10px 0 0", fontSize: "13px", color: "#6B7080"}}>{v.hiddenText}</p>
</>) : null}
{' '}
<div style={{marginTop: "24px", display: "flex", flexWrap: "wrap", gap: "12px"}}><div style={{flex: "1 1 320px", display: "flex", gap: "12px", padding: "16px 18px", borderRadius: "16px", background: "#EFEEE9", fontSize: "13.5px", lineHeight: "1.5", color: "#3D404A"}}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#16181D" strokeWidth="2" strokeLinecap="round" aria-hidden="true" style={{flex: "none", marginTop: "1px"}}><circle cx="12" cy="12" r="9" />
<path d="M12 11v6M12 7.5v.5" /></svg>
<span>Each cell is written from the law’s official text. Rules can have exceptions, so check the text before relying on a detail.</span></div>
{' '}
<div style={{flex: "1 1 320px", display: "flex", gap: "12px", padding: "16px 18px", borderRadius: "16px", background: "#EFEEE9", fontSize: "13.5px", lineHeight: "1.5", color: "#3D404A"}}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#16181D" strokeWidth="2" strokeLinecap="round" aria-hidden="true" style={{flex: "none", marginTop: "1px"}}><rect x="5" y="11" width="14" height="10" rx="2" />
<path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>
<span>This comparison lives in the page link, so you can share it. Nothing about it is saved to an account.</span></div></div></main>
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

export default ComparePage;
