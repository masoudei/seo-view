function html(strings: TemplateStringsArray, ...vals: unknown[]): string {
  let out = "";
  for (let i = 0; i < strings.length; i++) {
    out += strings[i]!;
    if (i < vals.length) out += String(vals[i] ?? "");
  }
  return out;
}

const SRC = html`<!DOCTYPE html>
  <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width,initial-scale=1" />
      <title>ContentPilot DevTools</title>
      <style>
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        body {
          font-family:
            system-ui,
            -apple-system,
            sans-serif;
          background: #fff;
          color: #1f2937;
          font-size: 13px;
          line-height: 1.5;
        }
        @media (prefers-color-scheme: dark) {
          body {
            background: #0f172a;
            color: #e2e8f0;
          }
          .card {
            background: #1e293b;
            border-color: #334155;
          }
          .tab {
            color: #94a3b8;
          }
        }
        .header {
          position: sticky;
          top: 0;
          z-index: 10;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 10px 16px;
          background: #fff;
          border-bottom: 1px solid #e5e7eb;
        }
        @media (prefers-color-scheme: dark) {
          .header {
            background: #0f172a;
            border-color: #334155;
          }
        }
        .tabs {
          display: flex;
          gap: 2px;
          padding: 6px 16px;
          border-bottom: 1px solid #e5e7eb;
        }
        @media (prefers-color-scheme: dark) {
          .tabs {
            border-color: #334155;
          }
        }
        .tab {
          padding: 6px 14px;
          border-radius: 6px;
          font-size: 12px;
          cursor: pointer;
          border: none;
          background: transparent;
          color: #6b7280;
          transition: all 0.15s;
          font-weight: 500;
        }
        .tab:hover {
          background: #f3f4f6;
        }
        .tab.active {
          background: #16a34a;
          color: #fff;
        }
        @media (prefers-color-scheme: dark) {
          .tab:hover {
            background: #1e293b;
          }
          .tab.active {
            background: #22c55e;
          }
        }
        .content {
          padding: 16px;
        }
        .row {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 8px 0;
        }
        .row + .row {
          border-top: 1px solid #e5e7eb;
        }
        @media (prefers-color-scheme: dark) {
          .row + .row {
            border-color: #334155;
          }
        }
        .label {
          font-size: 12px;
          font-weight: 500;
          flex: 1;
        }
        .val {
          font-size: 12px;
          font-weight: 600;
          font-family: monospace;
          font-variant-numeric: tabular-nums;
        }
        .issue {
          padding: 6px 8px;
          border-radius: 4px;
          margin-bottom: 4px;
        }
        .issue:hover {
          background: #f9fafb;
        }
        @media (prefers-color-scheme: dark) {
          .issue:hover {
            background: #1e293b;
          }
        }
        .msg {
          font-size: 12px;
          line-height: 1.4;
        }
        .meta {
          font-size: 10px;
          color: #6b7280;
          margin-top: 2px;
          font-family: monospace;
        }
        .loading {
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 60px 0;
          color: #6b7280;
          font-size: 13px;
          gap: 8px;
        }
        @keyframes spin {
          to {
            transform: rotate(360deg);
          }
        }
        .spin {
          width: 14px;
          height: 14px;
          border: 2px solid #e5e7eb;
          border-top-color: #22c55e;
          border-radius: 50%;
          animation: spin 0.6s linear infinite;
        }
        .empty,
        .error {
          padding: 40px 0;
          text-align: center;
          color: #9ca3af;
          font-size: 13px;
        }
        .sep {
          width: 4px;
          height: 4px;
          border-radius: 50%;
          background: #d1d5db;
          display: inline-block;
        }
      </style>
    </head>
    <body>
      <div id="app"></div>
      <script>
        const $ = (s,e=document)=>e.querySelector(s);
        const $$ = (s,e=document)=>[...e.querySelectorAll(s)];

        async function main(){
          const url = encodeURIComponent(window.top.location.href);
          try{
            const res = await fetch('/__contentpilot/report?url='+url);
            const data = await res.json();
            if(data.error) renderError(data.error);
            else render(data);
          }catch(e){ renderError(e.message); }
        }

        function renderError(msg){
          $('#app').innerHTML='<div class=error>'+escape(msg)+'</div>';
        }

        function render(r){
          const app = $('#app');
          const tab = new URL(location.href).searchParams.get('t')||'overview';
          const ec = r.results.filter(x=>x.severity==='error').length;
          const wc = r.results.filter(x=>x.severity==='warning').length;
          const ic = r.results.filter(x=>x.severity==='info').length;
          const cats = r.categories||[];

          let html = [
            '<div class=header><b style=font-size:14px>ContentPilot</b>'+
              '<button onclick="navigator.clipboard.writeText('+JSON.stringify(JSON.stringify(r,null,2))+')" style="background:none;border:1px solid #e5e7eb;border-radius:6px;padding:4px 10px;font-size:11px;cursor:pointer;color:#6b7280">Copy JSON</button></div>',
            '<div class=tabs>',
              ['overview','Overview','issues','Issues ('+r.results.length+')','categories','Categories'].map((v,i)=>{
                const label = i%2===0 ? v : '';
                if(i%2===0) return '';
                const key = ['overview','issues','categories'][i>>1];
                return '<button class=tab'+(tab===key?' active':'')+' onclick="location.search='?t='+key+''">'+v+'</button>';
              }).join(''),
            '</div>',
            '<div class=content>',
          ].join('');

          if(tab==='overview'){
            html += ring(r.score);
            html += '<div style="display:flex;gap:12px;justify-content:center;font-size:11px;color:#6b7280;margin-bottom:12px">'+
              '<span>'+r.results.length+' issue'+(r.results.length===1?'':'s')+'</span>'+
              '<span class=sep></span>'+
              '<span>'+r.timings.totalMs.toFixed(0)+'ms</span>'+
              '</div>';
            html += '<div style="display:flex;gap:8px;justify-content:center;margin-bottom:16px">'+
              (ec?'<span style="display:inline-block;padding:1px 8px;border-radius:4px;font-size:10px;font-weight:600;background:#fef2f2;color:#dc2626;border:1px solid #fecaca">'+ec+' error'+(ec>1?'s':'')+'</span>':'')+
              (wc?'<span style="display:inline-block;padding:1px 8px;border-radius:4px;font-size:10px;font-weight:600;background:#fffbeb;color:#d97706;border:1px solid #fde68a">'+wc+' warning'+(wc>1?'s':'')+'</span>':'')+
              (ic?'<span style="display:inline-block;padding:1px 8px;border-radius:4px;font-size:10px;font-weight:600;background:#eff6ff;color:#2563eb;border:1px solid #bfdbfe">'+ic+' info'+(ic>1?'':'')+'</span>':'')+
              '</div>';
            html += '<div style="margin-bottom:12px"><div style="font-size:10px;font-weight:600;text-transform:uppercase;letter-spacing:.05em;color:#6b7280;margin-bottom:8px">Categories</div>';
            html += cats.map(c=>'<div class=row>'+
              '<span class=label style=text-transform:capitalize>'+c.category+(c.resultCount?' <span style=font-weight:400;color:#6b7280>('+c.resultCount+')</span>':'')+'</span>'+
              '<span class=val style=color:'+(c.score>=90?'#16a34a':c.score>=70?'#ca8a04':c.score>=50?'#ea580c':'#dc2626')+'>'+c.score+'</span>'+
              '</div>').join('');
            html += '</div>';
          }

          if(tab==='issues'){
            html += '<div style="font-size:10px;font-weight:600;text-transform:uppercase;letter-spacing:.05em;color:#6b7280;margin-bottom:12px">'+r.results.length+' issue'+(r.results.length===1?'':'s')+'</div>';
            if(r.results.length){
              html += r.results.map(x=>'<div class=issue>'+
                '<div class=msg>'+
                  '<span style="color:'+(x.severity==='error'?'#dc2626':x.severity==='warning'?'#d97706':'#2563eb')+'">'+
                    (x.severity==='error'?'✕':x.severity==='warning'?'⚠':'ℹ')+' </span>'+
                  escape(x.message)+
                '</div>'+
                '<div class=meta>'+x.ruleId+(x.scoreDelta?' · '+x.scoreDelta:'')+'</div>'+
                '</div>').join('');
            }else html += '<div class=empty>No issues found.</div>';
          }

          if(tab==='categories'){
            html += cats.length
              ? cats.map(c=>'<div class=row>'+
                  '<span class=label style=text-transform:capitalize>'+c.category+'</span>'+
                  '<span class=val style=color:'+(c.score>=90?'#16a34a':c.score>=70?'#ca8a04':c.score>=50?'#ea580c':'#dc2626')+'>'+c.score+'</span>'+
                  '</div>').join('')
              : '<div class=empty>No categories data.</div>';
          }

          html += '</div>';
          app.innerHTML = html;
        }

        function escape(s){ return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;') }

        function ring(score){
          const r=15.5, circ=2*Math.PI*r, off=circ*(1-Math.min(1,Math.max(0,score/100)));
          const c=score>=90?'#22c55e':score>=70?'#eab308':score>=50?'#f97316':'#ef4444';
          return '<svg viewBox="0 0 36 36" style="display:block;margin:16px auto;width:80px;height:80px">'+
            '<circle cx=18 cy=18 r='+r+' fill=none stroke=#e5e7eb stroke-width=2.5/>'+
            '<circle cx=18 cy=18 r='+r+' fill=none stroke='+c+' stroke-width=2.5 stroke-linecap=round stroke-dasharray='+circ+' stroke-dashoffset='+off+' transform="rotate(-90 18 18)" style="transition:stroke-dashoffset .6s"/>'+
            '<text x=18 y=18 text-anchor=middle dominant-baseline=central fill=currentColor font-size=9 font-weight=700>'+Math.round(score)+'</text></svg>';
        }

        main();
      </script>
    </body>
  </html>`;

export default defineEventHandler(async (event) => {
  setHeader(event, "Content-Type", "text/html; charset=utf-8");
  return SRC;
});
