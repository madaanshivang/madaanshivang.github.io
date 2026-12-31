// Anonymous visit counts with GoatCounter: no cookies, no names, nothing stored in the browser.
// Loaded by the main page and /links/. Set CODE to the site code from goatcounter.com.
(()=>{
const CODE='madaanshivang',links=location.pathname.includes('/links'),
  view=()=>links?'/links/':'/'+(['','#','#work','#contact'].includes(location.hash)?'':location.hash.slice(1)),
  name=a=>{const h=a.getAttribute('href')||'';
    return h.endsWith('portfolio.pdf')?'portfolio-pdf':h.endsWith('resume.pdf')?'resume-pdf':h.startsWith('mailto:')?'email':
      h.includes('linkedin.com')?'linkedin':h.includes('darkroom.com')?'prints':h.includes('doi.org')?'article':links&&h==='../'?'website':''};
let last;
const send=v=>window.goatcounter.count&&goatcounter.count(v),
  page=()=>{const p=view();if(p!==last&&window.goatcounter.count){last=p;send({path:p,title:document.title})}};
window.goatcounter={no_onload:true,endpoint:`https://${CODE}.goatcounter.com/count`};
const s=document.createElement('script');s.async=true;s.src='https://gc.zgo.at/count.v5.js';s.crossOrigin='anonymous';
s.integrity='sha384-atnOLvQb9t+jTSipvd75X2yginT4PjVbqDdlJAmxMm+wYElFmeR6EmLP5bYeoRVQ';s.onload=page;document.head.append(s);
addEventListener('hashchange',()=>setTimeout(page));
const click=e=>{if(e.type==='auxclick'&&e.button!==1)return;const a=e.target.closest?.('a[href]'),n=a&&name(a);
  if(n)send({event:true,path:(links?'links: ':'site: ')+n,title:a.textContent.trim()})};
addEventListener('click',click);addEventListener('auxclick',click);
})();
