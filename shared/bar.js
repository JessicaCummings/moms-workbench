// Puts the same sticky top bar and a breadcrumb on every Workbench page.
// Use: <body data-title="Picture Changer" data-mode="crafts"> ... <script src="../shared/bar.js"></script>
{
const base=new URL('..',document.currentScript.src).href;
const root=document.documentElement,b=document.body;
const ico=d=>`<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const esc=s=>String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const mode=b.dataset.mode||'crafts';
const bar=document.createElement('header');bar.className='wb-bar';
bar.innerHTML=`<a class="brand" href="${base}"><span class="logo" aria-hidden="true">W</span>Mom’s Workbench</a>
<nav class="modes" aria-label="Modes">
<a href="${base}#crafts"${mode==='crafts'?' aria-current="page"':''}>${ico('<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4L8.1 15.9M14.5 14.5L20 20M8.1 8.1L12 12"/>')}Craft Mode</a>
<a href="${base}#life"${mode==='life'?' aria-current="page"':''}>${ico('<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>')}Life Mode</a>
</nav>
<form class="wb-search" role="search" action="${base}" method="get"><label for="wbQ" class="sr">Search everything Jess made you</label><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="7" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M15 15l6 6" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></svg><input id="wbQ" name="q" type="search" placeholder="Search"></form>
<div class="tools">
<button class="ibtn" id="wbPhone" type="button" aria-label="Open on my phone" title="Open on my phone">${ico('<rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M11 18h2"/>')}</button>
<button class="ibtn" id="wbMode" type="button" aria-label="Dark mode" aria-pressed="false" title="Dark mode">${ico('<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>').replace('<svg ','<svg class="moon" ')}${ico('<circle cx="12" cy="12" r="4.5"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/>').replace('<svg ','<svg class="sun" ')}</button>
</div>`;
const crumbs=document.createElement('nav');crumbs.className='wb-crumbs';crumbs.setAttribute('aria-label','You are here');
const trail=[['Home',base+(mode==='life'?'#life':'')]].concat(b.dataset.parent?[b.dataset.parent.split('|')]:[]);
crumbs.innerHTML=`<ol>${trail.map(([t,h])=>`<li><a href="${esc(h)}">${esc(t)}</a></li>`).join('')}<li><span aria-current="page">${esc(b.dataset.title||document.title)}</span></li></ol>`;
b.prepend(crumbs);b.prepend(bar);
const dlg=document.createElement('dialog');dlg.className='wb-dlg';dlg.setAttribute('aria-labelledby','wbQrT');
dlg.innerHTML=`<h2 id="wbQrT">Open the Workbench on your phone</h2><img src="${base}images/qr-phone.svg" alt="QR code for the Workbench website" width="220" height="220"><ol><li>Open the camera on your phone.</li><li>Point it at the square.</li><li>Tap the link that pops up.</li></ol><button type="button">Done</button>`;
b.append(dlg);
document.getElementById('wbPhone').onclick=()=>dlg.showModal();
dlg.querySelector('button').onclick=()=>dlg.close();
dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
const mb=document.getElementById('wbMode');
const set=m=>{root.dataset.theme=m;mb.setAttribute('aria-pressed',m==='dark');mb.title=m==='dark'?'Light mode':'Dark mode'};
let m='light';try{m=localStorage.getItem('wb-mode')||'light'}catch(e){}
set(m);
mb.onclick=()=>{m=root.dataset.theme==='dark'?'light':'dark';set(m);try{localStorage.setItem('wb-mode',m)}catch(e){}};
// "Show me how": a short moving picture of the tool, played only when she asks.
if(b.dataset.howto){
  const url=new URL(b.dataset.howto,location.href).href,still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hb=document.createElement('button');hb.type='button';hb.className='wb-howto';
  hb.innerHTML=ico('<circle cx="12" cy="12" r="10"/><path d="M10 8l6 4-6 4z" fill="currentColor"/>')+'Show me how';
  const h1=document.querySelector('main h1, .wrap h1, h1.pt, h1');h1?h1.after(hb):b.prepend(hb);
  const hd=document.createElement('dialog');hd.className='wb-dlg wb-howdlg';hd.setAttribute('aria-labelledby','wbHowT');
  hd.innerHTML=`<h2 id="wbHowT">How to use ${esc(b.dataset.title||document.title)}</h2><img alt=""><button type="button">Done</button>`;
  b.append(hd);const im=hd.querySelector('img');
  hb.onclick=()=>{im.removeAttribute('src');im.src=still?url:url+'#play';im.alt=still?'The finished steps':'';hd.showModal()};
  hd.querySelector('button').onclick=()=>hd.close();
  hd.addEventListener('click',e=>{if(e.target===hd)hd.close()});
  hd.addEventListener('close',()=>im.removeAttribute('src'));
}
}
