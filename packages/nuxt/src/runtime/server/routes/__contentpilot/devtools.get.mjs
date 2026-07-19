import { defineEventHandler, setHeader } from "h3";

export default defineEventHandler(async (event) => {
  const SRC = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>ContentPilot DevTools</title>
<style>
*{margin:0;padding:0;box-sizing:border-box}
body{font-family:system-ui,-apple-system,sans-serif;background:#fff;color:#1f2937;font-size:13px;line-height:1.5}
@media(prefers-color-scheme:dark){
body{background:#0f172a;color:#e2e8f0}
}
.header{position:sticky;top:0;z-index:10;display:flex;align-items:center;justify-content:space-between;padding:10px 16px;background:#fff;border-bottom:1px solid #e5e7eb}
@media(prefers-color-scheme:dark){.header{background:#0f172a;border-color:#334155}}
.tabs{display:flex;gap:2px;padding:6px 16px;border-bottom:1px solid #e5e7eb}
@media(prefers-color-scheme:dark){.tabs{border-color:#334155}}
.tab{padding:6px 14px;border-radius:6px;font-size:12px;cursor:pointer;border:none;background:transparent;color:#6b7280;transition:all .15s;font-weight:500}
.tab:hover{background:#f3f4f6}
.tab.active{background:#16a34a;color:#fff}
@media(prefers-color-scheme:dark){.tab:hover{background:#1e293b}.tab.active{background:#22c55e}}
.content{padding:16px}
.row{display:flex;align-items:center;gap:8px;padding:8px 0}
.row+.row{border-top:1px solid #e5e7eb}
@media(prefers-color-scheme:dark){.row+.row{border-color:#334155}}
.row-label{font-size:12px;font-weight:500;flex:1;text-transform:capitalize}
.row-val{font-size:12px;font-weight:600;font-family:monospace;font-variant-numeric:tabular-nums}
.issue{padding:6px 8px;border-radius:4px;margin-bottom:4px}
.issue:hover{background:#f9fafb}
@media(prefers-color-scheme:dark){.issue:hover{background:#1e293b}}
.msg{font-size:12px;line-height:1.4}
.meta{font-size:10px;color:#6b7280;margin-top:2px;font-family:monospace}
.loading{display:flex;align-items:center;justify-content:center;padding:60px 0;color:#6b7280;font-size:13px;gap:8px}
@keyframes spin{to{transform:rotate(360deg)}}
.spin{width:14px;height:14px;border:2px solid #e5e7eb;border-top-color:#22c55e;border-radius:50%;animation:spin .6s linear infinite;display:inline-block}
.empty,.error{padding:40px 0;text-align:center;color:#9ca3af;font-size:13px}
.sep{width:4px;height:4px;border-radius:50%;background:#d1d5db;display:inline-block;margin:0 4px}
</style>
</head>
<body>
<div id=app></div>
<script>
(function(){
var url = encodeURIComponent(window.top.location.href);
fetch('/__contentpilot/report?url='+url).then(function(r){return r.json()}).then(function(data){
  if(data.error) return renderError(data.error);
  render(data);
}).catch(function(e){ renderError(e.message) });

function renderError(msg){
  document.getElementById('app').innerHTML='<div class=error>'+esc(msg)+'</div>';
}

function render(r){
  var app = document.getElementById('app');
  var params = new URLSearchParams(location.search);
  var tab = params.get('t')||'overview';
  var ec = r.results.filter(function(x){return x.severity==='error'}).length;
  var wc = r.results.filter(function(x){return x.severity==='warning'}).length;
  var ic = r.results.filter(function(x){return x.severity==='info'}).length;
  var cats = r.categories||[];
  var totalIssues = r.results.length;

  var htmls = [];
  htmls.push('<div class=header><b style=font-size:14px>ContentPilot</b>'+
    '<button onclick="navigator.clipboard.writeText('+JSON.stringify(JSON.stringify(r)).replace(/"/g,'&quot;')+')" style="background:none;border:1px solid #e5e7eb;border-radius:6px;padding:4px 10px;font-size:11px;cursor:pointer;color:#6b7280;transition:background .15s" onmouseenter="this.style.background=\\'#f3f4f6\\'" onmouseleave="this.style.background=\\'\\'">Copy JSON</button></div>');

  var tabs = [
    {k:'overview',l:'Overview'},
    {k:'issues',l:'Issues ('+totalIssues+')'},
    {k:'categories',l:'Categories'}
  ];

  htmls.push('<div class=tabs>');
  tabs.forEach(function(t){
    htmls.push('<button class=tab'+(tab===t.k?' active':'')+' onclick="location.search=\\'?t='+t.k+'\\'">'+t.l+'</button>');
  });
  htmls.push('</div>');
  htmls.push('<div class=content>');

  if(tab==='overview'){
    var score = Math.min(100,Math.max(0,Math.round(r.score)));
    var rad = 15.5, circ = 2*Math.PI*rad, off = circ*(1-score/100);
    var c = score>=90?'#22c55e':score>=70?'#eab308':score>=50?'#f97316':'#ef4444';
    var svg = '<svg viewBox="0 0 36 36" style="display:block;margin:16px auto;width:80px;height:80px">'+
      '<circle cx=18 cy=18 r='+rad+' fill=none stroke=#e5e7eb stroke-width=2.5/>'+
      '<circle cx=18 cy=18 r='+rad+' fill=none stroke='+c+' stroke-width=2.5 stroke-linecap=round stroke-dasharray='+circ+' stroke-dashoffset='+off+' transform="rotate(-90 18 18)" style="transition:stroke-dashoffset .6s"/>'+
      '<text x=18 y=18 text-anchor=middle dominant-baseline=central fill=currentColor font-size=9 font-weight=700>'+score+'</text></svg>';

    htmls.push(svg);
    htmls.push('<div style="display:flex;justify-content:center;font-size:11px;color:#6b7280;margin-bottom:12px">'+
      '<span>'+totalIssues+' issue'+(totalIssues===1?'':'s')+'<span class=sep></span>'+
      '<span>'+r.timings.totalMs.toFixed(0)+'ms</span></div>');

    htmls.push('<div style="display:flex;gap:8px;justify-content:center;margin-bottom:16px">');
    if(ec) htmls.push('<span style="display:inline-block;padding:1px 8px;border-radius:4px;font-size:10px;font-weight:600;background:#fef2f2;color:#dc2626;border:1px solid #fecaca">'+ec+' error'+(ec>1?'s':'')+'</span>');
    if(wc) htmls.push('<span style="display:inline-block;padding:1px 8px;border-radius:4px;font-size:10px;font-weight:600;background:#fffbeb;color:#d97706;border:1px solid #fde68a">'+wc+' warning'+(wc>1?'s':'')+'</span>');
    if(ic) htmls.push('<span style="display:inline-block;padding:1px 8px;border-radius:4px;font-size:10px;font-weight:600;background:#eff6ff;color:#2563eb;border:1px solid #bfdbfe">'+ic+' info'+(ic>1?'':'')+'</span>');
    htmls.push('</div>');

    htmls.push('<div><div style="font-size:10px;font-weight:600;text-transform:uppercase;letter-spacing:.05em;color:#6b7280;margin-bottom:8px">Categories</div>');
    cats.forEach(function(c){
      var cls = c.score>=90?'#16a34a':c.score>=70?'#ca8a04':c.score>=50?'#ea580c':'#dc2626';
      htmls.push('<div class=row><span class=row-label>'+esc(c.category)+(c.resultCount?' <span style=font-weight:400;color:#6b7280>('+c.resultCount+')</span>':'')+'</span><span class=row-val style=color:'+cls+'>'+c.score+'</span></div>');
    });
    htmls.push('</div>');
  }

  if(tab==='issues'){
    htmls.push('<div style="font-size:10px;font-weight:600;text-transform:uppercase;letter-spacing:.05em;color:#6b7280;margin-bottom:12px">'+totalIssues+' issue'+(totalIssues===1?'':'s')+'</div>');
    if(totalIssues){
      r.results.forEach(function(x){
        var icn = x.severity==='error'?'&#10005;':x.severity==='warning'?'&#9888;':'&#8505;';
        var clr = x.severity==='error'?'#dc2626':x.severity==='warning'?'#d97706':'#2563eb';
        htmls.push('<div class=issue><div class=msg><span style=color:'+clr+'>'+icn+' </span>'+esc(x.message)+'</div><div class=meta>'+esc(x.ruleId)+(x.scoreDelta?' &middot; '+x.scoreDelta:'')+'</div></div>');
      });
    } else {
      htmls.push('<div class=empty>No issues found.</div>');
    }
  }

  if(tab==='categories'){
    if(cats.length){
      cats.forEach(function(c){
        var cls = c.score>=90?'#16a34a':c.score>=70?'#ca8a04':c.score>=50?'#ea580c':'#dc2626';
        htmls.push('<div class=row><span class=row-label>'+esc(c.category)+'</span><span class=row-val style=color:'+cls+'>'+c.score+'</span></div>');
      });
    } else {
      htmls.push('<div class=empty>No categories data.</div>');
    }
  }

  htmls.push('</div>');
  app.innerHTML = htmls.join('');
}

function esc(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;') }
})();
<\/script>
</body>
</html>`;
  setHeader(event, "Content-Type", "text/html; charset=utf-8");
  return SRC;
});
