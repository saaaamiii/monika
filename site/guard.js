/* A safety net for every invitation (the team, 1 Dec: on one phone the page
   stayed a black screen; "fix the site so it can be seen regardless"). A plain
   script, so it runs even where the invitation's module script cannot. If the
   invitation has not drawn itself, it never leaves the guest on a blank
   screen: it says so, offers Try again, and shows what went wrong (for the
   studio, from a screenshot). */
(function(){
  var errs=[],shown=false;
  function note(m){ if(m&&errs.length<6)errs.push(String(m).slice(0,180)); }
  window.addEventListener('error',function(e){
    var t=e.target;
    if(t&&t!==window&&(t.src||t.href)){note('Could not load '+(t.src||t.href).split('/').pop());if(t.tagName==='SCRIPT')later(4000);}
    else{note((e.message||'Error')+(e.filename?' ('+e.filename.split('/').pop()+':'+e.lineno+')':''));later(4000);}
  },true);
  window.addEventListener('unhandledrejection',function(e){var r=e.reason;note('Promise: '+(r&&r.message||r));later(4000);});
  function drawn(){ return !!document.querySelector('.e-stage'); }
  function show(){
    if(shown||drawn())return; shown=true;
    var d=document.createElement('div');
    d.setAttribute('role','alert');
    d.style.cssText='position:fixed;inset:0;z-index:2147483647;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;padding:28px;background:#1b1f3a;color:#f3e2bd;font:16px/1.5 Georgia,serif;text-align:center';
    var info=[navigator.userAgent.replace(/^Mozilla\/5\.0 /,''),'module:'+('noModule' in document.createElement('script')),'storage:'+(function(){try{localStorage.setItem('_t','1');localStorage.removeItem('_t');return 'ok';}catch(x){return 'blocked';}})()].concat(errs);
    d.innerHTML='<p style="margin:0;font-size:19px">The invitation could not open on this phone.</p>'+
      '<p style="margin:0;opacity:.8">Please try again, or open the link in Safari or Chrome.</p>'+
      '<button type="button" style="margin-top:6px;padding:12px 26px;border-radius:999px;border:1px solid #d8b56f;background:#d8b56f;color:#1b1f3a;font:600 15px Georgia,serif">Try again</button>'+
      '<pre style="margin:18px 0 0;max-width:100%;white-space:pre-wrap;word-break:break-word;font:11px/1.45 ui-monospace,Menlo,monospace;color:#f3e2bd;opacity:.55"></pre>';
    d.querySelector('pre').textContent=info.join('\n');
    d.querySelector('button').onclick=function(){location.reload();};
    document.body.appendChild(d);
  }
  var timer;
  function later(ms){ clearTimeout(timer); timer=setTimeout(show,ms); }
  later(20000);
  // A browser too old for the invitation's module script: say so at once.
  if(!('noModule' in document.createElement('script')))later(1);
})();
