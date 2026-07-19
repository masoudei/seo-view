import { defineEventHandler, setHeader } from "h3";

export default defineEventHandler(async (event) => {
  setHeader(event, "Content-Type", "text/html; charset=utf-8");
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>SeoPilot</title>
<style>
:root{--bg:#fff;--bg2:#f9fafb;--bg3:#f3f4f6;--text:#1f2937;--text2:#6b7280;--text3:#9ca3af;--border:#e5e7eb;--radius:8px;--radius-sm:6px;--font:system-ui,-apple-system,sans-serif;--mono:ui-monospace,SFMono-Regular,mono}
@media(prefers-color-scheme:dark){
:root{--bg:#0f172a;--bg2:#1e293b;--bg3:#334155;--text:#e2e8f0;--text2:#94a3b8;--text3:#64748b;--border:#334155}
}
*{margin:0;padding:0;box-sizing:border-box}
body{font-family:var(--font);background:var(--bg);color:var(--text);font-size:13px;line-height:1.5}
.header{position:sticky;top:0;z-index:10;display:flex;align-items:center;justify-content:space-between;padding:10px 16px;background:var(--bg);border-bottom:1px solid var(--border)}
.tabs{display:flex;padding:0 12px;border-bottom:1px solid var(--border);gap:0;overflow-x:auto}
.tab{padding:9px 14px;font-size:12px;font-weight:500;cursor:pointer;border:none;background:transparent;color:var(--text2);border-bottom:2px solid transparent;white-space:nowrap;transition:all .15s}
.tab:hover{color:var(--text);background:var(--bg2)}
.tab.active{color:var(--text);border-bottom-color:#22c55e}
.content{padding:20px;max-width:720px}
.card{background:var(--bg2);border:1px solid var(--border);border-radius:var(--radius);padding:16px;margin-bottom:12px}
.card-sm{background:var(--bg2);border:1px solid var(--border);border-radius:var(--radius);padding:14px;margin-bottom:8px}
.grid2{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.pill{display:inline-flex;align-items:center;gap:4px;padding:2px 9px;border-radius:999px;font-size:10px;font-weight:600}
.pill-red{background:#fef2f2;color:#dc2626}
.pill-amber{background:#fffbeb;color:#d97706}
.pill-blue{background:#eff6ff;color:#2563eb}
@media(prefers-color-scheme:dark){
.pill-red{background:#450a0a;color:#fca5a5}
.pill-amber{background:#451a03;color:#fcd34d}
.pill-blue{background:#172554;color:#93c5fd}
}
.progress{height:5px;border-radius:3px;background:var(--bg3);overflow:hidden;position:relative;margin:6px 0}
.progress-fill{height:100%;border-radius:3px;transition:width .4s ease}
.progress-marker{position:absolute;top:-2px;width:2px;height:9px;background:var(--text3);opacity:.5;border-radius:1px}
.btn{display:inline-flex;align-items:center;gap:4px;border:none;background:transparent;cursor:pointer;color:var(--text2);border:1px solid var(--border);border-radius:6px;padding:5px 10px;font-size:11px;transition:all .15s;font-family:var(--font)}
.btn:hover{background:var(--bg2);color:var(--text)}
.loading{display:flex;align-items:center;justify-content:center;padding:80px 0;color:var(--text2);gap:8px;font-size:13px}
@keyframes spin{to{transform:rotate(360deg)}}
.spinner{width:16px;height:16px;border:2px solid var(--border);border-top-color:#22c55e;border-radius:50%;animation:spin .6s linear infinite;display:inline-block}
.empty{text-align:center;padding:40px 0;color:var(--text3);font-size:13px}
.issue{padding:8px;border-radius:6px;margin-bottom:4px;transition:background .15s}
.issue:hover{background:var(--bg2)}
.issue-msg{font-size:12px;line-height:1.4;display:flex;gap:6px;align-items:flex-start}
.issue-meta{font-size:10px;color:var(--text2);margin-top:3px;font-family:var(--mono)}
.serp{background:#fff;border:1px solid #e5e7eb;border-radius:var(--radius);padding:16px;margin-top:8px}
@media(prefers-color-scheme:dark){.serp{background:#202124;border-color:#333}}
.serp-url{font-size:12px;color:#006621;margin-bottom:2px}
@media(prefers-color-scheme:dark){.serp-url{color:#8ab4f8}}
.serp-title{font-size:18px;color:#1a0dab;margin-bottom:2px;cursor:pointer}
.serp-title:hover{text-decoration:underline}
@media(prefers-color-scheme:dark){.serp-title{color:#8ab4f8}}
.serp-desc{font-size:13px;color:#4d5156;line-height:1.58}
@media(prefers-color-scheme:dark){.serp-desc{color:#bdc1c6}}
.row{display:flex;align-items:center;gap:8px;padding:5px 6px;border-radius:4px;transition:background .15s;font-size:11px}
.row:hover{background:var(--bg2)}
.sttl{font-size:10px;font-weight:600;text-transform:uppercase;letter-spacing:.05em;color:var(--text2);margin-bottom:12px;display:flex;align-items:center;justify-content:space-between}
.cat-hdr{font-size:10px;font-weight:600;text-transform:uppercase;letter-spacing:.05em;color:var(--text2);margin:12px 0 6px}
.stat-c{text-align:center}
.stat-v{font-size:22px;font-weight:700;line-height:1}
.stat-l{font-size:10px;color:var(--text2);margin-top:4px}
.pr{display:flex;justify-content:space-between;font-size:9px;color:var(--text3);margin-top:3px}
</style>
</head>
<body>
<div id="app"></div>
<script>
const _t = window.top;
const pageUrl = _t ? _t.location.href : '';
const baseUrl = (pageUrl.match(/^(https?:\\/\\/[^\\/]+)/) || [''])[0];

let reportData = null;
let rawHtml = '';
let currentTab = 'overview';

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function parseMeta(html) {
  var m = { title: '', desc: '', canonical: '', ogTitle: '', ogDesc: '', ogImage: '' };
  if (!html) return m;
  var mt = html.match(/<title[^>]*>([\\s\\S]*?)<\\/title>/i);
  if (mt) m.title = mt[1].trim();
  (html.match(/<meta\\b[^>]*>/gi) || []).forEach(function(tag) {
    var n = (tag.match(/name\\s*=\\s*"([^"]*)"/i) || [])[1];
    var p = (tag.match(/property\\s*=\\s*"([^"]*)"/i) || [])[1];
    var c = (tag.match(/content\\s*=\\s*"([^"]*)"/i) || [])[1] || '';
    var lc = (n || p || '').toLowerCase();
    if (lc === 'description') m.desc = c;
    else if (lc === 'og:title') m.ogTitle = c;
    else if (lc === 'og:description') m.ogDesc = c;
    else if (lc === 'og:image') m.ogImage = c;
  });
  var cn = html.match(/<link\\b[^>]*rel="canonical"[^>]*href="([^"]*)"/i);
  if (cn) m.canonical = cn[1];
  return m;
}

function scoreRing(score) {
  var s = Math.max(0, Math.min(100, Math.round(score)));
  var r = 19, cx = 24, cy = 24, circ = 2 * Math.PI * r;
  var off = circ * (1 - s / 100);
  var col = s >= 90 ? '#22c55e' : s >= 70 ? '#eab308' : s >= 50 ? '#f97316' : '#ef4444';
  return '<svg viewBox="0 0 48 48" style="width:100%;height:100%"><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="var(--bg3)" stroke-width="3"/><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="' + col + '" stroke-width="3" stroke-linecap="round" stroke-dasharray="' + circ + '" stroke-dashoffset="' + off + '" transform="rotate(-90 ' + cx + ' ' + cy + ')" style="transition:stroke-dashoffset.6s"/><text x="' + cx + '" y="' + cy + '" text-anchor="middle" dominant-baseline="central" fill="currentColor" font-size="13" font-weight="700">' + s + '</text></svg>';
}

function progressBar(pct, color) {
  return '<div class="progress"><div class="progress-fill" style="width:' + Math.min(100, pct) + '%;background:' + color + '"></div></div>';
}

function severityIcon(s) { return s === 'error' ? '&#10005;' : s === 'warning' ? '&#9888;' : '&#8505;'; }
function severityColor(s) { return s === 'error' ? '#dc2626' : s === 'warning' ? '#d97706' : '#2563eb'; }

function issueTag(x) {
  return '<div class="issue"><div class="issue-msg"><span style="color:' + severityColor(x.severity) + ';flex-shrink:0">' + severityIcon(x.severity) + '</span><span>' + esc(x.message) + '</span></div><div class="issue-meta">' + esc(x.ruleId) + (x.scoreDelta ? ' <span style="color:var(--text3)">' + x.scoreDelta + '</span>' : '') + '</div></div>';
}

function render() {
  var app = document.getElementById('app');
  if (!reportData) {
    app.innerHTML = '<div class="loading"><div class="spinner"></div>Analyzing page\u2026</div>';
    return;
  }
  var r = reportData, t = r.results.length;
  var ec = r.results.filter(function(x) { return x.severity === 'error'; }).length;
  var wc = r.results.filter(function(x) { return x.severity === 'warning'; }).length;
  var ic = r.results.filter(function(x) { return x.severity === 'info'; }).length;
  var m = parseMeta(rawHtml);

  var h = '<div class="header"><b>SeoPilot</b><div style="display:flex;gap:6px"><button class="btn" onclick="window.refresh();">Refresh</button><button class="btn" onclick="window.copyJSON();">JSON</button></div></div>';

  var tabs = ['overview', 'issues', 'categories', 'meta', 'content'];
  var labels = ['Overview', 'Issues' + (t ? ' (' + t + ')' : ''), 'Categories', 'Meta Tags', 'Content'];
  h += '<div class="tabs" id="tabsBar">';
  for (var i = 0; i < tabs.length; i++) {
    h += '<button class="tab' + (currentTab === tabs[i] ? ' active' : '') + '" data-tab="' + tabs[i] + '">' + labels[i] + '</button>';
  }
  h += '</div><div class="content" id="contentArea">';
  h += renderTab(currentTab, r, ec, wc, ic, t, m);
  h += '</div>';
  app.innerHTML = h;

  document.getElementById('tabsBar').onclick = function(e) {
    var k = e.target.getAttribute('data-tab');
    if (k) { currentTab = k; render(); }
  };
}

function renderTab(tab, r, ec, wc, ic, t, m) {
  var h = '';
  if (tab === 'overview') h = renderOverview(r, ec, wc, ic, t);
  else if (tab === 'issues') h = renderIssues(r, t);
  else if (tab === 'categories') h = renderCategories(r);
  else if (tab === 'meta') h = renderMeta(r, m);
  else if (tab === 'content') h = renderContent(r);
  return h;
}

function renderOverview(r, ec, wc, ic, t) {
  var s = Math.max(0, Math.min(100, Math.round(r.score)));
  var h = '<div class="card" style="display:flex;align-items:center;gap:16px;padding:16px"><div style="position:relative;width:56px;height:56px;flex-shrink:0">' + scoreRing(s) + '</div><div style="flex:1"><div style="font-size:14px;font-weight:600">' + (s >= 90 ? 'Looking great!' : s >= 70 ? 'Good, room to improve' : s >= 50 ? 'Needs work' : 'Poor score') + '</div><div style="font-size:11px;color:var(--text2);margin-top:2px">' + t + ' issue' + (t !== 1 ? 's' : '') + ' &middot; ' + r.timings.totalMs.toFixed(0) + 'ms analysis</div></div></div>';
  if (ec || wc || ic) {
    h += '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px">';
    if (ec) h += '<span class="pill pill-red">&#10005; ' + ec + ' error' + (ec > 1 ? 's' : '') + '</span>';
    if (wc) h += '<span class="pill pill-amber">&#9888; ' + wc + ' warning' + (wc > 1 ? 's' : '') + '</span>';
    if (ic) h += '<span class="pill pill-blue">&#8505; ' + ic + ' info' + (ic > 1 ? '' : '') + '</span>';
    h += '</div>';
  }
  h += '<div class="card"><div class="sttl">Score per Category</div>';
  (r.categories || []).forEach(function(c) {
    var cl = c.score >= 90 ? '#22c55e' : c.score >= 70 ? '#eab308' : c.score >= 50 ? '#f97316' : '#ef4444';
    h += '<div style="display:flex;justify-content:space-between;align-items:center;margin:8px 0 4px"><span style="font-size:12px;font-weight:500;text-transform:capitalize">' + esc(c.category) + (c.resultCount ? ' <span style="font-weight:400;color:var(--text2)">(' + c.resultCount + ')</span>' : '') + '</span><span style="font-size:12px;font-weight:600;color:' + cl + ';font-family:var(--mono)">' + c.score + '</span></div>' + progressBar(c.score, cl);
  });
  h += '</div>';
  return h;
}

function renderIssues(r, t) {
  if (!t) return '<div class="empty">No issues found. Great work!</div>';
  var h = '', groups = { error: [], warning: [], info: [] };
  r.results.forEach(function(x) { if (groups[x.severity]) groups[x.severity].push(x); });
  [
    ['error', '#dc2626', '&#10005;', 'red'],
    ['warning', '#d97706', '&#9888;', 'amber'],
    ['info', '#2563eb', '&#8505;', 'blue']
  ].forEach(function(g) {
    var items = groups[g[0]] || [];
    if (!items.length) return;
    h += '<div style="display:flex;align-items:center;gap:8px;margin:16px 0 8px"><span class="pill pill-' + g[3] + '">' + g[0] + (items.length > 1 ? 's' : '') + '</span><span style="font-size:11px;color:var(--text2)">' + items.length + '</span></div>';
    items.forEach(function(x) { h += issueTag(x); });
  });
  return h;
}

function renderCategories(r) {
  var cats = r.categories || [];
  if (!cats.length) return '<div class="empty">No categories.</div>';
  var h = '';
  cats.forEach(function(c) {
    var cl = c.score >= 90 ? '#22c55e' : c.score >= 70 ? '#eab308' : c.score >= 50 ? '#f97316' : '#ef4444';
    h += '<div class="card-sm"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px"><span style="font-size:12px;font-weight:500;text-transform:capitalize">' + esc(c.category) + '</span><span style="font-size:16px;font-weight:700;color:' + cl + ';font-family:var(--mono)">' + c.score + '</span></div>' + (c.resultCount ? '<span style="font-size:10px;color:var(--text2)">' + c.resultCount + ' issue' + (c.resultCount > 1 ? 's' : '') + '</span>' : '') + progressBar(c.score, cl) + '</div>';
  });
  return h;
}

function renderMeta(r, m) {
  var ti = r.results.filter(function(x) { return x.ruleId === 'metadata/title-length'; })[0];
  var di = r.results.filter(function(x) { return x.ruleId === 'metadata/description-length'; })[0];
  var tLen = (ti && ti.data) ? ti.data.length : 0;
  var dLen = (di && di.data) ? di.data.length : 0;
  var h = '<div class="grid2">';
  [
    ['Title', tLen, 30, 60],
    ['Description', dLen, 70, 160]
  ].forEach(function(x) {
    var nm = x[0], len = x[1], mi = x[2], ma = x[3];
    var pct = Math.min(100, len / ma * 100);
    var clr = len > ma ? '#d97706' : len < mi ? '#ea580c' : '#22c55e';
    h += '<div class="card-sm"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><span style="font-size:12px;font-weight:500">' + nm + '</span><span style="font-size:10px;font-family:var(--mono);color:var(--text2)">' + (len ? len + ' chars' : 'N/A') + '</span></div><div style="position:relative">' + progressBar(pct, clr) + '<div class="progress-marker" style="left:' + (mi / ma * 100) + '%"></div><div class="progress-marker" style="left:100%"></div></div><div class="pr"><span>Min ' + mi + '</span><span>Max ' + ma + '</span></div></div>';
  });
  h += '</div>';

  h += '<div class="card" style="margin-top:8px"><div class="sttl">Google Preview</div><div class="serp"><div class="serp-url">' + (baseUrl ? esc(baseUrl.replace(/^https?:\\/\\//, '')) : '') + ' / &#8230;</div><div class="serp-title">' + (m.title ? esc(m.title) : '<span style="color:#999">No title</span>') + '</div><div class="serp-desc">' + (m.desc ? esc(m.desc) : '<span style="color:#999">No description</span>') + '</div></div></div>';

  var metaIssues = r.results.filter(function(x) { return x.ruleId.indexOf('metadata/') === 0; });
  var checks = [
    { n: 'title', ok: !!m.title, cat: 'Basic' },
    { n: 'meta description', ok: !!m.desc, cat: 'Basic' },
    { n: 'canonical', ok: !!m.canonical, cat: 'Basic' },
    { n: 'lang', ok: !metaIssues.some(function(x) { return x.ruleId === 'metadata/lang'; }), cat: 'Technical' },
    { n: 'og:title', ok: !!m.ogTitle, cat: 'Open Graph' },
    { n: 'og:description', ok: !!m.ogDesc, cat: 'Open Graph' },
    { n: 'og:image', ok: !!m.ogImage, cat: 'Open Graph' },
    { n: 'twitter:card', ok: true, fb: true, cat: 'Twitter' }
  ];
  var grp = {};
  checks.forEach(function(t) { if (!grp[t.cat]) grp[t.cat] = []; grp[t.cat].push(t); });
  var present = checks.filter(function(t) { return t.ok || t.fb; }).length;
  var total = checks.length;

  h += '<div class="card"><div class="sttl"><span>Essential Tags</span><span style="font-size:11px;font-family:var(--mono);font-weight:400;text-transform:none">' + (total - present) + ' missing</span></div>';
  h += '<div style="display:flex;align-items:center;gap:8px;margin-bottom:12px"><div style="position:relative;width:36px;height:36px;flex-shrink:0"><svg viewBox="0 0 36 36" style="width:100%;height:100%"><circle cx="18" cy="18" r="15.5" fill="none" stroke="var(--bg3)" stroke-width="2.5"/><circle cx="18" cy="18" r="15.5" fill="none" stroke="#22c55e" stroke-width="2.5" stroke-linecap="round" stroke-dasharray="' + (present / total * 97.4) + ',100" transform="rotate(-90 18 18)" style="transition:stroke-dasharray.4s"/></svg></div><span style="font-size:11px;color:var(--text2)">' + present + ' of ' + total + ' tags present</span></div>';
  Object.keys(grp).forEach(function(cat) {
    h += '<div class="cat-hdr">' + cat + '</div>';
    grp[cat].forEach(function(t) {
      var ok = t.ok || t.fb;
      h += '<div class="row"><span style="color:' + (ok ? '#22c55e' : '#ef4444') + ';font-size:11px">' + (ok ? '&#10003;' : '&#10007;') + '</span><span style="font-size:11px;font-family:var(--mono);flex:1">' + t.n + '</span><span style="font-size:10px;color:var(--text2);font-family:var(--mono)">' + (ok ? (t.fb ? 'fallback' : 'ok') : 'missing') + '</span></div>';
    });
  });
  h += '</div>';

  if (metaIssues.length) {
    h += '<div class="card"><div class="sttl">Meta Issues</div>';
    metaIssues.forEach(function(x) { h += issueTag(x); });
    h += '</div>';
  }
  return h;
}

function renderContent(r) {
  var ci = r.results.filter(function(x) { return x.ruleId.indexOf('content/') === 0 || x.ruleId.indexOf('readability/') === 0; });
  var fl = ci.filter(function(x) { return x.ruleId === 'readability/flesch'; })[0];
  var wd = ci.filter(function(x) { return x.ruleId === 'content/length'; })[0];
  var pv = ci.filter(function(x) { return x.ruleId === 'readability/passive-voice'; })[0];
  var tr = ci.filter(function(x) { return x.ruleId === 'readability/transition-words'; })[0];

  var h = '<div class="grid2">';
  var stats = [
    ['Words', (wd && wd.data) ? wd.data.words : '?'],
    ['Flesch', (fl && fl.data) ? fl.data.flesch : 'N/A'],
    ['Passive', pv ? '&#9888;' : '&#10003;'],
    ['Transitions', tr ? '&#9888;' : '&#10003;']
  ];
  stats.forEach(function(s) {
    h += '<div class="card-sm" style="text-align:center"><div class="stat-v">' + s[1] + '</div><div class="stat-l">' + s[0] + '</div></div>';
  });
  h += '</div>';

  if (ci.length) {
    h += '<div class="card" style="margin-top:8px"><div class="sttl">Content Issues</div>';
    ci.forEach(function(x) { h += issueTag(x); });
    h += '</div>';
  } else {
    h += '<div class="empty" style="margin-top:12px">No content issues.</div>';
  }
  return h;
}

// Init
fetch('/__seopilot/report?url=' + encodeURIComponent(pageUrl))
  .then(function(r) { return r.json(); })
  .then(function(data) {
    if (data && data.error) {
      document.getElementById('app').innerHTML = '<div class="empty">' + esc(data.error) + '</div>';
      return;
    }
    reportData = data;
    fetch(pageUrl, { headers: { Accept: 'text/html' } })
      .then(function(r) { return r.text(); })
      .then(function(html) { rawHtml = html; render(); })
      .catch(function() { render(); });
  })
  .catch(function(e) {
    document.getElementById('app').innerHTML = '<div class="empty">' + esc(e.message) + '</div>';
  });

window.refresh = function() {
  reportData = null;
  rawHtml = '';
  render();
  fetch('/__seopilot/report?url=' + encodeURIComponent(pageUrl))
    .then(function(r) { return r.json(); })
    .then(function(data) {
      if (data && data.error) { document.getElementById('app').innerHTML = '<div class="empty">' + esc(data.error) + '</div>'; return; }
      reportData = data;
      fetch(pageUrl, { headers: { Accept: 'text/html' } })
        .then(function(r) { return r.text(); })
        .then(function(html) { rawHtml = html; render(); })
        .catch(function() { render(); });
    })
    .catch(function(e) { document.getElementById('app').innerHTML = '<div class="empty">' + esc(e.message) + '</div>'; });
};

window.copyJSON = function() {
  navigator.clipboard.writeText(JSON.stringify(reportData, null, 2));
};
<\/script>
</body>
</html>`;
});
