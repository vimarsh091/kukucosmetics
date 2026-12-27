/* Shared interactions for the static KUKU website. All links work without framework JS. */
(() => {
  'use strict';
  const $ = (s, parent = document) => parent.querySelector(s);
  const $$ = (s, parent = document) => Array.from(parent.querySelectorAll(s));
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const mobile = $('#kuku-mobile-toggle'), mobileMenu = $('#kuku-mobile-menu');
  const mobileProducts = $('#kuku-mobile-products-btn'), mobileList = $('#kuku-mobile-products-list');
  function toggle(button, panel, open) {
    if (!button || !panel) return;
    panel.classList.toggle('hidden', !open);
    button.setAttribute('aria-expanded', String(open));
  }
  if (mobile && mobileMenu) {
    mobile.setAttribute('aria-controls', mobileMenu.id); mobile.setAttribute('aria-expanded', 'false');
    mobile.addEventListener('click', () => {
      const open = mobileMenu.classList.contains('hidden');
      toggle(mobile, mobileMenu, open); $('#kuku-icon-open')?.classList.toggle('hidden', open);
      $('#kuku-icon-close')?.classList.toggle('hidden', !open);
    });
  }
  if (mobileProducts && mobileList) {
    mobileProducts.setAttribute('aria-controls',mobileList.id);mobileProducts.setAttribute('aria-expanded','false');
    mobileProducts.addEventListener('click', () => toggle(mobileProducts,mobileList,mobileList.classList.contains('hidden')));
  }
  const desktop = $('#desktop-products-toggle'), menu = $('#desktop-products-menu');
  if (desktop && menu) {
    const group = desktop.parentElement;
    const open = v => {
      desktop.setAttribute('aria-expanded',String(v));menu.dataset.open=String(v);
    };
    group.addEventListener('pointerenter',()=>{if(desktop.getAttribute('aria-expanded')!=='true'){menu.dataset.open='true'}});group.addEventListener('pointerleave',()=>{if (!group.contains(document.activeElement)) open(false)});
    desktop.addEventListener('click',()=>open(desktop.getAttribute('aria-expanded')!=='true'));
    desktop.addEventListener('keydown',e=>{if(e.key==='ArrowDown'){e.preventDefault();open(true);$('a',menu)?.focus()}});
    group.addEventListener('focusout',e=>{if(!group.contains(e.relatedTarget))open(false)});
    document.addEventListener('pointerdown',e=>{if(!group.contains(e.target))open(false)});
    document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(desktop.getAttribute('aria-expanded')==='true'){open(false);desktop.focus()}if(mobile?.getAttribute('aria-expanded')==='true'){toggle(mobile,mobileMenu,false);$('#kuku-icon-open')?.classList.remove('hidden');$('#kuku-icon-close')?.classList.add('hidden');mobile.focus()}}});
  }
  const tabs=$$('#kuku-category-tabs .kuku-cat-tab'), panels=$$('#kuku-category-panels .kuku-cat-panel');
  if (tabs.length && tabs.length===panels.length) {
    const activate = (index, focus=false) => {
      tabs.forEach((tab,i)=>{
        const active=i===index; tab.id='kuku-category-tab-'+i;tab.setAttribute('aria-controls','kuku-category-panel-'+i);tab.setAttribute('aria-selected',String(active));tab.tabIndex=active?0:-1;
        const panel=panels[i];panel.id='kuku-category-panel-'+i;panel.setAttribute('role','tabpanel');panel.setAttribute('aria-labelledby',tab.id);
        panel.classList.toggle('hidden',!active);panel.hidden=!active;
      });
      if(focus)tabs[index].focus();
    };
    tabs.forEach((tab,i)=>{tab.addEventListener('click',()=>activate(i));tab.addEventListener('keydown',e=>{
      let idx=i; if(['ArrowRight','ArrowDown'].includes(e.key))idx=(i+1)%tabs.length;else if(['ArrowLeft','ArrowUp'].includes(e.key))idx=(i+tabs.length-1)%tabs.length;else if(e.key==='Home')idx=0;else if(e.key==='End')idx=tabs.length-1;else return;
      e.preventDefault();activate(idx,true);
    });});
    activate(0);
  }
  const slides=$$('#kuku-hero-slider .kuku-slide'), dots=$$('#kuku-slider-dots .kuku-dot'), slider=$('#kuku-hero-slider');
  if(slides.length) {
    let index=0, timer=null, userPaused=reducedMotion;
    const update=i=>{index=(i+slides.length)%slides.length;slides.forEach((s,j)=>{s.classList.toggle('hidden',j!==index);s.hidden=j!==index;s.setAttribute('aria-hidden',String(j!==index));if(j===index&&!reducedMotion)s.classList.add('kuku-fade-in')});dots.forEach((dot,j)=>dot.setAttribute('aria-current',String(j===index)));};
    const stop=()=>{if(timer!==null)clearInterval(timer);timer=null};
    const start=()=>{stop();if(!userPaused)timer=setInterval(()=>update(index+1),6000);};
    const step=i=>{update(i);start()};
    $('#kuku-prev-slide')?.addEventListener('click',()=>step(index-1));$('#kuku-next-slide')?.addEventListener('click',()=>step(index+1));dots.forEach((d,j)=>d.addEventListener('click',()=>step(j)));
    const pause=document.createElement('button');pause.type='button';pause.className='kuku-slider-pause';pause.textContent=userPaused?'Play slides':'Pause slides';pause.addEventListener('click',()=>{userPaused=!userPaused;pause.textContent=userPaused?'Play slides':'Pause slides';start()});
    $('#kuku-slider-dots')?.append(pause);
    slider?.addEventListener('pointerenter',stop);slider?.addEventListener('pointerleave',start);
    slider?.addEventListener('focusin',stop);slider?.addEventListener('focusout',start);
    document.addEventListener('visibilitychange',()=>document.hidden?stop():start());
    update(0);start();
  }
  if(!reducedMotion && 'IntersectionObserver' in window) {
    const reveal=$$('[data-reveal]');document.documentElement.classList.add('kuku-motion');
    const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target)}}),{threshold:0.04});
    reveal.forEach(el=>{const delay=Number(el.dataset.delay||0);if(Number.isFinite(delay))el.style.transitionDelay=Math.min(delay,180)+'ms';if(el.getBoundingClientRect().top<innerHeight)el.classList.add('is-visible');else observer.observe(el)});
  }
})();
