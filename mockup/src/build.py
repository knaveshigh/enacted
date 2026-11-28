"""Assemble artboards from templates: shared head, header, CSS and store logic."""
import sys, os, re

import os
SRC = os.path.dirname(os.path.abspath(__file__)) + '/'
OUT = os.path.join(SRC, '..', 'project') + '/'
ICON_CSS = open(SRC + 'iconcss.txt').read().strip()

FONT_LINK = '<link href="https://fonts.googleapis.com/css2?family=Instrument+Serif&amp;family=Inter:wght@400;500;600&amp;family=JetBrains+Mono:wght@400;500&amp;display=swap" rel="stylesheet">'

BASE_CSS = '''body{margin:0;background:#FAFAF7}
a{color:#16181D;text-decoration:none}a:hover{color:#3E3EA8}
button,input,select{font-family:inherit}button{cursor:pointer}
.ic{display:inline-block;flex:none;width:18px;height:18px;background:currentColor;border-radius:50%;opacity:.35;-webkit-mask:center/contain no-repeat;mask:center/contain no-repeat}
.ph{background:#E9E7E0 center/cover no-repeat}
''' + ICON_CSS + '''
.chev{transition:transform .2s ease}.tile{transition:transform .15s ease}.tile:hover{transform:translateY(-2px)}
.frail{display:flex;flex-wrap:wrap;gap:8px}.mi:hover{background:#F3F1EA}
/* Motion: small, purposeful, and off when the reader asks for reduced motion. */
@keyframes rise{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
@keyframes pageIn{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
@keyframes dotIn{0%{opacity:0;transform:translateY(-7px) scale(.4)}70%{transform:translateY(1px) scale(1.15)}100%{opacity:1;transform:none}}
@keyframes dotHop{0%,100%{transform:none}40%{transform:translateY(-5px)}}
@keyframes popA{0%{transform:scale(1)}40%{transform:scale(1.35)}100%{transform:scale(1)}}
@keyframes popB{0%{transform:scale(1)}40%{transform:scale(1.35)}100%{transform:scale(1)}}
@keyframes toastIn{from{opacity:0;translate:0 18px}to{opacity:1;translate:0 0}}
@keyframes accIn{from{opacity:0;transform:translateY(-5px)}to{opacity:1;transform:none}}
@keyframes menuIn{from{opacity:0;transform:translateY(-4px) scale(.97)}to{opacity:1;transform:none}}
@keyframes sheetUp{from{transform:translateY(100%)}to{transform:none}}
@keyframes fadeIn{from{opacity:0}to{opacity:1}}
@keyframes grow{from{transform:scaleX(0)}to{transform:none}}
@keyframes mark{to{background-size:100% 100%}}
@keyframes develop{from{filter:saturate(.15) brightness(1.08);transform:scale(1.035)}to{filter:none;transform:none}}
@keyframes drawA{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}
@keyframes drawB{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}
@keyframes chipA{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:none}}
@keyframes chipB{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:none}}
@keyframes ring{0%{box-shadow:0 0 0 0 rgba(22,24,29,.35)}100%{box-shadow:0 0 0 9px rgba(22,24,29,0)}}
main{animation:pageIn .45s cubic-bezier(.2,.7,.2,1) backwards}
.dots>span{animation:dotIn .5s cubic-bezier(.3,1.4,.5,1) both}.dots>span:nth-child(2){animation-delay:.07s}.dots>span:nth-child(3){animation-delay:.14s}.dots>span:nth-child(4){animation-delay:.21s}
a:hover>.dots>span,a:focus-visible>.dots>span{animation:dotHop .5s ease both}a:hover>.dots>span:nth-child(2){animation-delay:.06s}a:hover>.dots>span:nth-child(3){animation-delay:.12s}a:hover>.dots>span:nth-child(4){animation-delay:.18s}
.fc{display:inline-block;animation:popA .45s cubic-bezier(.3,1.6,.5,1)}.fc1,.fc3,.fc5,.fc7,.fc9,.fc11,.fc13,.fc15,.fc17,.fc19,.fc21,.fc23,.fc25,.fc27,.fc29,.fc31,.fc33,.fc35,.fc37,.fc39,.fc41,.fc43,.fc45,.fc47,.fc49,.fc51,.fc53,.fc55,.fc57,.fc59,.fc61,.fc63,.fc65,.fc67,.fc69,.fc71,.fc73,.fc75,.fc77,.fc79{animation-name:popB}
button{transition:background-color .18s ease,color .18s ease,border-color .18s ease,box-shadow .18s ease,transform .12s ease,opacity .18s ease}button:active{transform:scale(.97)}
.lcard,.card,.tcard,.tile{animation:rise .5s cubic-bezier(.2,.7,.2,1) backwards;animation-delay:calc(min(var(--i,0),8) * 45ms)}
.lcard,.card{transition:transform .2s ease,box-shadow .2s ease,border-color .2s ease}.lcard:hover,.card:hover{transform:translateY(-2px);box-shadow:0 12px 28px -16px rgba(22,24,29,.35);border-color:#D8D6CE!important}
.lc-ph,.card .ph{transition:transform .6s cubic-bezier(.2,.7,.2,1)}.lcard:hover .lc-ph,.card:hover .ph{transform:scale(1.04)}
.feat-ph{transition:transform 1.2s cubic-bezier(.2,.7,.2,1)}.feat:hover .feat-ph{transform:scale(1.04)}
.hero-ph{animation:develop 1.2s cubic-bezier(.2,.7,.2,1) both}
.toast{animation:toastIn .35s cubic-bezier(.2,.9,.3,1.25) both}
[aria-expanded="true"]+*{animation:accIn .28s cubic-bezier(.2,.7,.2,1) both}
.chev{transition:transform .28s cubic-bezier(.3,1.5,.5,1)}
[role="menu"]{transform-origin:top right;animation:menuIn .18s ease-out both}
.sheet{animation:sheetUp .34s cubic-bezier(.2,.9,.3,1) both}.scrim{animation:fadeIn .25s ease both}.fsheet{animation:menuIn .22s ease-out both}
.bar{transition:width .55s cubic-bezier(.2,.8,.2,1)}.tc-bar>span,.grow{transform-origin:left center;animation:grow .7s cubic-bezier(.2,.8,.2,1) both;animation-delay:calc(min(var(--i,0),8) * 45ms + .15s)}
.mp{transition:fill .45s ease,opacity .12s ease}
.sel-line{stroke-dasharray:1;stroke-dashoffset:0}.drawA{animation:drawA .7s cubic-bezier(.3,.7,.2,1) both}.drawB{animation:drawB .7s cubic-bezier(.3,.7,.2,1) both}
.swapA .cal-chip{animation:chipA .35s ease both}.swapB .cal-chip{animation:chipB .35s ease both}.cal-cell{transition:background-color .15s ease,box-shadow .2s ease}.today{animation:ring 1.4s .6s ease-out 2}
mark.hl{background:linear-gradient(#FCE7A8,#FCE7A8) no-repeat 0 0/0% 100%;animation:mark .6s .3s cubic-bezier(.2,.8,.2,1) forwards}
.knob{transition:transform .22s cubic-bezier(.3,1.5,.5,1)}.track{transition:background-color .2s ease}
.lp{position:relative;overflow:hidden}.lp::after{content:"";position:absolute;left:0;right:0;bottom:0;height:3px;background:#F5B83D;transform:scaleX(0);transform-origin:left}.lp:active::after{transform:scaleX(1);transition:transform .45s linear}
.obar{transition:background-color .35s ease}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:.01ms!important;animation-delay:0s!important;animation-iteration-count:1!important;transition-duration:.01ms!important}}'''

RESP_COMMON = '''@media (max-width:640px){
.hdr-in{padding:10px 16px!important;gap:8px!important}.hdr-logo{margin-right:auto}.hdr-word{font-size:27px!important}.hdr-search{display:none!important}.hdr-sample{order:1;font-size:11px!important;padding:3px 8px!important}.hdr-sbtn{order:2;display:grid!important}.hdr-sign{order:3;padding:12px 14px!important;font-size:13px!important;gap:6px!important}.fol-t{display:none}
.fsheet{animation-name:sheetUp!important}.hdr-nav{order:9;flex-basis:100%;display:grid!important;grid-template-columns:repeat(5,minmax(0,1fr));gap:2px!important;font-size:13px!important}.hdr-nav a{padding:12px 0!important;text-align:center}.nav-x{display:none}.nav-more{display:block!important}
.pg{padding-left:16px!important;padding-right:16px!important}.pt{padding-top:20px!important}.cols{gap:24px!important;margin-top:24px!important}.rail-l,.rail-r{max-width:none!important;flex-basis:100%!important}.h2{font-size:30px!important}
.seg{width:100%;box-sizing:border-box}.seg button{flex:1;padding:0 6px!important}.hero-ph{min-height:210px!important;flex-basis:100%!important}
.frail{flex-wrap:nowrap;overflow-x:auto;margin:0 -16px;padding:0 16px 4px;scrollbar-width:none}.frail::-webkit-scrollbar{display:none}.frail>*{flex:none}.toast{left:16px!important;right:16px!important;transform:none!important;bottom:16px!important}
.lcard{padding:14px!important;gap:12px!important;border-radius:16px!important}.lc-t{font-size:21px!important}.lc-s{font-size:13.5px!important;display:-webkit-box!important;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}.lc-ph{width:72px!important;height:72px!important;align-self:flex-start!important;border-radius:12px!important}.lc-id,.lc-cov{display:none}.foot{padding-top:28px!important;padding-bottom:32px!important;gap:24px!important}
'''

DOTS = ('<span class="dots" aria-hidden="true" style="display: flex; gap: 3px"><span style="width: 7px; height: 7px; border-radius: 50%; background: #5B5BD6"></span>'
        '<span style="width: 7px; height: 7px; border-radius: 50%; background: #0E9384"></span><span style="width: 7px; height: 7px; border-radius: 50%; background: #E0A21B"></span>'
        '<span style="width: 7px; height: 7px; border-radius: 50%; background: #D6457A"></span></span>')

def header(active, sid):
    on = 'padding: 8px 14px; border-radius: 999px; background: #16181D; color: #FFFFFF'
    off = 'padding: 8px 14px; border-radius: 999px'
    st = lambda k: on if k == active else off
    fol_bg = '#16181D; color: #FFFFFF' if active == 'following' else '#F5B83D; color: #16181D'
    return f'''<header style="background: #FFFFFF; border-bottom: 1px solid #E7E6E1">
<div class="hdr-in" style="max-width: 1280px; margin: 0 auto; padding: 14px 32px; display: flex; flex-wrap: wrap; align-items: center; gap: 16px 20px; box-sizing: border-box">
<a class="hdr-logo" href="Main.dc.html" aria-label="Enacted home" style="display: flex; align-items: center; gap: 8px">
<span class="hdr-word" style="font-family: 'Instrument Serif', serif; font-size: 32px; line-height: 1">Enacted</span>
{DOTS}
</a>
<nav class="hdr-nav" aria-label="Main" style="display: flex; flex-wrap: wrap; gap: 4px; font-size: 14px; font-weight: 500">
<a href="Main.dc.html" style="{st('feed')}">Your feed</a>
<a href="Place.dc.html" style="{st('explore')}">Explore</a>
<a href="Topics.dc.html" style="{st('topics')}">Topics</a>
<a href="Calendar.dc.html" style="{st('calendar')}">Calendar</a>
<a class="nav-x" href="Map.dc.html" style="{st('map')}">Map</a>
<a class="nav-x" href="Compare.dc.html" style="{st('compare')}">Compare</a>
<a class="nav-more" href="#site-footer" style="display: none; {off}">More</a>
</nav>
<a class="hdr-search" href="Search.dc.html" style="flex: 1 1 150px; display: flex; align-items: center; gap: 10px; height: 44px; padding: 0 16px; border: 1px solid #E7E6E1; border-radius: 999px; background: #FAFAF7; box-sizing: border-box; color: #6B7080; font-size: 14px">
<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6B7080" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><path d="M20 20l-3.5-3.5"></path></svg>
<span style="flex: 1; min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">Search laws and places</span>
</a>
<a class="hdr-sbtn" href="Search.dc.html" aria-label="Search" style="display: none; width: 44px; height: 44px; border-radius: 999px; background: #F3F1EA; place-items: center"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#16181D" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><path d="M20 20l-3.5-3.5"></path></svg></a>
<span class="hdr-sample" style="font-size: 12px; color: #6B7080; padding: 4px 10px; border: 1px dashed #C9C7BF; border-radius: 999px; white-space: nowrap">Sample data</span>
<a class="hdr-sign" href="Following.dc.html" aria-label="Following, {{{{followCount}}}} follows" style="display: inline-flex; align-items: center; gap: 8px; padding: 10px 16px; border-radius: 999px; background: {fol_bg}; font-size: 14px; font-weight: 600; white-space: nowrap"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" aria-hidden="true"><path d="M6 4h12v17l-6-4-6 4z"></path></svg><span class="fol-t">Following</span><span class="fc fc{{{{followCount}}}}" style="font-family: 'JetBrains Mono', monospace; font-size: 12px">{{{{followCount}}}}</span></a>
</div>
</header>'''

FOOTER = '''<footer id="site-footer" style="border-top: 1px solid #E7E6E1; background: #FFFFFF">
<div class="pg foot" style="max-width: 1280px; margin: 0 auto; padding: 40px 32px 48px; box-sizing: border-box; display: flex; flex-wrap: wrap; gap: 32px 48px">
<div style="flex: 2 1 280px; display: flex; flex-direction: column; gap: 10px">
<a href="Main.dc.html" aria-label="Enacted home" style="display: flex; align-items: center; gap: 8px"><span style="font-family: 'Instrument Serif', serif; font-size: 28px; line-height: 1">Enacted</span>''' + DOTS + '''</a>
<p style="margin: 0; max-width: 360px; font-size: 14px; line-height: 1.5; color: #3D404A">Laws that actually passed, from Congress to your city council.</p>
<p style="margin: 0; display: inline-flex; align-items: center; gap: 6px; font-size: 12.5px; color: #6B7080"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#6B7080" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"></rect><path d="M8 11V8a4 4 0 0 1 8 0v3"></path></svg>No accounts. What you follow stays on this device.</p>
</div>
<nav aria-label="Browse" style="flex: 1 1 140px; display: flex; flex-direction: column; gap: 10px; font-size: 14px">
<span style="font-size: 11px; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; color: #6B7080">Browse</span>
<a href="Place.dc.html">Explore places</a><a href="Topics.dc.html">Topics</a><a href="Calendar.dc.html">Calendar</a><a href="Map.dc.html">Map</a><a href="Compare.dc.html">Compare</a>
</nav>
<nav aria-label="About Enacted" style="flex: 1 1 140px; display: flex; flex-direction: column; gap: 10px; font-size: 14px">
<span style="font-size: 11px; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; color: #6B7080">About</span>
<a href="About.dc.html">About</a><a href="About.dc.html#method">Methodology</a><a href="About.dc.html#sources">Sources</a><a href="About.dc.html#privacy">Privacy</a><a href="About.dc.html#api">API and feeds</a>
</nav>
</div>
</footer>'''

STORE = r'''  seed() {
    return { follows: [
      { id: 'p-dekalb', kind: 'place', pk: 'dekalb', name: 'DeKalb County', level: 'County', scope: 'applies', alerts: 'passed', topics: [] },
      { id: 'p-decatur', kind: 'place', pk: 'decatur', name: 'Decatur', level: 'City', scope: 'only', alerts: 'effect', topics: [] },
      { id: 't-housing-ga', kind: 'topic', topic: 'Housing', area: 'ga', areaName: 'Georgia', alerts: 'feed' },
      { id: 't-labor-us', kind: 'topic', topic: 'Labor', area: 'us', areaName: 'anywhere', alerts: 'feed' },
      { id: 'l-ck-debt', kind: 'law', key: 'ck-debt', name: 'Medical debt relief program', level: 'County', alerts: 'changes' }
    ], muted: [], hidden: [] };
  }
  loadStore() {
    try { const s = JSON.parse(window.localStorage.getItem('enacted.v1') || 'null'); if (s && Array.isArray(s.follows)) return { follows: s.follows, muted: s.muted || [], hidden: s.hidden || [] }; } catch (e) {}
    return this.seed();
  }
  saveStore(d) { try { window.localStorage.setItem('enacted.v1', JSON.stringify(d)); } catch (e) {} }
  matches(f, l) {
    const ANC = { us: [], ga: ['us'], tx: ['us'], il: ['us'], mi: ['us'], dekalb: ['ga', 'us'], fulton: ['ga', 'us'], chatham: ['ga', 'us'], decatur: ['dekalb', 'ga', 'us'], tucker: ['dekalb', 'ga', 'us'], atlanta: ['fulton', 'ga', 'us'], savannah: ['chatham', 'ga', 'us'], cook: ['il', 'us'], travis: ['tx', 'us'], austin: ['travis', 'tx', 'us'] };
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
  componentDidMount() { this._onStorage = (e) => { if (e.key === 'enacted.v1') this.setState({ data: this.loadStore() }); }; try { window.addEventListener('storage', this._onStorage); } catch (e) {} }
  componentWillUnmount() { try { window.removeEventListener('storage', this._onStorage); } catch (e) {} clearTimeout(this._tt); clearTimeout(this._t); }'''

LAWCARD = '''<a href="Law.dc.html" class="lcard" style="--i: {{$index}}; display: flex; gap: 20px; padding: 18px 20px; background: #FFFFFF; border: 1px solid #E7E6E1; border-radius: 18px">
<span style="flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 8px">
<span style="display: flex; flex-wrap: wrap; align-items: center; gap: 6px 10px; font-size: 13px; color: #6B7080">
<span style="display: inline-flex; align-items: center; gap: 5px; padding: 2px 9px; border-radius: 999px; background: {{law.tint}}; color: {{law.deep}}; font-weight: 600"><span style="width: 6px; height: 6px; border-radius: 50%; background: {{law.hue}}"></span>{{law.level}}</span>
<span>{{law.place}}</span>
<span class="lc-id" style="margin-left: auto; font-family: 'JetBrains Mono', monospace; font-size: 12px">{{law.id}}</span>
</span>
<span class="lc-t" style="font-family: 'Instrument Serif', serif; font-size: 25px; line-height: 1.12; color: #16181D">{{law.pre}}<mark class="hl" style="color: inherit; border-radius: 3px">{{law.hit}}</mark>{{law.post}}</span>
<span class="lc-s" style="font-size: 14.5px; line-height: 1.5; color: #3D404A">{{law.summary}}</span>
<span style="display: flex; flex-wrap: wrap; align-items: center; gap: 6px 14px; font-size: 13px; color: #6B7080">
<span style="padding: 3px 10px; border-radius: 999px; background: {{law.statusBg}}; color: {{law.statusFg}}; border: 1px solid {{law.statusBorder}}; font-weight: 500">{{law.status}}</span>
<span style="display: inline-flex; align-items: center; gap: 5px"><span class="ic i-{{law.icon}}" style="width: 14px; height: 14px"></span>{{law.topic}}</span>
<span>{{law.passedLabel}}</span>
<span class="lc-cov">{{law.covLabel}}</span>
</span>
</span>
<sc-if value="{{law.hasPhoto}}" hint-placeholder-val="{{ false }}"><span class="ph ph-{{law.photo}} lc-ph" role="img" aria-label="{{law.photoAlt}}" style="flex: none; width: 132px; height: 132px; border-radius: 14px; align-self: center"></span></sc-if>
</a>'''

HELP = r'''  decoLaw(l, q) {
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
  fmtDate(d) { const M = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']; return M[Number(d.slice(5, 7)) - 1] + ' ' + Number(d.slice(8, 10)); }'''

NOTE = '''<sc-if value="{{hasNote}}" hint-placeholder-val="{{ false }}">
<div class="toast" role="status" style="position: fixed; left: 50%; bottom: 24px; transform: translateX(-50%); z-index: 30; display: flex; align-items: center; gap: 10px; padding: 12px 20px; border-radius: 999px; background: #16181D; color: #FFFFFF; font-size: 14px; box-shadow: 0 8px 24px rgba(22, 24, 29, 0.25)"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#F5B83D" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5 9-10"></path></svg>{{noteText}}</div>
</sc-if>'''

TOAST = '''<sc-if value="{{hasToast}}" hint-placeholder-val="{{ false }}">
<div class="toast" role="status" style="position: fixed; left: 50%; bottom: 24px; transform: translateX(-50%); z-index: 30; display: flex; align-items: center; gap: 12px; padding: 6px 6px 6px 18px; border-radius: 999px; background: #16181D; color: #FFFFFF; font-size: 14px; box-shadow: 0 8px 24px rgba(22, 24, 29, 0.25)">
<span style="flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap">{{toastText}}</span>
<button onClick="{{undo}}" style="height: 40px; padding: 0 16px; border: 0; border-radius: 999px; background: #F5B83D; color: #16181D; font-size: 14px; font-weight: 600">Undo</button>
</div>
</sc-if>'''

PHONE_CSS = '''.frail{flex-wrap:nowrap;overflow-x:auto;padding:0 16px;scrollbar-width:none}.frail::-webkit-scrollbar{display:none}.frail>*{flex:none}
.lp{-webkit-touch-callout:none;-webkit-user-select:none;user-select:none;transition:transform .15s ease}.lp:active{transform:scale(.98)}'''

import json as _json
_MAP = _json.load(open(SRC + 'map.json'))
def _paths(items, prefix):
    out = []
    for it in items:
        k = prefix + str(it['id'])
        out.append(f'<path class="mp" d="{it["d"]}" fill="{{{{m.{k}.fill}}}}" stroke="#FFFFFF" stroke-width="0.8" onClick="{{{{m.{k}.pick}}}}"><title>{it["name"]}: {{{{m.{k}.n}}}} laws</title></path>')
    return '\n'.join(out)
STATEPATHS = _paths(_MAP['states'], 's')
COUNTYPATHS = _paths(_MAP['counties'], 'c')
STATELIST = _json.dumps([[ 's' + str(x['id']), x['name']] for x in _MAP['states']])
COUNTYLIST = _json.dumps([[ 'c' + str(x['id']), x['name']] for x in _MAP['counties']])
SELPATHS = _json.dumps({**{'s' + str(x['id']): x['d'] for x in _MAP['states']}, **{'c' + str(x['id']): x['d'] for x in _MAP['counties']}})

def build(name, active=None, sid='q', page_css='', phone=False):
    s = open(SRC + name + '.tpl.html').read()
    s = s.replace('%%FONT%%', FONT_LINK)
    css = BASE_CSS + '\n' + PHONE_CSS + page_css if phone else BASE_CSS + '\n' + RESP_COMMON + page_css + '\n}'
    s = s.replace('%%CSS%%', css)
    s = s.replace('%%HEADER%%', header(active, sid))
    s = s.replace('%%STORE%%', STORE)
    s = s.replace('%%TOAST%%', TOAST)
    s = s.replace('%%FOOTER%%', FOOTER)
    s = s.replace('%%LAWCARD%%', LAWCARD)
    s = s.replace('%%HELP%%', HELP)
    s = s.replace('%%NOTE%%', NOTE)
    for k, v in (('%%STATEPATHS%%', STATEPATHS), ('%%COUNTYPATHS%%', COUNTYPATHS), ('%%STATELIST%%', STATELIST), ('%%COUNTYLIST%%', COUNTYLIST), ('%%SELPATHS%%', SELPATHS)):
        s = s.replace(k, v)
    s = s.replace('%%LAWS%%', open(SRC + 'laws.js').read().strip())
    left = re.findall(r'%%[A-Z]+%%', s)
    if left: sys.exit(f'{name}: unreplaced {left}')
    open(OUT + name + '.dc.html', 'w').write(s)
    print(name, 'built', len(s))

if __name__ == '__main__':
    import importlib.util
    spec = importlib.util.spec_from_file_location('pages', SRC + 'pages.py')
    mod = importlib.util.module_from_spec(spec); spec.loader.exec_module(mod)
    for args in mod.PAGES:
        if len(sys.argv) > 1 and args[0] not in sys.argv[1:]:
            continue
        build(*args)
