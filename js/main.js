/* Builds header, footer, floating WhatsApp, modals, counters and interactions. Content comes from js/config.js */
(function(){
const I={
  instagram:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 8.2a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4zM17.3 5.5a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4zM12 2.2c-3.2 0-3.6 0-4.8.1-1.3.1-2.2.3-3 .6A5.4 5.4 0 0 0 2.2 4.2c-.3.8-.5 1.7-.6 3C1.5 8.4 1.5 8.8 1.5 12s0 3.6.1 4.8c.1 1.3.3 2.2.6 3a5.4 5.4 0 0 0 2 2c.8.3 1.7.5 3 .6 1.2.1 1.6.1 4.8.1s3.6 0 4.8-.1c1.3-.1 2.2-.3 3-.6a5.4 5.4 0 0 0 2-2c.3-.8.5-1.7.6-3 .1-1.2.1-1.6.1-4.8s0-3.6-.1-4.8c-.1-1.3-.3-2.2-.6-3a5.4 5.4 0 0 0-2-2c-.8-.3-1.7-.5-3-.6C15.6 2.2 15.2 2.2 12 2.2zm0 1.8c3.1 0 3.5 0 4.7.1 1.1.1 1.7.2 2.1.4.5.2.9.4 1.3.8.4.4.6.8.8 1.3.2.4.3 1 .4 2.1.1 1.2.1 1.6.1 4.7s0 3.5-.1 4.7c-.1 1.1-.2 1.7-.4 2.1-.2.5-.4.9-.8 1.3-.4.4-.8.6-1.3.8-.4.2-1 .3-2.1.4-1.2.1-1.6.1-4.7.1s-3.5 0-4.7-.1c-1.1-.1-1.7-.2-2.1-.4-.5-.2-.9-.4-1.3-.8-.4-.4-.6-.8-.8-1.3-.2-.4-.3-1-.4-2.1C4 15.5 4 15.1 4 12s0-3.5.1-4.7c.1-1.1.2-1.7.4-2.1.2-.5.4-.9.8-1.3.4-.4.8-.6 1.3-.8.4-.2 1-.3 2.1-.4C8.5 4 8.9 4 12 4z"/></svg>',
  tiktok:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16.6 5.8A4.3 4.3 0 0 1 15.5 3h-3.1v12.4a2.6 2.6 0 1 1-2.6-2.6c.3 0 .5 0 .7.1V9.7a5.7 5.7 0 1 0 5 5.7V9a7.4 7.4 0 0 0 4.3 1.4V7.3a4.3 4.3 0 0 1-3.2-1.5z"/></svg>',
  x:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18.9 2H22l-7.2 8.2L23 22h-6.6l-5.2-6.8L5.3 22H2.2l7.7-8.8L1.8 2h6.8l4.7 6.2L18.9 2zm-1.2 18h1.7L7.2 3.9H5.4L17.7 20z"/></svg>',
  facebook:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12z"/></svg>',
  whatsapp:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.2-1.4A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.2-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.4.6-.3.4c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.4.1.6-.1l.8-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.1.1.6-.1 1.2z"/></svg>',
  phone:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
  email:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',
  location:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
  menu:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>',
  close:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>'
};
const page=location.pathname.split('/').pop()||'index.html';
const nav=SITE.nav.map(n=>`<li><a href="${n.href}" class="${n.href===page?'active':''}">${n.label}</a></li>`).join('');
const h=document.getElementById('site-header');
if(h)h.innerHTML=`<header><div class="container nav"><a class="brand" href="index.html"><span class="logo-circle brand-logo"><img src="${SITE.logo}" alt="${SITE.name} Logo"></span><span>${SITE.name}<small>${SITE.tagline.toUpperCase()}</small></span></a><button class="menu-btn" aria-label="Menu">${I.menu}</button><ul>${nav}</ul></div></header>`;
const f=document.getElementById('site-footer');
if(f)f.innerHTML=`<footer><div class="container foot">
<div><span class="logo-circle foot-logo"><img src="${SITE.logo}" alt="${SITE.name} Logo"></span><h4>${SITE.name}</h4><p>${SITE.footerAbout}</p>
<div class="socials">
<a href="${SITE.social.instagram}" target="_blank" rel="noopener" aria-label="Instagram">${I.instagram}</a>
<a href="${SITE.social.tiktok}" target="_blank" rel="noopener" aria-label="TikTok">${I.tiktok}</a>
<a href="${SITE.social.x}" target="_blank" rel="noopener" aria-label="X">${I.x}</a>
<a href="${SITE.social.facebook}" target="_blank" rel="noopener" aria-label="Facebook">${I.facebook}</a>
<a href="https://wa.me/${SITE.whatsappFooterNumber}" target="_blank" rel="noopener" aria-label="WhatsApp">${I.whatsapp}</a></div></div>
<div><h4>Quick Links</h4><ul>${SITE.nav.map(n=>`<li><a href="${n.href}">${n.label}</a></li>`).join('')}</ul></div>
<div><h4>Contact Us</h4><ul class="contact-list"><li><span class="c-ic">${I.phone}</span><a href="tel:+${SITE.phoneIntl}">${SITE.phone}</a></li><li><span class="c-ic">${I.email}</span><a href="mailto:${SITE.email}">${SITE.email}</a></li><li><span class="c-ic">${I.location}</span><span>${SITE.address}</span></li></ul></div></div>
<div class="legal"><div class="container"><a data-modal="privacy">Privacy Policy</a>|<a data-modal="terms">Our Terms</a><div style="margin-top:6px;color:#777">&copy; ${new Date().getFullYear()} ${SITE.name}. All rights reserved.</div></div></div>
<div class="dev">Developed and Powered by <a href="${SITE.developer.url}" target="_blank" rel="noopener">${SITE.developer.name}</a></div></footer>
<a class="wa-float" href="https://wa.me/${SITE.whatsappFloatNumber}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">${I.whatsapp}</a>
<div id="modal"><div class="modal-box"><button class="x" aria-label="Close">${I.close}</button><div id="modal-body"></div></div></div>`;

document.querySelectorAll('[data-cfg]').forEach(e=>{
  const v=SITE[e.dataset.cfg];
  if(v){
    e.textContent=v;
    if(e.tagName==='A')e.href=e.dataset.cfg==='email'?`mailto:${v}`:`tel:+${SITE.phoneIntl}`;
  }
});

const m=document.getElementById('modal');
document.addEventListener('click',e=>{
  const t=e.target;
  if(t.closest&&t.closest('.menu-btn'))document.querySelector('.nav ul').classList.toggle('open');
  if(t.dataset&&t.dataset.modal){
    const k=t.dataset.modal;
    document.getElementById('modal-body').innerHTML=`<h3>${k==='privacy'?'Privacy Policy':'Our Terms'}</h3>`+SITE[k].map(p=>`<p>${p}</p>`).join('');
    m.classList.add('open');
  }
  if(t===m||(t.closest&&t.closest('.x')))m.classList.remove('open');
  const moreBtn=t.closest&&t.closest('#more-btn');
  if(moreBtn){
    const p=document.getElementById('more-panel');
    p.classList.toggle('open');
    const isOpen=p.classList.contains('open');
    moreBtn.classList.toggle('open',isOpen);
    const lbl=moreBtn.querySelector('.btn-label');
    if(lbl)lbl.textContent=isOpen?'Show Less':'Explore Our Wide Range of Services';
    if(isOpen)p.querySelectorAll('.reveal').forEach(el=>el.classList.add('show'));
  }
  const fig=t.closest&&t.closest('.gallery figure');
  if(fig){
    const lb=document.getElementById('lightbox');
    lb.querySelector('img').src=fig.querySelector('img').src;
    lb.classList.add('open');
  }
  if(t.id==='lightbox')t.classList.remove('open');
});

if(location.hash==='#more'){
  const b=document.getElementById('more-btn');
  if(b)b.click();
}

const io=new IntersectionObserver(es=>es.forEach(x=>{
  if(x.isIntersecting)x.target.classList.add('show');
}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(e=>io.observe(e));

/* Counting animation on figures */
const reducedMotion=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const countEls=document.querySelectorAll('[data-count]');
if(countEls.length){
  const runCounter=el=>{
    if(el.dataset.counted)return;
    el.dataset.counted='1';
    const target=parseInt(el.dataset.count,10)||0;
    const suffix=el.dataset.suffix||'';
    if(reducedMotion){el.textContent=target+suffix;return;}
    const duration=1600;
    const start=performance.now();
    const tick=now=>{
      const p=Math.min((now-start)/duration,1);
      const eased=1-Math.pow(1-p,3);
      el.textContent=Math.round(target*eased)+suffix;
      if(p<1)requestAnimationFrame(tick);
      else el.textContent=target+suffix;
    };
    requestAnimationFrame(tick);
  };
  const countObserver=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        runCounter(entry.target);
        countObserver.unobserve(entry.target);
      }
    });
  },{threshold:.3});
  countEls.forEach(el=>countObserver.observe(el));
}
})();
