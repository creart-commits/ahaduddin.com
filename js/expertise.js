/* Oval path driven by the site's existing GSAP/ScrollTrigger + Lenis. */
(function () {
  'use strict';
  const section = document.querySelector('.v2-expertise');
  if (!section) return;
  const stage = section.querySelector('.v2-expertise-stage');
  const nodes = Array.from(section.querySelectorAll('.v2-expertise-node'));
  const detail = section.querySelector('.v2-expertise-detail');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  let active = 0, lastScrollIndex = 0, tween, animation, rx, ry;
  const state = { progress: 0 };
  function choose(index) {
    if (index === active) return;
    active = index;
    nodes.forEach((node, i) => node.setAttribute('aria-pressed', String(i === index)));
    const data = nodes[index].dataset;
    const headlines = [['Ideas with','a point of view.'],['Better stories.','Better shopping.'],['Interfaces made','to move people.'],['Thoughtful systems.','Built to work.'],['Useful ideas.','Smarter workflows.']];
    const heading = section.querySelector('#expertise-title');
    heading.replaceChildren(document.createTextNode(headlines[index][0]), document.createElement('br'));
    const emphasis = document.createElement('span'); emphasis.textContent = headlines[index][1]; heading.appendChild(emphasis);
    detail.querySelector('.v2-expertise-count').textContent = '0' + (index + 1) + ' / 05';
    detail.querySelector('h3').textContent = data.title;
    detail.querySelector('.v2-expertise-copy').textContent = data.copy;
    detail.querySelector('.v2-expertise-tags').textContent = data.tags;
    detail.querySelector('a').href = data.link;
    if (animation) animation.cancel();
    if (!reduce.matches) animation = detail.animate([{opacity:.3,transform:'translateY(5px)'},{opacity:1,transform:'translateY(0)'}],{duration:300,easing:'ease-out'});
  }
  function measure() {
    rx = stage.clientWidth * (stage.clientWidth <= 780 ? .39 : .4);
    ry = stage.clientHeight / 2 - (stage.clientWidth <= 780 ? 80 : 105);
  }
  function draw(sync) {
    nodes.forEach((node, i) => {
      const angle = -Math.PI / 2 + i * Math.PI * 2 / 5 - state.progress * Math.PI * 2 * .8;
      node.style.transform = 'translate(' + (Math.cos(angle)*rx).toFixed(2) + 'px,' + (Math.sin(angle)*ry).toFixed(2) + 'px)';
    });
    if (sync) {
      const scrollIndex = Math.min(4, Math.round(state.progress * 4));
      if (scrollIndex !== lastScrollIndex) { lastScrollIndex = scrollIndex; choose(scrollIndex); }
    }
  }
  nodes.forEach((node, i) => {
    node.addEventListener('click', () => choose(i));
    node.addEventListener('keydown', event => {
      let next;
      if (event.key === 'ArrowRight') next = (i+1)%nodes.length;
      if (event.key === 'ArrowLeft') next = (i+nodes.length-1)%nodes.length;
      if (event.key === 'Home') next=0;
      if (event.key === 'End') next=nodes.length-1;
      if (next !== undefined) { event.preventDefault(); nodes[next].focus(); choose(next); }
    });
  });
  function setup() {
    if (tween) { tween.scrollTrigger.kill(); tween.kill(); tween=null; }
    measure(); state.progress=0; draw(false);
    if (reduce.matches || !window.gsap || !window.ScrollTrigger) return;
    gsap.registerPlugin(ScrollTrigger);
    tween=gsap.to(state,{progress:1,ease:'none',onUpdate:()=>draw(true),scrollTrigger:{trigger:stage,start:'center center',end:()=>'+='+Math.max(1000,innerHeight*1.5),pin:true,scrub:.35,invalidateOnRefresh:true,onRefresh:()=>{measure();draw(false);}}});
  }
  window.addEventListener('resize',()=>{measure();draw(false);});
  reduce.addEventListener('change',setup);
  setup();
})();
