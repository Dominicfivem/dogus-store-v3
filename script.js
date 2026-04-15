/* ═══════════════════════════════════════════════════
   DOGUS STORE — Premium Script v1.0
   © 2024 DOGUS STORE — All Rights Reserved
═══════════════════════════════════════════════════ */
;(function(){
'use strict';

/* ── Constants ── */
const DISCORD_URL = 'https://discord.gg/4bvUap8YxH';

/* ── Products Data ── */
const PRODUCTS = [
  { id:1, name:'EUP Clothing Pack v2', category:'clothing', price:'$15', oldPrice:'$25', rating:4.9, reviews:127, emoji:'👕', badges:['HOT','SALE'], desc:'Premium EUP clothing pack with 50+ unique outfits for FiveM servers. High-quality textures and optimized performance.', features:['50+ Unique Outfits','Optimized Textures','EUP Compatible','Easy Installation','Updates Included','Discord Support'] },
  { id:2, name:'MLO Interior Pack', category:'maps', price:'$35', oldPrice:null, rating:5.0, reviews:89, emoji:'🏢', badges:['NEW'], desc:'Luxury MLO interior collection featuring 10 unique buildings with detailed interiors.', features:['10 Unique MLOs','Interior & Exterior','Optimized FPS','Custom Props','No IPL Required','Lifetime Updates'] },
  { id:3, name:'ESX Framework Scripts', category:'scripts', price:'$45', oldPrice:'$60', rating:4.8, reviews:203, emoji:'⚙️', badges:['HOT','SALE'], desc:'Complete ESX script bundle with 30+ premium scripts ready to install.', features:['30+ Scripts Bundle','ESX Compatible','QBCore Support','Anti-Cheat Ready','Encrypted Code','Free Updates'] },
  { id:4, name:'Custom HUD System', category:'ui', price:'$20', oldPrice:null, rating:4.7, reviews:156, emoji:'🎮', badges:['NEW'], desc:'Ultra-smooth custom HUD with minimalist design and advanced features.', features:['Minimalist Design','Performance Optimized','Voice Indicator','Speedometer','Custom Icons','Full Reskin'] },
  { id:5, name:'Vehicle Pack Luxury', category:'vehicles', price:'$30', oldPrice:'$45', rating:4.9, reviews:94, emoji:'🚗', badges:['SALE'], desc:'Luxury vehicle collection featuring 20 premium cars with custom handling.', features:['20 Premium Vehicles','Custom Handling','Realistic Sounds','4K Textures','Extras Included','Stream Ready'] },
  { id:6, name:'Police Department Pack', category:'maps', price:'$40', oldPrice:null, rating:5.0, reviews:67, emoji:'🚔', badges:['HOT'], desc:'Complete police department MLO with detailed interiors and custom props.', features:['Full PD Interior','Locker Room','Garage MLO','Custom Props','FPS Optimized','Easy Setup'] },
  { id:7, name:'QB-Core Job Pack', category:'scripts', price:'$50', oldPrice:'$75', rating:4.8, reviews:178, emoji:'💼', badges:['SALE','HOT'], desc:'5 premium jobs fully configured for QBCore framework.', features:['5 Job Scripts','QB-Core Ready','Phone Integration','Blip System','Boss Menu','Discord Logs'] },
  { id:8, name:'Discord UI Overhaul', category:'ui', price:'$18', oldPrice:null, rating:4.6, reviews:112, emoji:'💬', badges:['NEW'], desc:'Modern Discord-style UI replacement for FiveM servers.', features:['Discord Theme','Chat System','Notification UI','Roleplay Menu','Animated Transitions','Mobile Ready'] },
];

const TESTIMONIALS = [
  { name:'Alex M.', role:'Server Owner', initial:'A', rating:5, text:'Absolutely premium quality. The MLO pack transformed our server completely. Customer support via Discord is instant and professional.' },
  { name:'RainbowRP', role:'Developer', initial:'R', rating:5, text:'The ESX script bundle saved us weeks of development. Everything works out of the box. Best investment for any FiveM server.' },
  { name:'NightCity RP', role:'Community Lead', initial:'N', rating:5, text:'DOGUS STORE is our go-to marketplace. The quality is unmatched and every purchase comes with amazing Discord support.' },
  { name:'Marcus T.', role:'Server Admin', initial:'M', rating:5, text:'The EUP clothing pack is insane. 50+ outfits, all perfectly optimized. No performance issues whatsoever. Highly recommended!' },
  { name:'Elia K.', role:'FiveM Dev', initial:'E', rating:5, text:'Professional service, premium products. The QB-Core job pack was exactly what we needed. Updates are frequent and free!' },
];

/* ── Utility ── */
const $ = (s, ctx=document) => ctx.querySelector(s);
const $$ = (s, ctx=document) => [...ctx.querySelectorAll(s)];
const on = (el,ev,fn) => el && el.addEventListener(ev,fn);

/* ── Cursor ── */
function initCursor(){
  const dot = $('.cursor-dot'), ring = $('.cursor-ring');
  if(!dot||!ring) return;
  let mx=0,my=0,rx=0,ry=0;
  document.addEventListener('mousemove',e=>{
    mx=e.clientX; my=e.clientY;
    dot.style.left=mx+'px'; dot.style.top=my+'px';
  });
  function animRing(){
    rx+=(mx-rx)*0.12; ry+=(my-ry)*0.12;
    ring.style.left=rx+'px'; ring.style.top=ry+'px';
    requestAnimationFrame(animRing);
  }
  animRing();
  $$('a,button,.btn,.product-card,.join-card').forEach(el=>{
    on(el,'mouseenter',()=>ring.classList.add('hovered'));
    on(el,'mouseleave',()=>ring.classList.remove('hovered'));
  });
}

/* ── Particles ── */
function initParticles(){
  const canvas = $('#particles-canvas');
  if(!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H, particles=[];
  function resize(){ W=canvas.width=window.innerWidth; H=canvas.height=window.innerHeight; }
  resize();
  window.addEventListener('resize', resize);
  const PARTICLE_COUNT = 80;
  for(let i=0;i<PARTICLE_COUNT;i++) particles.push({
    x: Math.random()*W,
    y: Math.random()*H,
    r: Math.random()*1.5+0.3,
    vx: (Math.random()-0.5)*0.3,
    vy: (Math.random()-0.5)*0.3,
    a: Math.random()*0.5+0.1,
    hue: Math.random()*40+260
  });
  function draw(){
    ctx.clearRect(0,0,W,H);
    particles.forEach(p=>{
      p.x+=p.vx; p.y+=p.vy;
      if(p.x<0) p.x=W; if(p.x>W) p.x=0;
      if(p.y<0) p.y=H; if(p.y>H) p.y=0;
      ctx.beginPath();
      ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
      ctx.fillStyle=`hsla(${p.hue},100%,70%,${p.a})`;
      ctx.fill();
    });
    // Connections
    for(let i=0;i<particles.length;i++){
      for(let j=i+1;j<particles.length;j++){
        const dx=particles[i].x-particles[j].x;
        const dy=particles[i].y-particles[j].y;
        const d=Math.sqrt(dx*dx+dy*dy);
        if(d<120){
          ctx.beginPath();
          ctx.moveTo(particles[i].x,particles[i].y);
          ctx.lineTo(particles[j].x,particles[j].y);
          ctx.strokeStyle=`rgba(122,0,255,${0.08*(1-d/120)})`;
          ctx.lineWidth=0.5;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(draw);
  }
  draw();
}

/* ── Navbar ── */
function initNavbar(){
  const nav = $('#navbar');
  if(!nav) return;
  window.addEventListener('scroll',()=>{
    nav.classList.toggle('scrolled', window.scrollY>50);
  });
  // Hamburger
  const ham = $('.nav-hamburger'), mobileNav = $('.nav-mobile');
  on(ham,'click',()=>mobileNav && mobileNav.classList.toggle('open'));
  // Active links
  $$('.nav-link').forEach(link=>{
    on(link,'click',function(){
      $$('.nav-link').forEach(l=>l.classList.remove('active'));
      this.classList.add('active');
    });
  });
}

/* ── Search ── */
function initSearch(){
  const overlay = $('#search-overlay');
  const input = $('#search-input');
  const resultsEl = $('#search-results');
  if(!overlay) return;
  on($('#nav-search-btn'),'click',()=>{ overlay.classList.add('open'); input.focus(); });
  on($('#search-close'),'click',()=>overlay.classList.remove('open'));
  on(overlay,'click',e=>{ if(e.target===overlay) overlay.classList.remove('open'); });
  document.addEventListener('keydown',e=>{ if(e.key==='Escape') overlay.classList.remove('open'); });
  on(input,'input',function(){
    const q=this.value.toLowerCase();
    if(!q){ resultsEl.innerHTML=''; return; }
    const hits=PRODUCTS.filter(p=>p.name.toLowerCase().includes(q)||p.category.toLowerCase().includes(q));
    resultsEl.innerHTML=hits.map(p=>`
      <div class="search-result-item" onclick="openProduct(${p.id})">
        <div class="search-result-img">${p.emoji}</div>
        <div>
          <div class="search-result-name">${p.name}</div>
          <div class="search-result-price">${p.price}</div>
        </div>
      </div>
    `).join('')||'<p style="padding:14px 18px;color:var(--clr-muted);font-size:14px;">No products found</p>';
  });
}

/* ── Music Player ── */
function initMusic(){
  const btn = $('#music-btn');
  const panel = $('#volume-panel');
  const slider = $('#volume-slider');
  const audio = $('#bg-music');
  if(!btn||!audio) return;
  let playing=false;
  on(btn,'click',e=>{
    e.stopPropagation();
    panel.classList.toggle('open');
  });
  document.addEventListener('click',()=>panel.classList.remove('open'));
  const toggleBtn = $('#music-toggle');
  on(toggleBtn,'click',e=>{
    e.stopPropagation();
    playing=!playing;
    if(playing){
      audio.volume=0;
      audio.play().catch(()=>{});
      fadeIn(audio,0.4);
      btn.classList.add('playing');
      btn.innerHTML=getMusicIcon(true);
      toggleBtn.textContent='⏸ Pause';
    } else {
      audio.pause();
      btn.classList.remove('playing');
      btn.innerHTML=getMusicIcon(false);
      toggleBtn.textContent='▶ Play';
    }
  });
  on(slider,'input',function(){ audio.volume=this.value/100; });
}

function fadeIn(audio,target){
  let v=0;
  const step=setInterval(()=>{
    v=Math.min(v+0.02,target);
    audio.volume=v;
    if(v>=target) clearInterval(step);
  },50);
}

function getMusicIcon(playing){
  if(playing) return `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></svg>`;
  return `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7L8 5z"/></svg>`;
}

/* ── Reveal on Scroll ── */
function initReveal(){
  const observer = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting){ e.target.classList.add('visible'); observer.unobserve(e.target); }
    });
  },{ threshold:0.12 });
  $$('.reveal').forEach(el=>observer.observe(el));
}

/* ── Animated Counters ── */
function animateCounter(el){
  const target=parseInt(el.dataset.target||el.textContent)||0;
  const suffix=el.dataset.suffix||'';
  const prefix=el.dataset.prefix||'';
  let start=0;
  const dur=2000;
  const step=()=>{
    const progress=Math.min(start/dur,1);
    const ease=1-Math.pow(1-progress,4);
    el.textContent=prefix+Math.floor(ease*target).toLocaleString()+suffix;
    if(progress<1){ start+=16; requestAnimationFrame(step); }
  };
  step();
}

function initCounters(){
  const observer=new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting){
        animateCounter(e.target);
        observer.unobserve(e.target);
      }
    });
  },{threshold:0.5});
  $$('[data-counter]').forEach(el=>observer.observe(el));
}

/* ── Countdown Timer ── */
function initCountdown(){
  const el=$('#countdown-target');
  if(!el) return;
  const end=new Date(Date.now()+3*24*60*60*1000+7*60*60*1000+23*60*1000+45*1000);
  function update(){
    const now=new Date();
    const diff=end-now;
    if(diff<=0){ el.textContent='00:00:00:00'; return; }
    const days=Math.floor(diff/(1000*60*60*24));
    const hrs=Math.floor((diff%(1000*60*60*24))/(1000*60*60));
    const mins=Math.floor((diff%(1000*60*60))/(1000*60));
    const secs=Math.floor((diff%(1000*60))/1000);
    const fmt=n=>String(n).padStart(2,'0');
    $('#cd-days').textContent=fmt(days);
    $('#cd-hrs').textContent=fmt(hrs);
    $('#cd-mins').textContent=fmt(mins);
    $('#cd-secs').textContent=fmt(secs);
  }
  update();
  setInterval(update,1000);
}

/* ── Testimonials Slider ── */
function initTestimonials(){
  const track=$('#testimonials-track');
  if(!track) return;
  let cur=0;
  const dots=$$('.nav-dot');
  const visible=()=>window.innerWidth<=768?1:3;
  function go(idx){
    const max=TESTIMONIALS.length-visible();
    cur=Math.max(0,Math.min(idx,max));
    const card=track.querySelector('.testimonial-card');
    const w=card?(card.offsetWidth+24):0;
    track.style.transform=`translateX(-${cur*w}px)`;
    dots.forEach((d,i)=>d.classList.toggle('active',i===cur));
  }
  dots.forEach((d,i)=>on(d,'click',()=>go(i)));
  // Auto slide
  let auto=setInterval(()=>go((cur+1)%(TESTIMONIALS.length-visible()+1)),4000);
  track.addEventListener('mouseenter',()=>clearInterval(auto));
  track.addEventListener('mouseleave',()=>{ auto=setInterval(()=>go((cur+1)%(TESTIMONIALS.length-visible()+1)),4000); });
  go(0);
}

/* ── Product Modal ── */
window.openProduct = function(id){
  const p=PRODUCTS.find(x=>x.id===id);
  if(!p) return;
  const modal=$('#product-modal');
  if(!modal) return;
  $('#modal-title').textContent=p.name;
  $('#modal-emoji').textContent=p.emoji;
  $('#modal-price').textContent=p.price;
  $('#modal-rating').textContent='⭐'.repeat(p.rating)+` (${p.reviews} reviews)`;
  $('#modal-desc').textContent=p.desc;
  $('#modal-features').innerHTML=p.features.map(f=>`<li>${f}</li>`).join('');
  $('#modal-buy-btn').href=DISCORD_URL;
  modal.parentElement.classList.add('open');
  document.body.classList.add('modal-open');
};

function initModal(){
  const overlay=$('#modal-overlay');
  if(!overlay) return;
  on($('#modal-close'),'click',closeModal);
  on(overlay,'click',e=>{ if(e.target===overlay) closeModal(); });
  document.addEventListener('keydown',e=>{ if(e.key==='Escape') closeModal(); });
}

function closeModal(){
  const overlay=$('#modal-overlay');
  if(overlay){ overlay.classList.remove('open'); document.body.classList.remove('modal-open'); }
}

/* ── Category Filter ── */
function initFilter(){
  $$('.filter-btn').forEach(btn=>{
    on(btn,'click',function(){
      $$('.filter-btn').forEach(b=>b.classList.remove('active'));
      this.classList.add('active');
      const cat=this.dataset.filter;
      $$('.product-card').forEach(card=>{
        const show=cat==='all'||card.dataset.category===cat;
        card.style.display=show?'block':'none';
        if(show) setTimeout(()=>card.style.opacity='1',10);
      });
    });
  });
}

/* ── Sort ── */
function initSort(){
  const sel=$('#sort-select');
  if(!sel) return;
  on(sel,'change',function(){
    const grid=$('#products-grid');
    if(!grid) return;
    const cards=$$('.product-card',grid);
    const sorted=[...cards].sort((a,b)=>{
      const pa=parseFloat(a.dataset.price)||0, pb=parseFloat(b.dataset.price)||0;
      const ra=parseFloat(a.dataset.rating)||0, rb=parseFloat(b.dataset.rating)||0;
      if(this.value==='price-asc') return pa-pb;
      if(this.value==='price-desc') return pb-pa;
      if(this.value==='rating') return rb-ra;
      return 0;
    });
    sorted.forEach(c=>grid.appendChild(c));
  });
}

/* ── Button Ripple ── */
function initRipple(){
  $$('.btn').forEach(btn=>{
    on(btn,'click',function(e){
      const r=document.createElement('span');
      r.className='ripple';
      const rect=this.getBoundingClientRect();
      const s=Math.max(rect.width,rect.height);
      r.style.cssText=`width:${s}px;height:${s}px;left:${e.clientX-rect.left-s/2}px;top:${e.clientY-rect.top-s/2}px`;
      this.appendChild(r);
      setTimeout(()=>r.remove(),700);
    });
  });
}

/* ── Toast ── */
function showToast(icon,text){
  const container=$('.toast-container');
  const t=document.createElement('div');
  t.className='toast';
  t.innerHTML=`<span class="toast-icon">${icon}</span><span class="toast-text">${text}</span><button class="toast-close" onclick="this.parentElement.classList.remove('show')">✕</button>`;
  container.appendChild(t);
  setTimeout(()=>t.classList.add('show'),10);
  setTimeout(()=>{ t.classList.remove('show'); setTimeout(()=>t.remove(),500); },4000);
}

/* ── Section Navigation ── */
function initSectionNav(){
  $$('[data-section]').forEach(link=>{
    on(link,'click',function(e){
      const target=this.dataset.section;
      const el=$('#'+target);
      if(el){ e.preventDefault(); el.scrollIntoView({behavior:'smooth',block:'start'}); }
    });
  });
}

/* ── Dashboard ── */
function initDashboard(){
  $$('.sidebar-item').forEach(item=>{
    on(item,'click',function(){
      $$('.sidebar-item').forEach(i=>i.classList.remove('active'));
      this.classList.add('active');
    });
  });
}

/* ── Support Form ── */
function initSupportForm(){
  const form=$('#support-form');
  if(!form) return;
  on(form,'submit',function(e){
    e.preventDefault();
    showToast('✅','Report submitted! Redirecting to Discord...');
    setTimeout(()=>window.open(DISCORD_URL,'_blank'),1500);
  });
}

/* ── Gallery Slider ── */
function initGallery(){
  $$('.gallery-slider').forEach(slider=>{
    let cur=0;
    const thumbs=$$('.gallery-thumb',slider);
    const emoji=$('.gallery-emoji',slider);
    on($('.gallery-prev',slider),'click',()=>go((cur-1+thumbs.length)%thumbs.length));
    on($('.gallery-next',slider),'click',()=>go((cur+1)%thumbs.length));
    thumbs.forEach((t,i)=>on(t,'click',()=>go(i)));
    function go(idx){
      cur=idx;
      thumbs.forEach((t,i)=>t.classList.toggle('active',i===cur));
      if(emoji) emoji.style.opacity='0';
      setTimeout(()=>{ if(emoji) emoji.style.opacity='1'; },200);
    }
    go(0);
  });
}

/* ── Lightbox ── */
function initLightbox(){
  const lb=$('#lightbox');
  if(!lb) return;
  on($('#lightbox-close'),'click',()=>lb.classList.remove('open'));
  on(lb,'click',e=>{ if(e.target===lb) lb.classList.remove('open'); });
}

window.openLightbox=function(src){
  const lb=$('#lightbox');
  if(!lb) return;
  $('#lightbox-img').src=src;
  lb.classList.add('open');
};

/* ── Parallax Hero ── */
function initParallax(){
  const hero=$('#hero');
  if(!hero) return;
  window.addEventListener('scroll',()=>{
    const y=window.scrollY;
    const grid=$('.hero-grid',hero);
    if(grid) grid.style.transform=`translateY(${y*0.3}px)`;
  },{passive:true});
}

/* ── Smooth Page Sections ── */
function initPageTransition(){
  const overlay=$('.page-transition');
  if(!overlay) return;
  overlay.classList.add('out');
}

/* ── Init All ── */
function init(){
  initCursor();
  initParticles();
  initNavbar();
  initSearch();
  initMusic();
  initReveal();
  initCounters();
  initCountdown();
  initTestimonials();
  initModal();
  initFilter();
  initSort();
  initRipple();
  initSectionNav();
  initDashboard();
  initSupportForm();
  initGallery();
  initLightbox();
  initParallax();
  initPageTransition();

  // Discord buttons
  $$('[data-discord]').forEach(el=>{
    on(el,'click',()=>window.open(DISCORD_URL,'_blank'));
  });

  // Wishlist
  $$('.product-wishlist').forEach(btn=>{
    on(btn,'click',function(e){
      e.stopPropagation();
      this.textContent=this.textContent==='♡'?'♥':'♡';
      showToast('💜','Added to wishlist!');
    });
  });

  // Notify on buy
  $$('[data-buy]').forEach(btn=>{
    on(btn,'click',function(){
      showToast('🛒','Redirecting to Discord store...');
      setTimeout(()=>window.open(DISCORD_URL,'_blank'),1000);
    });
  });

  setTimeout(()=>showToast('👋','Welcome to DOGUS STORE!'),1500);
}

document.readyState==='loading'
  ? document.addEventListener('DOMContentLoaded',init)
  : init();

})();
