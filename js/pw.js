(function(){'use strict';
if(typeof PW_DATA==='undefined')return;
var ov=document.querySelector('[data-ov]');
if(!ov)return;
var pn=ov.querySelector('[data-ov-panel]'),bodyEl=ov.querySelector('.pw-ov__body'),info=ov.querySelector('[data-ov-info]'),st=ov.querySelector('[data-ov-stack]'),num=ov.querySelector('[data-ov-n]'),ORDER=Object.keys(PW_DATA),curS=null,busy=false,lastOrigin={x:'50%',y:'50%'};

// Circular click-origin preloader with exact multi-pass ink-stroke SVG animation
var pre=document.createElement('div');
pre.style.cssText='position:fixed;inset:0;z-index:3000;background:#161618;display:grid;place-items:center;pointer-events:none;clip-path:circle(0px at 50% 50%);will-change:clip-path;';
document.body.appendChild(pre);

function runCircularPreloader(name,origin,mid,onReveal,done,alreadyCovered){
  var ox=origin&&origin.x!=null?(origin.x+'px'):'50%';
  var oy=origin&&origin.y!=null?(origin.y+'px'):'50%';
  var word=String(name||'project').toLowerCase().trim();
  var uid='pwW'+Math.floor(Math.random()*1e6);
  pre.innerHTML='<div style="transition:opacity .18s ease,transform .18s ease;will-change:opacity,transform"><svg class="ldr-word-svg" viewBox="0 0 640 120" width="420" height="79" style="width:min(82vw,420px);height:auto;overflow:visible">'
    +'<defs>'
      +'<text id="'+uid+'T" x="320" y="76" text-anchor="middle" font-family="\'Montserrat\', sans-serif" font-size="42" font-weight="600" letter-spacing="-0.02em">'+esc(word)+'<tspan fill="var(--primary)">.</tspan></text>'
      +'<path id="'+uid+'S" pathLength="1000" d="M -80 60 C 60 32, 120 88, 245 58 C 360 30, 410 88, 535 58 C 600 38, 650 78, 720 56"/>'
      +'<mask id="'+uid+'M0" maskUnits="userSpaceOnUse" x="-160" y="0" width="960" height="120"><use href="#'+uid+'S" class="ldr-word-pen"/></mask>'
      +'<mask id="'+uid+'M1" maskUnits="userSpaceOnUse" x="-160" y="0" width="960" height="120"><use href="#'+uid+'S" class="ldr-word-pass p1"/></mask>'
      +'<mask id="'+uid+'M2" maskUnits="userSpaceOnUse" x="-160" y="0" width="960" height="120"><use href="#'+uid+'S" class="ldr-word-pass p2"/></mask>'
      +'<mask id="'+uid+'M3" maskUnits="userSpaceOnUse" x="-160" y="0" width="960" height="120"><use href="#'+uid+'S" class="ldr-word-pass p3"/></mask>'
    +'</defs>'
    +'<use href="#'+uid+'T" fill="#F5F4F2" mask="url(#'+uid+'M0)"/>'
    +'<use href="#'+uid+'T" fill="#f4ff54" mask="url(#'+uid+'M1)"/>'
    +'<use href="#'+uid+'T" fill="#3D63FF" mask="url(#'+uid+'M2)"/>'
    +'<use href="#'+uid+'T" fill="#f4ff54" mask="url(#'+uid+'M3)"/>'
  +'</svg></div>';
  var wordWrap=pre.firstChild;
  pre.style.transition='none';
  if(alreadyCovered){
    pre.style.clipPath='circle(150vmax at '+ox+' '+oy+')';
    document.documentElement.classList.remove('pw-direct-open');
    if(mid)mid();
  }else{
    pre.style.clipPath='circle(0px at '+ox+' '+oy+')';
    void pre.offsetWidth;
    requestAnimationFrame(function(){
      pre.style.transition='clip-path .48s cubic-bezier(.22,1,.36,1)';
      pre.style.clipPath='circle(150vmax at '+ox+' '+oy+')';
    });
    setTimeout(function(){if(mid)mid()},450);
  }
  setTimeout(function(){
    if(wordWrap){wordWrap.style.opacity='0';wordWrap.style.transform='scale(.96)';}
  },860);
  setTimeout(function(){
    pre.style.transition='clip-path .52s cubic-bezier(.76,0,.24,1)';
    pre.style.clipPath='circle(0px at '+ox+' '+oy+')';
  },1060);
  setTimeout(function(){
    if(onReveal)onReveal();
  },1260);
  setTimeout(function(){
    pre.style.transition='none';
    pre.style.clipPath='circle(0px at '+ox+' '+oy+')';
    pre.innerHTML='';
    if(done)done();
  },1590);
}

function esc(s){var d=document.createElement('div');d.textContent=s==null?'':s;return d.innerHTML}
function fact(k,v){return v?'<div class="pw-f"><span>'+k+'</span><b>'+esc(v)+'</b></div>':''}
function block(k,v){return v?'<section class="pw-b"><h3>'+k+'</h3><p>'+esc(v)+'</p></section>':''}
function titleHTML(t){var w=t.split(' ');if(w.length>1){var l=w.pop();return esc(w.join(' '))+' <em>'+esc(l)+'</em>'}return esc(t)}

function fill(s){
  var d=PW_DATA[s],m=d.meta||{};curS=s;
  var detailsHTML='<div class="pw-facts">'+fact('Format',m.format)+fact('Platform',m.platform)+fact('Role',m.role)+fact('Tools',m.tools)+'</div>'
    +'<div>'+block('Overview',m.about)+block('Problem',m.problem)+block('Strategy',m.strategy)+block('What I did',m.whatDid)+'</div>';
  info.innerHTML='<span class="v2-eyebrow">'+esc(d.tags)+'</span><h2>'+titleHTML(d.title)+'</h2><p class="pw-ov__lead">'+esc(d.line)+'</p>'
    +'<button type="button" class="pw-details-toggle" data-pw-toggle aria-expanded="false"><span>See all project details</span><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 6l4 4 4-4"/></svg></button>'
    +'<div class="pw-details" data-pw-details><div class="pw-details-inner">'+detailsHTML+'</div></div>';
  info.classList.remove('is-details-open');
  var tog=info.querySelector('[data-pw-toggle]');
  if(tog){
    tog.addEventListener('click',function(){
      var open=info.classList.toggle('is-details-open');
      tog.setAttribute('aria-expanded',open?'true':'false');
    });
  }
  st.innerHTML='';
  function makeFig(it,idx){
    var f=document.createElement('figure');
    f.innerHTML='<div class="pw-fig"><img alt="" decoding="async"></div><figcaption><b></b><span></span></figcaption>';
    var fig=f.querySelector('.pw-fig');
    if(it.w&&it.h){fig.style.aspectRatio=it.w+' / '+it.h;fig.style.minHeight='0';}
    var im=f.querySelector('img');
    im.loading=idx<3?'eager':'lazy';
    im.src='../'+it.f;im.alt=it.n;im.classList.add('ld');
    im.setAttribute('data-zoomable','');
    im.setAttribute('data-zoom-cap',(d.title||'')+(it.n?' · '+it.n:''));
    f.querySelector('b').textContent=it.n;
    f.querySelector('span').textContent=it.p||'';
    return f;
  }
  var lay=d.layout||'';
  if(lay==='is-2col'&&d.items.length>1){
    st.appendChild(makeFig(d.items[0],0));
    var h=document.createElement('div');h.className='pw-sec-lbl';h.textContent='IS Panels';st.appendChild(h);
    var g=document.createElement('div');g.className='pw-grid-2';
    d.items.slice(1).forEach(function(it,i){g.appendChild(makeFig(it,i+1));});
    st.appendChild(g);
  }else if(lay==='bs-3col'&&d.items.length>2){
    st.appendChild(makeFig(d.items[0],0));
    st.appendChild(makeFig(d.items[1],1));
    var hb=document.createElement('div');hb.className='pw-sec-lbl';hb.textContent='Brand Story Cards';st.appendChild(hb);
    var gb=document.createElement('div');gb.className='pw-grid-3';
    d.items.slice(2).forEach(function(it,i){gb.appendChild(makeFig(it,i+2));});
    st.appendChild(gb);
  }else if(lay==='seamless'){
    var gs=document.createElement('div');gs.className='pw-seamless';
    d.items.forEach(function(it,i){gs.appendChild(makeFig(it,i));});
    st.appendChild(gs);
  }else if(lay==='masonry'){
    var gm=document.createElement('div');gm.className='pw-masonry';
    d.items.forEach(function(it,i){gm.appendChild(makeFig(it,i));});
    st.appendChild(gm);
  }else{
    d.items.forEach(function(it,idx){st.appendChild(makeFig(it,idx));});
  }
  num.textContent=String(ORDER.indexOf(s)+1).padStart(2,'0')+' / '+String(ORDER.length).padStart(2,'0');
  st.scrollTop=0;
  info.scrollTop=0;
  if(bodyEl)bodyEl.scrollTop=0;
}

var pushedOpen=false;
function open(s,origin,alreadyCovered,fromPop){
  if(busy||!PW_DATA[s])return;
  if(origin)lastOrigin=origin;
  busy=true;
  if(!fromPop&&history.pushState){
    if(alreadyCovered){
      pushedOpen=false;
      history.replaceState({pwOpen:s},'',location.href);
    }else{
      pushedOpen=true;
      history.pushState({pwOpen:s},'','?open='+encodeURIComponent(s)+(location.hash||''));
    }
  }
  runCircularPreloader(PW_DATA[s].title,lastOrigin,function(){
    ov.classList.remove('is-closing');
    ov.style.opacity='1';
    pn.style.transition='none';
    pn.style.opacity='1';
    pn.style.transform='scale(1)';
    pn.style.clipPath='none';
    fill(s);
    if(window.gsap){gsap.set(info.querySelectorAll('.v2-eyebrow, h2, .pw-ov__lead, .pw-f > *, .pw-b > *, .pw-kv > div'),{opacity:0,y:14});gsap.set(st.children,{opacity:0,y:12});}
    ov.hidden=false;
    document.documentElement.style.overflow='hidden';
    ov.classList.add('is-in');
  },function(){animateIn();},function(){busy=false;},alreadyCovered);
}

function animateIn(){
  var infoEls=[].slice.call(info.querySelectorAll('.v2-eyebrow, h2, .pw-ov__lead, .pw-f > *, .pw-b > *, .pw-kv > div'));
  var stackEls=[].slice.call(st.children);
  if(window.gsap){
    gsap.killTweensOf(infoEls);
    gsap.killTweensOf(stackEls);
    gsap.fromTo(infoEls,{opacity:0,y:14},{opacity:1,y:0,duration:0.17,stagger:0.022,ease:'power3.out',clearProps:'transform,opacity'});
    gsap.fromTo(stackEls,{opacity:0,y:12},{opacity:1,y:0,duration:0.18,stagger:0.02,ease:'power3.out',clearProps:'transform,opacity'});
  }
}

function close(fromPop){
  if(busy||ov.hidden)return;
  if(!fromPop&&pushedOpen){
    pushedOpen=false;
    history.back();
    return;
  }
  if(!fromPop&&history.replaceState&&location.search.indexOf('open=')!==-1){
    history.replaceState(null,'',location.pathname+(location.hash||''));
  }
  pushedOpen=false;
  busy=true;
  var cb=ov.querySelector('[data-close]');
  var cr=cb?cb.getBoundingClientRect():{left:window.innerWidth*0.1,top:30,width:60,height:36};
  var cx=Math.round(cr.left+cr.width*0.5)+'px';
  var cy=Math.round(cr.top+cr.height*0.5)+'px';
  pn.style.transition='none';
  pn.style.clipPath='circle(150vmax at '+cx+' '+cy+')';
  void pn.offsetWidth;
  requestAnimationFrame(function(){
    pn.style.transition='clip-path .52s cubic-bezier(.22,1,.36,1)';
    pn.style.clipPath='circle(0px at '+cx+' '+cy+')';
  });
  setTimeout(function(){
    ov.classList.remove('is-in','is-closing','is-fadeup','is-fadeup-in');
    ov.hidden=true;
    document.documentElement.style.overflow='';
    pn.style.transition='none';
    pn.style.clipPath='none';
    busy=false;
  },540);
}

function go(dir){
  if(busy)return;
  var i=(ORDER.indexOf(curS)+dir+ORDER.length)%ORDER.length;
  var nextSlug=ORDER[i];
  if(history.replaceState)history.replaceState({pwOpen:nextSlug},'','?open='+encodeURIComponent(nextSlug)+(location.hash||''));
  busy=true;
  ov.classList.remove('is-fadeup','is-fadeup-in');
  fill(nextSlug);
  animateIn();
  setTimeout(function(){busy=false},180);
}

var prog=ov.querySelector('[data-prog]');
function syncProg(el){
  if(!prog||!el)return;
  var m=el.scrollHeight-el.clientHeight;
  prog.style.width=(m>0?el.scrollTop/m*100:0)+'%';
}
st.addEventListener('scroll',function(){syncProg(st);},{passive:true});
if(bodyEl)bodyEl.addEventListener('scroll',function(){syncProg(bodyEl);},{passive:true});

document.addEventListener('click',function(e){
  var a=e.target.closest('a.v2-proj[href*="../work/"]');
  if(a&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey){
    var m=a.getAttribute('href').match(/\.\.\/work\/([a-z0-9-]+)\//);
    if(m&&m[1]!=='ai-all-images'&&PW_DATA[m[1]]){
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      open(m[1],{x:Math.round(e.clientX),y:Math.round(e.clientY)});
      return;
    }
  }
  if(e.target.closest('[data-close]')){e.preventDefault();e.stopPropagation();close();}
  else if(e.target.closest('[data-next]')){e.preventDefault();e.stopPropagation();go(1);}
  else if(e.target.closest('[data-prev]')){e.preventDefault();e.stopPropagation();go(-1);}
},true);

addEventListener('popstate',function(e){
  var stOpen=e.state&&e.state.pwOpen;
  if(!ov.hidden&&!stOpen){
    pushedOpen=false;
    close(true);
  }else if(ov.hidden&&stOpen&&PW_DATA[stOpen]){
    pushedOpen=true;
    open(stOpen,null,false,true);
  }
});

addEventListener('keydown',function(e){
  if(ov.hidden)return;
  if(e.key==='Escape')close();
  else if(e.key==='ArrowRight')go(1);
  else if(e.key==='ArrowLeft')go(-1);
});

try{
  var qOpen=new URLSearchParams(location.search).get('open');
  if(qOpen&&PW_DATA[qOpen]){
    var qBtn=null;
    var qLink=document.querySelector('a.v2-proj[href*="../work/'+qOpen+'/"]');
    if(qLink){
      var qPanel=qLink.closest('[data-tab-panel]');
      if(qPanel)qBtn=document.querySelector('[data-tab-btn="'+qPanel.getAttribute('data-tab-panel')+'"]');
    }
    if(qBtn)qBtn.click();
    var wx=parseInt(document.documentElement.style.getPropertyValue('--wipe-x'),10);
    var wy=parseInt(document.documentElement.style.getPropertyValue('--wipe-y'),10);
    var orig={x:isNaN(wx)?Math.round(window.innerWidth/2):wx,y:isNaN(wy)?Math.round(window.innerHeight/2):wy};
    open(qOpen,orig,document.documentElement.classList.contains('pw-direct-open'));
  }
}catch(_){}
})();

(function(){
  var h=document.querySelector('[data-wk-heading]');
  if(!h)return;
  var titles={
    'tab-all':'Some of my<br>Selected Work',
    'tab-01':'Some of my recent<br>Amazon Projects',
    'tab-02':'Some of my recent<br>AI &amp; Automation Tools',
    'tab-03':'Some of my recent<br>Branding &amp; Web Projects',
    'tab-04':'Some of my<br>Pre-AI Archive',
    'tab-05':'Some of my recent<br>AI Generation Work'
  };
  function sync(id){if(titles[id])h.innerHTML=titles[id];}
  document.addEventListener('click',function(e){
    var b=e.target.closest('[data-tab-btn]');
    if(b)sync(b.getAttribute('data-tab-btn'));
  });
  var hash=location.hash.replace('#','');
  if(titles[hash])sync(hash);
})();


