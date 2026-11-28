// Turns the mockup's Design Component pages (.dc.html) into React client components for the Next.js app.
// Holes {{a.b}} become expressions, <sc-for>/<sc-if> become map()/conditionals, styles become objects,
// and the page's own logic class gains a render() that returns the converted markup.
import fs from 'fs';
import path from 'path';
import { parseDocument } from 'htmlparser2';

const SRC = new URL('../../mockup/project', import.meta.url).pathname;
const OUT = process.argv[2];
const ROUTES = { Main: '/', Following: '/following', Law: '/law', Place: '/place', Topics: '/topics', Topic: '/topic', Calendar: '/calendar', Map: '/map', Compare: '/compare', Search: '/search', About: '/about', Mobile: '/', MobileFollowing: '/following', MobileOnboard: '/setup', MobileHold: '/', MobileFilters: '/' };
const PAGES = (process.argv[3] || 'Main,Following,Law,Place,Topics,Topic,Calendar,Map,Compare,Search,About,MobileOnboard').split(',');
const BLOB = JSON.parse(fs.readFileSync(new URL('./blobs.json', import.meta.url)));

const VOID = new Set(['input', 'img', 'br', 'hr', 'meta', 'link']);
const camel = (s) => s.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
const ATTR = { class: 'className', for: 'htmlFor', tabindex: 'tabIndex', readonly: 'readOnly', maxlength: 'maxLength', autocomplete: 'autoComplete', 'xlink:href': 'xlinkHref' };

function hrefFix(v) {
  const m = v.match(/^([A-Za-z0-9]+)\.dc\.html(#.*)?$/);
  if (!m) return v;
  return (ROUTES[m[1]] ?? '/') + (m[2] ?? '');
}

class Scope {
  constructor() { this.loops = []; this.n = 0; }
  expr(p) {
    p = p.trim();
    if (/^(true|false|null)$/.test(p) || /^-?\d+(\.\d+)?$/.test(p) || /^'.*'$/.test(p)) return p;
    if (p === '$index') return this.loops.length ? this.loops[this.loops.length - 1].idx : '0';
    const [head, ...rest] = p.split('.');
    const loop = [...this.loops].reverse().find((l) => l.as === head);
    const base = loop ? head : 'v.' + head;
    return base + rest.map((r) => '?.' + r).join('');
  }
}

const HOLE = /\{\{\s*([^}]+?)\s*\}\}/g;
function interp(str, sc) {
  const whole = str.match(/^\s*\{\{\s*([^}]+?)\s*\}\}\s*$/);
  if (whole) return { expr: sc.expr(whole[1]) };
  if (!HOLE.test(str)) { HOLE.lastIndex = 0; return { lit: str }; }
  HOLE.lastIndex = 0;
  const tpl = str.replace(/`/g, '\\`').replace(/\$\{/g, '\\${').replace(HOLE, (_, p) => '${' + sc.expr(p) + ' ?? ""}');
  return { expr: '`' + tpl + '`' };
}

function splitDecl(css) {
  const out = []; let cur = ''; let depth = 0; let q = null;
  for (const ch of css) {
    if (q) { cur += ch; if (ch === q) q = null; continue; }
    if (ch === '"' || ch === "'") { q = ch; cur += ch; continue; }
    if (ch === '(') depth++; if (ch === ')') depth--;
    if (ch === ';' && depth === 0) { out.push(cur); cur = ''; continue; }
    cur += ch;
  }
  if (cur.trim()) out.push(cur);
  return out;
}

function styleObj(css, sc) {
  const parts = [];
  for (const d of splitDecl(css)) {
    const i = d.indexOf(':'); if (i < 0) continue;
    const prop = d.slice(0, i).trim(); let val = d.slice(i + 1).trim();
    if (!prop) continue;
    val = val.replace(/url\(\/_blob\/([a-f0-9]+)\)/g, (_, id) => `url(/assets/${BLOB[id] ?? id})`);
    const key = prop.startsWith('--') ? JSON.stringify(prop) : camel(prop.replace(/^-webkit-/, 'Webkit-').replace(/^-ms-/, 'ms-'));
    const r = interp(val, sc);
    parts.push(`${key}: ${r.expr ?? JSON.stringify(r.lit)}`);
  }
  return '{{' + parts.join(', ') + '}}';
}

function attrs(el, sc) {
  const out = [];
  for (const [name, raw] of Object.entries(el.attribs)) {
    if (name.startsWith('hint-')) continue;
    let key = ATTR[name] ?? name;
    if (!ATTR[name] && name.includes('-') && !name.startsWith('aria-') && !name.startsWith('data-')) key = camel(name);
    if (name === 'style') { out.push(`style=${styleObj(raw, sc)}`); continue; }
    let v = raw;
    if (name === 'href') v = hrefFix(v);
    const r = interp(v, sc);
    if (r.expr) out.push(`${key}={${r.expr}}`);
    else out.push(`${key}=${JSON.stringify(r.lit)}`);
  }
  return out.length ? ' ' + out.join(' ') : '';
}

function text(t, sc) {
  let out = ''; let last = 0;
  t.replace(HOLE, (m, p, off) => { out += esc(t.slice(last, off)) + '{' + sc.expr(p) + '}'; last = off + m.length; return m; });
  out += esc(t.slice(last));
  return out;
}
const esc = (s) => s.replace(/[{}<>]/g, (c) => `{${JSON.stringify(c)}}`).replace(/Sample data/g, "{(typeof window !== 'undefined' && window.__enacted && window.__enacted.live) ? 'Live data' : 'Sample data'}");

function kids(nodes, sc) {
  const out = [];
  nodes.forEach((n, i) => {
    if (n.type === 'comment') return;
    if (n.type === 'text') {
      if (!n.data.trim()) { if (i > 0 && i < nodes.length - 1 && /\n|\s/.test(n.data)) out.push("{' '}"); return; }
      const lead = /^\s/.test(n.data) && i > 0 ? "{' '}" : '';
      const trail = /\s$/.test(n.data) && i < nodes.length - 1 ? "{' '}" : '';
      out.push(lead + text(n.data.trim(), sc) + trail);
      return;
    }
    out.push(node(n, sc));
  });
  return out.join('\n');
}

function node(el, sc) {
  const tag = el.name;
  if (tag === 'helmet') return '';
  if (tag === 'sc-for') {
    const list = sc.expr(el.attribs.list.replace(/^\{\{|\}\}$/g, ''));
    const as = el.attribs.as || 'item';
    const idx = 'i' + (++sc.n);
    sc.loops.push({ as, idx });
    const body = kids(el.children, sc);
    sc.loops.pop();
    return `{(${list} || []).map((${as}, ${idx}) => (<React.Fragment key={${idx}}>\n${body}\n</React.Fragment>))}`;
  }
  if (tag === 'sc-if') {
    const cond = sc.expr(el.attribs.value.replace(/^\{\{|\}\}$/g, ''));
    return `{(${cond}) ? (<>\n${kids(el.children, sc)}\n</>) : null}`;
  }
  const a = attrs(el, sc);
  if (VOID.has(tag) || !el.children.length) return `<${tag}${a} />`;
  if (tag === 'style') return `<style>{${JSON.stringify(el.children.map((c) => c.data).join(''))}}</style>`;
  return `<${tag}${a}>${kids(el.children, sc)}</${tag}>`;
}

const APP_PATCHES = [
  // Follows live under a new storage key in the app, keyed by real place IDs.
  [/'enacted\.v1'/g, "'enacted.app.v1'"],
  [/const ANC = \{[^;]+\};/, (m) => `const ANC = (typeof window !== 'undefined' && window.__enacted && window.__enacted.anc) || ${m.slice('const ANC = '.length, -1)};`],
  [/const LAWS = \[[\s\S]*?\n\s*\];/, (m) => `const LAWS = (typeof window !== 'undefined' && window.__enacted && window.__enacted.live) ? window.__enacted.laws : ${m.slice('const LAWS = '.length, -1)};`]
];

for (const name of PAGES) {
  const raw = fs.readFileSync(path.join(SRC, name + '.dc.html'), 'utf8');
  const xdc = raw.slice(raw.indexOf('<x-dc>') + 6, raw.indexOf('</x-dc>'));
  const doc = parseDocument(xdc, { lowerCaseAttributeNames: false, lowerCaseTags: false, recognizeSelfClosing: true });
  const helmet = doc.children.find((c) => c.name === 'helmet');
  let css = '';
  if (helmet) for (const c of helmet.children) if (c.name === 'style') css += c.children.map((t) => t.data).join('');
  css = css.replace(/url\(\/_blob\/([a-f0-9]+)\)/g, (_, id) => `url(/assets/${BLOB[id] ?? id})`);
  const sc = new Scope();
  const body = kids(doc.children.filter((c) => c.name !== 'helmet'), sc);
  const sm = raw.match(/<script type="text\/x-dc"[^>]*data-props='([^']*)'[^>]*>([\s\S]*?)<\/script>/);
  let code = sm[2];
  for (const [re, rep] of APP_PATCHES) code = code.replace(re, rep);
  const last = code.lastIndexOf('}');
  code = code.slice(0, last) + `  render() {\n    const v = this.renderVals();\n    return (<>\n<style>{CSS}</style>\n${body}\n</>);\n  }\n` + code.slice(last);
  code = code.replace('class Component extends DCLogic', `class ${name}Page extends DCLogic`);
  const file = `'use client';\n/* Generated from the mockup's ${name}.dc.html by convert.mjs. Edit the mockup template, then regenerate. */\n/* eslint-disable */\nimport React from 'react';\nimport { DCLogic } from '../lib/dc';\n\nconst CSS = ${JSON.stringify(css)};\n\n${code.trim()}\n\nexport default ${name}Page;\n`;
  fs.writeFileSync(path.join(OUT, name + '.jsx'), file);
  console.log(name, file.length);
}
