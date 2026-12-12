function amUsesIPhoneSafariEdges() {
  const ua = navigator.userAgent;
  return /iPhone/.test(ua) && /Version\/[\d.]+.*Safari\//.test(ua) &&
    !/CriOS|FxiOS|EdgiOS|OPiOS/.test(ua);
}

function amCreateSafariToolbarEdge(attribute, side) {
  const edge = document.createElement('div');
  edge.setAttribute(attribute, side);
  edge.setAttribute('aria-hidden', 'true');
  return edge;
}

(()=>{var Se={soft:"0.17,0.84,0.44,1",out:"0.25,1,0.5,1",inOut:"0.65,0,0.35,1"},q={reveal:1.109,hover:.685,hoverBtn:.5,step:.1,wordStep:.04},ze={duration:.947,easing:e=>e===1?1:1-Math.pow(2,-11.18*e)},Le={hideOffset:0,shift:100,dur:1},H={shift:100,fade:.42,linksAt:.1,close:.45,leaveDelay:150},ue={open:.685,textFrom:101,foldAt:.15},Y={viewport:.75,lineShift:101},He={count:1,hold:.2,out:.5,dissolve:.5,maxWait:3e3},Ae={cover:.5,segStagger:.004},V={scaleFrom:1.1,scaleDur:2.4,fadeNoVeil:.685,textAfterNoVeil:.555,textAfterVeil:.5,navDelay:.15,parallax:20},Xe={speed:.2,room:20},Ye={grow:.375,secondary:.3},Ce={speedNorm:3e3,shift:.12,deadZone:.05},U=1.7,R={minWidth:1280,slots:[{r:-3,x:-1e3*U,y:-630*U,s:.5,rot:0,o:0},{r:-2,x:-726*U,y:-490*U,s:.5,rot:0,o:0},{r:-1,x:-400*U,y:-280*U,s:.75,rot:0,o:1},{r:0,x:0,y:0,s:1,rot:0,o:1},{r:1,x:400*U,y:280*U,s:.75,rot:0,o:1},{r:2,x:726*U,y:490*U,s:.5,rot:0,o:1},{r:3,x:1e3*U,y:630*U,s:.5,rot:0,o:1}],scale:{in:{min:.6,at1:.8},out:{min:.4,at1:.67},edgeAt:2,photoMin:.92},depth:{maxDeg:10,fullAt:1.2,perspective:1400},early:1,intro:1,introFrom:1.8,exit:1.6,tiltSpeed:2600,tiltCurve:1.6,tiltNear:2.5,tiltFar:3.5,tiltSnap:.6,follow:.93,speedSmooth:.8,textIn:{from:.5,dur:.6},textOut:{at:-.2,dur:.3},snap:{idle:80,threshold:.4,dur:1,minPos:-.4,unlock:1200}},N={overlay:.42,card:1,scaleFrom:.85,clipFrom:{top:10,right:12,bottom:6,left:12},clipDur:1.4,contentAt:.16,step:.05,lineDur:.9,close:.5,closeItems:.4,closeItemsEase:"power2.in",closeStep:.03,closeCardAt:.15,scaleTo:.9,clipTo:.6,closeEase:"power3.in"},re={travel:1/3,fullAt:.5,ease:"am-soft",enterEnd:"30%",follow:.12},Ve={start:"center 55%",fill:.5},ie={flickMs:180,settle:.6,clickGuard:5,wheelGap:200},k=(e,t)=>(t||document).querySelector(e),O=(e,t)=>Array.prototype.slice.call((t||document).querySelectorAll(e)),me=e=>new Promise(t=>setTimeout(t,e)),Pe=window.matchMedia("(min-width: 1280px) and (hover: hover) and (pointer: fine)"),pe=new Set,$=e=>document.documentElement.classList.contains("am-desktop-hover")&&e?.pointerType!=="touch";Pe.addEventListener("change",()=>{$()||pe.forEach(e=>e())});function Te(e,t,a){let r=()=>{pe.delete(r)&&a()};e.addEventListener("pointerenter",n=>{!$(n)||pe.has(r)||(pe.add(r),t())}),e.addEventListener("pointerleave",r),e.addEventListener("pointercancel",r)}var j=document.documentElement,St=()=>parseFloat(getComputedStyle(j).fontSize)/16;function _(e,t){try{return t()}catch(a){console.error("[alta-mare] "+e,a)}}function oe(e,t){try{if(t===void 0)return sessionStorage.getItem(e);t===null?sessionStorage.removeItem(e):sessionStorage.setItem(e,t)}catch{return null}}function Lt({stopped:e}){let t=new window.Lenis({duration:ze.duration,easing:ze.easing,smoothWheel:!0,syncTouch:!1});return t.on("scroll",window.ScrollTrigger.update),window.gsap.ticker.add(a=>t.raf(a*1e3)),window.gsap.ticker.lagSmoothing(0),e&&t.stop(),t}function At(){let e=k("[data-header]");if(!e)return;let t=k(".am-header-row",e),a=()=>t?t.offsetTop+t.offsetHeight/2:e.offsetHeight/2;O("[data-header-theme]").forEach(r=>{let n=o=>{if(!o.isActive)return;let i=r.getAttribute("data-header-theme")==="dark";e.classList.toggle("is-dark",i),e.classList.toggle("is-light",!i)};window.ScrollTrigger.create({trigger:r,start:()=>"top top+="+a(),end:()=>"bottom top+="+a(),onToggle:n,onRefresh:n})})}function Ct(e){let t=k("[data-wake]");if(!t)return;let a=k("[data-wake-left]",t),r=k("[data-wake-right]",t);if(!a||!r||getComputedStyle(r).display==="none")return;let n=window.gsap,o=n.quickTo(a,"scaleX",{duration:q.reveal,ease:"am-soft"}),i=n.quickTo(r,"x",{duration:q.reveal,ease:"am-soft"});n.ticker.add(()=>{let s=n.utils.clamp(-1,1,(e.velocity||0)*60/Ce.speedNorm);Math.abs(s)<Ce.deadZone&&(s=0);let c=s*Ce.shift*t.offsetWidth;o(1+c/(a.offsetWidth||1)),i(c)})}function Pt() {
  const header = k('[data-header]');
  const marker = k('[data-header-hide-at]');
  if (!header || !marker) return;

  const gsap = window.gsap;
  const rows = O(':scope > :not([data-wake])', header);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const menu = k('[data-adaptive-menu]');
  let holdsToggleFocus = false;

  const applyVisibility = (hide, immediate = false) => {
    const hidden = Boolean(hide) && !menu?.hasAttribute('data-ui-open') && !holdsToggleFocus;
    if (!immediate && header.classList.contains('is-hidden') === hidden && header.inert === hidden) return;
    header.classList.toggle('is-hidden', hidden);
    header.inert = hidden;
    if (hidden) document.dispatchEvent(new CustomEvent('am-header-hide'));
    const duration = immediate || reduce.matches ? 0 : Le.dur;
    gsap.to(rows, { y: hidden ? -Le.shift : 0, duration, ease: 'am-in-out', overwrite: 'auto' });
    gsap.to(rows, { autoAlpha: hidden ? 0 : 1, duration, ease: hidden ? 'power1.in' : 'power1.out', overwrite: 'auto' });
  };

  const trigger = window.ScrollTrigger.create({
    trigger: marker,
    start: () => 'top bottom-=' + Le.hideOffset,
    onToggle: self => applyVisibility(self.isActive),
  });

  document.addEventListener('am-adaptive-menu-state', event => {
    // The shared header contains the visible Close button and must survive rotation.
    holdsToggleFocus = !event.detail && trigger.isActive &&
      !!document.activeElement?.matches('[data-menu-open]');
    applyVisibility(trigger.isActive, event.detail);
  });
  header.addEventListener('focusout', event => {
    if (!holdsToggleFocus || !event.target.matches('[data-menu-open]')) return;
    holdsToggleFocus = false;
    applyVisibility(trigger.isActive);
  });
}function Tt(e){let t=k("[data-header]");O("[data-scroll-to]").forEach(a=>{a.addEventListener("click",r=>{r.preventDefault(),e.scrollTo(a.getAttribute("data-scroll-to"),{offset:-(t?t.offsetHeight:0),duration:1.4})})})}function De(e){let t=(k(".roll-line, .am-ui-roll-line",e)||e).textContent.trim(),a=e.getAttribute("data-roll-text")||t,r=(d,l)=>{let v=document.createElement("span");return v.className=d,l!=null&&(v.textContent=l),v},n=r("roll"),o=r("roll-stack"),i=r("roll-line",t),s=r("roll-line",a),c=document.createElement("i");s.setAttribute("aria-hidden","true"),c.className="roll-ul";let u=r("roll-at");return u.append(c),s.append(u),o.append(i,s),n.append(o),e.replaceChildren(n),{stack:o,ul:c}}var $e=new WeakMap;function fe(e,t,a=!0){let r=$e.get(e);if(!r)return;k(":scope > .roll",r)||De(r);let n={stack:k(".roll-stack",r),ul:k(".roll-ul",r)},o=window.gsap;if(t){if(o.to(n.stack,{yPercent:-50,duration:q.hover,ease:"am-soft",overwrite:!0}),a){let i=k(".roll",r).getBoundingClientRect(),s=n.ul.getBoundingClientRect(),c=s.top>=i.bottom||s.bottom<=i.top,u=o.utils.clamp(0,1,-Number(o.getProperty(n.stack,"yPercent"))/50);c&&o.set(n.ul,{scaleX:0,overwrite:!0});let d=c?.45*(1-u):0;o.to(n.ul,{scaleX:1,force3D:!1,duration:q.hover+q.hoverBtn-.45,delay:d,ease:"am-in-out",overwrite:!0})}}else o.to(n.ul,{scaleX:0,force3D:!1,duration:.12,ease:"sine.inOut",overwrite:!0}),o.to(n.stack,{yPercent:0,duration:q.hover,ease:a?"sine.inOut":"am-soft",overwrite:!0})}function ee(e=document){let t=window.gsap;
if (e === document) {
  const title = k('[data-cookie-native][data-cookie-consent] .am-cookie-privacy-term');
  if (title && !title.hasAttribute('data-roll')) {
    const link = title.closest('a[href]');
    if (link && !link.hasAttribute('aria-label') && !link.hasAttribute('aria-labelledby')) {
      link.setAttribute('aria-label', link.textContent.trim());
    }
    title.setAttribute('data-roll', '');
  }
}
O("[data-roll]",e).forEach(a=>{if(a.querySelector(":scope > .roll")||De(a),a.closest("[data-btn]"))return;let r=a.getAttribute("data-roll-hover"),n=a.hasAttribute("data-roll-manual")?a:r&&a.closest(r)||a.closest("a")||a;$e.set(n,a),!(!$()||n._amRollHover||a.hasAttribute("data-roll-manual"))&&(n._amRollHover=!0,Te(n,()=>fe(n,!0),()=>{n.getAttribute("aria-expanded")!=="true"&&fe(n,!1)}))})}function se(e,{words:t=!0,shared:a=!1,alignRows:r=!1,neutralizeOffsets:n=!1,resizeBounds}={}){let o=[...e.childNodes];if(o.some(f=>f.nodeType!==Node.TEXT_NODE&&f.nodeType!==Node.COMMENT_NODE&&f.nodeName!=="BR"))return null;let i=o.filter(f=>f.nodeType===Node.TEXT_NODE).flatMap(f=>[...f.data.matchAll(/\S+/g)].map(L=>({node:f,word:L}))),s=getComputedStyle(e),c=e.getBoundingClientRect(),u=parseFloat(s.lineHeight);if(!c.width||!Number.isFinite(u))return null;let d=document.createRange(),l=new Map,v=[],E=r?[]:null,x=document.createElement("span");x.className="am-article-word-overlay",x.setAttribute("aria-hidden","true"),x.style.color=s.color,a&&(x.style.cssText+=";position:absolute;inset:0;pointer-events:none;user-select:none");let T;for(let{node:f,word:L}of i){d.setStart(f,L.index),d.setEnd(f,L.index+L[0].length);let h=d.getClientRects();if(h.length!==1)return null;let y=h[0];T=T??y.top;let S=y.top-T,b=l.get(S);if(!b){let M=document.createElement("span");M.className="am-article-word-mask",M.style.top=S+"px",M.style.height=u+"px",a&&(M.style.cssText+=";position:absolute;inset-inline:0;overflow:clip;overflow-clip-margin:.12em"),b=document.createElement("span"),t?b=M:(b.className="am-line",b.style.cssText="display:block;position:relative;height:100%",M.append(b),v.push(b)),l.set(S,b),x.append(M),E&&E.push({mask:M,top:S,originalTop:y.top})}let m=document.createElement("span");m.className="am-article-word",m.style.left=y.left-c.left+"px",m.textContent=L[0],a&&(m.style.cssText+=";position:absolute;top:0;text-indent:0;white-space:pre"),b.append(m),t&&v.push(m)}if(!v.length)return null;let w=e.style.color,C=e.style.position,g=n&&s.position==="static"?["top","right","bottom","left"].map(f=>[f,e.style.getPropertyValue(f),e.style.getPropertyPriority(f)]):[];function A(){x.isConnected&&(x.remove(),e.style.color=w,e.style.position=C,g.forEach(([f,L,h])=>e.style.setProperty(f,L,h)),window.removeEventListener("resize",P))}let p=[s.fontSize,s.lineHeight,s.letterSpacing,s.fontVariationSettings],initialBounds=resizeBounds?.()??c;function P(){let f=resizeBounds?.()??e.getBoundingClientRect(),L=getComputedStyle(e),h=[L.fontSize,L.lineHeight,L.letterSpacing,L.fontVariationSettings];(Math.abs(f.width-initialBounds.width)>.5||Math.abs(f.height-initialBounds.height)>.5||h.some((y,S)=>y!==p[S]))&&A()}if(e.style.color="transparent",s.position==="static"&&(e.style.position="relative"),g.forEach(([f])=>e.style.setProperty(f,"auto")),e.append(x),E){let f=E.map(({mask:L,top:h,originalTop:y})=>(d.selectNodeContents(L.querySelector(".am-article-word")),h+y-d.getBoundingClientRect().top));E.forEach(({mask:L},h)=>{L.style.top=f[h]+"px"})}return window.gsap.set(v,{yPercent:Y.lineShift,opacity:0}),window.addEventListener("resize",P),{el:e,kind:"lines",targets:v,words:t,hideParked:!0,split:{revert:A}}}var Ke="(max-width: 1279px)",Ue=()=>window.matchMedia("(max-width: 767px)").matches?`top ${Y.viewport*100}%`:"top 85%";function Dt() {
  const gsap = window.gsap;
  O('[data-numbers]').forEach(section => {
    const bands = O('[data-numbers-band]', section);
    const fills = O('[data-numbers-fill]', section);
    const tail = k('[data-numbers-tail]', section);
    const anchor = k('[data-numbers-anchor]', section)
      || bands.slice().reverse().find(band => !band.hasAttribute('data-numbers-tail')) || bands[0];
    bands.forEach(band => {
      gsap.set(band, { '--am-line': 0 });
      window.ScrollTrigger.create({
        trigger: band,
        start: Ue,
        once: true,
        onEnter: () => gsap.to(band, { '--am-line': 1, duration: N.lineDur, ease: 'am-soft' }),
      });
    });
    if (!fills.length || !anchor || !bands.length) return;
    gsap.matchMedia().add({ adaptive: Ke, desktop: '(min-width: 1280px)' }, () => {
      let covered = false;
      const syncBackground = ({ progress }) => {
        const next = progress === 1;
        if (next === covered) return;
        covered = next;
        section.toggleAttribute('data-am-numbers-covered', covered);
      };
      const measureBackground = trigger => {
        const top = bands[0].getBoundingClientRect().top - section.getBoundingClientRect().top;
        section.style.setProperty('--am-numbers-bands-top', top + 'px');
        syncBackground(trigger);
      };
      gsap.fromTo(fills, { y: 0, yPercent: 100 }, {
        y: 0,
        yPercent: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: tail || anchor,
          start: Ve.start,
          end: () => '+=' + window.innerHeight * Ve.fill,
          scrub: true,
          invalidateOnRefresh: true,
          onUpdate: syncBackground,
          onRefresh: measureBackground,
        },
      });
      return () => {
        section.removeAttribute('data-am-numbers-covered');
        section.style.removeProperty('--am-numbers-bands-top');
      };
    });
  });
}
function he(){let e=window.gsap;O("[data-dropdown]").forEach(t=>{if(t._amDropdown)return;let a=k("[aria-haspopup]",t),r=k("[data-dropdown-panel]",t);if(!a||!r)return;t._amDropdown=!0;let n=a.firstElementChild,o=k(".am-work-count",a),i=matchMedia("(prefers-reduced-motion: reduce)"),s=()=>O('[role="option"]',r),c=()=>s().filter(S=>!S.hidden),u=S=>S.map(b=>b.firstElementChild).filter(Boolean),d=!1,l=!1,v=!1,E=null,x=n?.textContent,T=o?.textContent,w,C=[],g=()=>{C.forEach(S=>S.kill()),C=[]};e.set(r,{height:0,opacity:0}),e.set(u(s()),{yPercent:ue.textFrom}),e.set(s(),{"--am-line":0});let A=S=>S.getAttribute("aria-selected")==="true",p=()=>s().some(S=>S.hidden!==A(S));function P(){let S=n?.textContent,b=o?.textContent;if(!(S===x&&b===T)){if(x=S,T=b,w?.kill(),i.matches||!n||!o){n&&o&&(e.set(n,{clearProps:"opacity,transform"}),e.set(o,{clearProps:"opacity"}));return}w=e.timeline({delay:.025}).fromTo(n,{opacity:0,y:4},{opacity:1,y:0,duration:.17,ease:"sine.inOut",clearProps:"opacity,transform"},0).fromTo(o,{opacity:0},{opacity:1,duration:.17,ease:"sine.inOut",clearProps:"opacity"},0)}}function f(){g(),l=!1,s().forEach(ne=>{ne.hidden=A(ne)});let S=c(),b=r.getBoundingClientRect().height;const m=t.matches(".am-work-filter"),M=m?i.matches?0:.3:ue.open,D=m?M:q.reveal,I=m?M:N.lineDur,F=m?M:q.hover,B=m?0:H.linksAt,z=m?i.matches?0:.035:q.step;e.set(r,{height:"auto"});let X=r.getBoundingClientRect().height;e.set(r,{height:b}),C.push(e.to(r,{height:X,opacity:1,duration:M,ease:"am-soft",onComplete:()=>e.set(r,{height:"auto"})}),e.to(a,{"--am-chevron":"180deg",duration:F,ease:"am-soft"}),e.to(u(S),{yPercent:0,duration:D,ease:"am-soft",stagger:z,delay:B}),e.to(S,{"--am-line":1,duration:I,ease:"am-soft",stagger:z,delay:B}))}function L(){!v||l||E||(v=!1,f())}function h(S){if(S===d)return;if(d=S,S){E||l&&p()?v=!0:f();return}if(v){v=!1;return}g(),l=!0;let b=c(),m=!!E,M=m?i.matches?0:.3:H.close,D=m?M*.6:N.closeItems,I=m?M*.4/Math.max(1,b.length-1):N.closeStep;C.push(e.to(u(b),{yPercent:ue.textFrom,duration:D,ease:N.closeItemsEase,stagger:I}),e.to(b,{"--am-line":0,duration:D,ease:N.closeItemsEase,stagger:I}),e.to(a,{"--am-chevron":"0deg",duration:M,ease:"am-soft"}),e.to(r,{height:0,opacity:0,duration:M,ease:"am-in-out",delay:m?0:ue.foldAt,onComplete:()=>{l=!1,L()}}))}r.addEventListener("click",S=>{let b=S.target.closest('[role="option"]');!b||A(b)||(E=b,!(i.matches||!n||!o)&&(w?.kill(),w=e.timeline({delay:.1}).to(n,{opacity:0,y:-4,duration:.16,ease:"am-in-out"},0).to(o,{opacity:0,duration:.16,ease:"am-in-out"},0)))},!0);let y=new MutationObserver(()=>{h(a.getAttribute("aria-expanded")==="true"),E&&A(E)&&(E=null),P(),L()});y.observe(a,{attributes:!0,attributeFilter:["aria-expanded"]}),y.observe(r,{subtree:!0,attributes:!0,attributeFilter:["aria-selected"]}),n&&y.observe(n,{childList:!0}),o&&y.observe(o,{childList:!0}),h(a.getAttribute("aria-expanded")==="true"),t.addEventListener("keydown",S=>{if(!["ArrowDown","ArrowUp","Home","End"].includes(S.key))return;S.preventDefault(),S.stopImmediatePropagation(),d||(a.click(),h(!0));let b=c();if(v||!b.length)return;let m=b.indexOf(document.activeElement),M=S.key==="ArrowDown"?1:-1,D=S.key==="Home"?0:S.key==="End"?b.length-1:m<0?M>0?0:b.length-1:(m+M+b.length)%b.length;b[D].focus({preventScroll:!0})},!0)})}var W=()=>window.gsap,ge=`top ${Y.viewport*100}%`,Ze="h1,h2,h3,h4,h5,h6",qt=':is(h1,h2,h3,h4,h5,h6)[data-anim="lines"]',Je='[data-numbers-band] [data-anim="lines"]',Qe='a, button, input, select, textarea, [tabindex], [data-roll], [role="button"]',qe=[],te=new Map,Ge=!1,et=!1;function Ot(){if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;let e=k('#services[data-module="services-scene"]'),t=k("#how-we-work"),a=(r,n,o,i)=>{if(!r)return;let s=k(n,r),c=o.map(d=>k(d,r)).filter(Boolean),u=i&&k(i,r);!s||!c.length||(W().set([u,...c].filter(Boolean),{autoAlpha:0}),u||(s.style.visibility="hidden"),qe.push({section:r,lead:s,body:o,introLayer:u}))};O("#works, .section_projects").forEach(r=>a(r,".am-home-projects-caption",[".am-work-filter",":scope > .w-dyn-list"],".am-home-projects-intro")),a(e,".am-home-services-title",[".w-dyn-list:has([data-scene-track])"]),a(t,".am-pilot-process-title",[".am-pilot-process-details",".am-pilot-timeline-caption",".am-pilot-process-timeline"])}function tt(e,t,a){t.forEach((r,n)=>{let o=a+n*q.step;if(r.matches('[data-anim="lines"]'))e.call(()=>ye(r,ge,()=>{W().set(r,{clearProps:"opacity,visibility"}),Z(W().timeline(),K(r),0)}),[],o);else if(r.matches(".am-work-filter")&&k("[aria-haspopup]",r)){let i=k("[aria-haspopup]",r);e.set(r,{clearProps:"opacity,visibility"},o),e.fromTo(i,{yPercent:Y.lineShift,clipPath:"inset(0 -28px var(--am-filter-entry-clip) -3px)","--am-filter-entry-clip":"100%"},{yPercent:0,"--am-filter-entry-clip":"0%",duration:q.reveal,ease:"am-soft",clearProps:"transform,clipPath,--am-filter-entry-clip"},o)}else e.to(r,{autoAlpha:1,duration:q.reveal,ease:"am-soft",clearProps:"opacity,visibility"},o)})}function Rt(e,t){if(k(".am-work-filter",e))return t();let a=()=>{r.disconnect(),window.clearTimeout(n),t()},r=new MutationObserver(()=>{k(".am-work-filter",e)&&a()});r.observe(e,{childList:!0});let n=window.setTimeout(a,450)}function at(e,t,a,r,n,passedSection){const o=()=>{let i=t();W().set(i,{autoAlpha:0});let s=W().timeline();r&&s.set(r,{clearProps:"opacity,visibility"},0);let c=e.hasAttribute("data-anim")?K(e):se(e,{words:!1,shared:!0})||K(e,"fade-up");if(Z(s,c,0),r&&!i.some(u=>u.matches(".am-work-filter"))){let u=new Promise(d=>Rt(r,()=>{let l=t();W().set(l,{autoAlpha:0}),d(l)}));s.call(()=>u.then(d=>tt(W().timeline(),d,0)),[],a)}else tt(s,i,a)};if(n){o();return}return ye(e,ge,o,passedSection,()=>{
      const parts=t();
      W().set([r,e,...parts].filter(Boolean),{clearProps:"opacity,visibility"});
      [e,...parts].filter(item=>item.matches('[data-anim="lines"]'))
        .forEach(amRevealPassedText);
      return true;
    })}function _t(){qe.forEach(e=>{if(e.registered)return;e.registered=!0;let{section:t,lead:a,body:r,introLayer:n}=e,o=n||t.id==="how-we-work"?2*q.step:q.step;at(a,()=>(n&&he(),r.map(i=>k(i,t)).filter(Boolean)),o,n,et&&t.id==="works"&&location.hash==="#works",t)})}function nt(e){e.trigger||e.played||e.group.hidden||(e.trigger=at(e.lead,()=>(e.played=!0,e.parts.filter(t=>!t.hidden)),2*q.step))}function It(){let e=k(".section_journal-list [data-journal-list]"),t=k(".section_journal-latest"),a=k(".section_article-related");if(!e&&!t&&!a||matchMedia("(prefers-reduced-motion: reduce)").matches)return;let r=()=>{for(let[i,s]of te)i.isConnected||(s.trigger?.kill(),te.delete(i));let o=[t,a,...Array.from(e?.children||[]).filter(i=>i.matches(".am-journal-group"))].filter(Boolean);for(let i of o){let s=k(":scope > h2",i),c=[...i.children].filter(d=>d!==s&&!d.hidden);if(!s||!c.length)continue;let u=te.get(i);u||(s.setAttribute("data-anim","lines"),s.style.visibility="hidden",u={group:i,lead:s,parts:[]},te.set(i,u)),!u.played&&(W().set(c.filter(d=>!u.parts.includes(d)),{autoAlpha:0}),W().set(u.parts.filter(d=>!c.includes(d)),{clearProps:"opacity,visibility"}),u.parts=c,i.hidden&&u.trigger&&(u.trigger.kill(),u.trigger=null),Ge&&nt(u))}};r();let n=new MutationObserver(r);e&&n.observe(e,{childList:!0}),t&&n.observe(t,{childList:!0,attributes:!0,attributeFilter:["hidden"]}),a&&n.observe(a,{childList:!0})}function rt(e){return e.matches(qt)&&!e.closest("header, footer, [data-popup], .w-richtext, .section_legal-hero, .section_404")&&!e.matches("[data-roll]")&&!e.querySelector("a, button, input, [tabindex], [data-roll]")}function it(e){return e.matches('[data-anim="lines"]')&&!e.matches(Ze)&&!e.closest("header, footer, form, [data-popup], .w-richtext, .section_legal-hero, .section_404, [data-numbers-band]")&&!e.matches(Qe)&&!e.querySelector(Qe+", [data-anim]")}function Oe(e){let t=e.getBoundingClientRect(),a=[t.width,t.height],r=document.createTreeWalker(e,NodeFilter.SHOW_TEXT),n=document.createRange();for(;r.nextNode();){let o=r.currentNode;for(let i of o.data.matchAll(/\S+/g)){n.setStart(o,i.index),n.setEnd(o,i.index+i[0].length);for(let s of n.getClientRects())s.width&&s.height&&a.push(s.left-t.left,s.top-t.top)}}return a}
function useStableErrorTitleFont(title) {
  const fonts = document.fonts;
  if (!fonts) return;
  const { fontFamily } = getComputedStyle(title);
  const familyEnd = fontFamily.indexOf(',');
  if (familyEnd < 0) return;
  const normalizeFamily = family => family.replace(/["']/g, '').trim().toLowerCase();
  const primaryFamily = normalizeFamily(fontFamily.slice(0, familyEnd));
  const faces = [...fonts].filter(face => normalizeFamily(face.family) === primaryFamily);
  if (faces.length && faces.every(face => face.status !== 'loaded')) {
    // Entry has already passed its font deadline. Keep the current fallback for this visit.
    title.style.fontFamily = fontFamily.slice(familyEnd + 1).trim();
  }
}

function prepareErrorTitle(title) {
  const composition = title.closest('.am-error-composition');
  if (!composition) return null;
  const transform = composition.style.getPropertyValue('transform');
  const priority = composition.style.getPropertyPriority('transform');
  // Range rects are in viewport space, but the masks rotate with this parent.
  composition.style.setProperty('transform', 'none', 'important');
  try {
    return se(title, {
      shared: true,
      alignRows: true,
      resizeBounds: () => ({ width: title.offsetWidth, height: title.offsetHeight }),
    });
  } finally {
    if (transform) composition.style.setProperty('transform', transform, priority);
    else composition.style.removeProperty('transform');
  }
}
function K(e,t=e.getAttribute("data-anim"),a=!0,r){e.style.visibility="visible";
if (t === 'lines' && e.matches('.section_404 h1.am-404-title[data-split="words"]')) {
  useStableErrorTitleFont(e);
  if (matchMedia('(prefers-reduced-motion: reduce), (forced-colors: active)').matches) {
    return { el: e, kind: 'static' };
  }
  if (matchMedia('(width < 768px)').matches) {
    const veil = k('[data-veil]');
    const veilStyle = veil && getComputedStyle(veil);
    if (!veilStyle || veilStyle.display === 'none' || veilStyle.visibility === 'hidden' ||
        Number(veilStyle.opacity) < 1) {
      return { el: e, kind: 'static' };
    }
    // Use the real title throughout the reveal. The mask extends past its ink.
    const closed = 'polygon(-25% -25%, 125% -25%, 125% -25%, -25% -25%)';
    const wordCount = e.textContent.trim().split(/\s+/).length;
    W().set(e, { clipPath: closed });
    return { el: e, kind: 'mobile-error-title', wordCount };
  }
  const title = prepareErrorTitle(e);
  if (title) return title;
}
let n=e.matches(Ze),o=e.matches(Je)&&matchMedia(Ke).matches,i=it(e),s=e.closest(".section_project-hero .am-project-facts");if(t==="lines"&&(n||o||i)&&matchMedia("(prefers-reduced-motion: reduce), (forced-colors: active)").matches)return{el:e,kind:"static"};if(t==="lines"&&e.matches('.section_article-hero h1[data-split="words"]'))return se(e)||K(e,"fade-up");if(t==="lines"&&s){let p=se(e,{words:!1,shared:!0,alignRows:!0});if(p)return p}if(t==="fade-up")return W().set(e,{opacity:0,y:16}),{el:e,kind:t};if(t==="line")return W().set(e,{"--am-line":0}),{el:e,kind:t};if(t==="mask"){let p=e.parentNode;return(!p.classList||!p.classList.contains("anim-mask"))&&(p.hasAttribute&&p.hasAttribute("data-anim-mask")||(p=document.createElement("span"),p.className="anim-mask",e.parentNode.insertBefore(p,e),p.appendChild(e))),(r??getComputedStyle(e).display)==="inline"&&(e.style.display="inline-block"),W().set(e,{yPercent:Y.lineShift}),{el:e,kind:t}}let c=e.matches("[data-roll]")?[k(":scope > .roll",e)].filter(Boolean):e.querySelector(".roll")?[...e.children]:[];if(c.length){let p=c.map(P=>{let f=document.createElement("div");return f.style.cssText="display:block;overflow:clip",P.before(f),f.append(P),f});return W().set(c,{yPercent:Y.lineShift}),{el:e,kind:t,targets:c,split:{revert:()=>{W().set(c,{clearProps:"transform"}),p.forEach(P=>P.replaceWith(...P.childNodes))}}}}let u=a?Oe(e):null,d=getComputedStyle(e),l=d.textIndent,v=d.width,E=(n||o||i)&&d.display==="block",x=rt(e)||e.getAttribute("data-split")==="words",T=/^pre/.test(d.whiteSpace),w=window.SplitText.create(e,{type:x?"lines,words":"lines",mask:"lines",linesClass:"am-line",wordsClass:"am-word",reduceWhiteSpace:!T});O("div",e).forEach(p=>{p.style.textIndent="0"}),w.masks&&w.masks[0]&&(w.masks[0].style.textIndent=l,w.lines[0].style.textIndent=l);let C=w;if(E&&w.masks?.length){let p=e.style.getPropertyValue("display"),P=e.style.getPropertyPriority("display");e.style.display="flow-root",C={revert(){w.revert(),e.style.setProperty("display",p,P)}};let f=w.masks[w.masks.length-1],{paddingBottom:L,marginBottom:h}=getComputedStyle(f);parseFloat(L)>0&&parseFloat(h)===0&&(f.style.marginBottom=`-${L}`)}if(u?.[0]){let p=Oe(e);if(x&&Math.abs(p[0]-u[0])>1&&v.endsWith("px")){let P=e.style.getPropertyValue("width"),f=e.style.getPropertyPriority("width"),L=document.documentElement.clientWidth,h=C,y=!1,S=()=>{document.documentElement.clientWidth!==L&&C.revert()};C={revert(){y||(y=!0,window.removeEventListener("resize",S),h.revert(),e.style.setProperty("width",P,f))}},e.style.width=v,p=Oe(e),window.addEventListener("resize",S)}if(p.length!==u.length||p.some((P,f)=>{let L=f>=2&&f%2===0?.25:1;return Math.abs(P-u[f])>L})){if(C.revert(),n||o||i){let P=se(e,{words:x,shared:!0,alignRows:!!s});if(P)return P}return K(e,"fade-up")}}let g=x?w.words:w.lines,A=a||!!e.closest("[data-intro]:not(.am-pilot-hero-content)");return W().set(g,{yPercent:Y.lineShift,...A&&{opacity:0}}),{el:e,kind:t,split:C,targets:g,words:x,hideParked:A}}function Z(e,t,a,r){let n=r?.duration??q.reveal;if(t.kind==="static"){e.set(t.el,{visibility:"visible"},a);return}
if (t.kind === 'mobile-error-title') {
  e.to(t.el, {
    clipPath: 'polygon(-25% -25%, 125% -25%, 125% 125%, -25% 125%)',
    duration: n + (t.wordCount - 1) * q.wordStep,
    ease: 'am-soft',
    clearProps: 'clipPath',
  }, a);
  return;
}
if(t.kind==="fade-up"){e.to(t.el,{opacity:1,y:0,duration:n,ease:"am-soft",clearProps:"transform"},a);return}if(t.kind==="mask"){e.to(t.el,{yPercent:0,duration:n,ease:"am-soft",clearProps:"transform"},a);return}if(t.kind==="line"){e.to(t.el,{"--am-line":1,duration:r?.duration??N.lineDur,ease:"am-soft"},a);return}let o=t.words?q.wordStep:r?.step??q.step;t.hideParked&&e.set(t.targets,{opacity:1,stagger:o},a),e.to(t.targets,{yPercent:0,ease:"am-soft",duration:n,stagger:o,onComplete:()=>{t.split.revert(),(t.el.matches("[data-roll]")||t.el.querySelector("[data-roll]"))&&ee()}},a)}const le=new WeakMap;window.amAnimateDisclosure=function(e,t,a=!1,r=!1){const n=le.get(e),o={height:t?"auto":"0px",opacity:t?"1":"0",transform:t?"none":"translateY(-8px)"};if(r||!e.animate||matchMedia("(prefers-reduced-motion: reduce)").matches){n?.cancel(),le.delete(e),Object.assign(e.style,o),a&&(e.hidden=!t);return}let i={height:"0px",opacity:"0",transform:"translateY(-8px)"};if(!e.hidden&&(!t||n)){const u=getComputedStyle(e);i={height:u.height,opacity:u.opacity,transform:u.transform}}n?.cancel(),e.hidden=!1,Object.assign(e.style,o);const s={...o,height:t?getComputedStyle(e).height:"0px",transform:t?"translateY(0px)":o.transform},c=e.animate([i,s],{duration:380,easing:"cubic-bezier(.25,1,.5,1)",fill:"both"});le.set(e,c),c.onfinish=()=>{le.get(e)===c&&(c.cancel(),le.delete(e),a&&!t&&(e.hidden=!0))}};function Re(){if(document.getElementById("am-enquiry-line-motion"))return;const e=document.createElement("style");e.id="am-enquiry-line-motion",e.textContent="@keyframes am-enquiry-line-open{from{transform:scaleX(0)}to{transform:scaleX(1)}}form[data-am-enquiry=inline] [data-am-form-line=parked]::after{transform:scaleX(0)}form[data-am-enquiry=inline] [data-am-form-line=play]::after{animation:am-enquiry-line-open var(--am-form-line-duration,.6s) cubic-bezier(.17,.84,.44,1) both}@media(prefers-reduced-motion:reduce){form[data-am-enquiry=inline] [data-am-form-line]::after{transform:none;animation:none}}html.js-anim form[data-am-enquiry=inline] [data-am-inline-pending]{visibility:visible;opacity:0}html.js-anim form[data-am-enquiry=inline] [data-am-inline-pending] [data-anim]{visibility:visible}",e.textContent+=`
    @keyframes am-inline-mask-open { from { transform: translateY(${Y.lineShift}%) } to { transform: translateY(0) } }
    form[data-am-enquiry="inline"] [data-am-inline-mask="parked"] { transform: translateY(${Y.lineShift}%) }
    form[data-am-enquiry="inline"] [data-am-inline-mask="play"] {
      animation: am-inline-mask-open var(--am-inline-mask-duration) cubic-bezier(.17,.84,.44,1) both;
    }
    @media (prefers-reduced-motion: reduce) {
      form[data-am-enquiry="inline"] [data-am-inline-mask] { transform: none; animation: none }
    }
  `,document.head.append(e)}function ot(e,t){Re();const a=e.parentElement;if(a&&!a.matches(".anim-mask, [data-anim-mask]")){const r=document.createElement("span");r.className="anim-mask",e.before(r),r.append(e)}return t==="inline"&&(e.style.display="inline-block"),e.style.visibility="visible",e.dataset.amInlineMask="parked",{el:e,kind:"enquiry-mask"}}function st(e,t,a,r){e.style.setProperty("--am-inline-mask-duration",r+"s"),t.call(()=>{e.dataset.amInlineMask="play";const n=o=>{o.target!==e||o.animationName!=="am-inline-mask-open"||(e.removeAttribute("data-am-inline-mask"),e.style.removeProperty("--am-inline-mask-duration"),e.removeEventListener("animationend",n),e.removeEventListener("animationcancel",n))};e.addEventListener("animationend",n),e.addEventListener("animationcancel",n)},[],a)}function lt(e,t,a,r){Re(),e.style.setProperty("--am-form-line-duration",r+"s"),e.dataset.amFormLine="parked",t.call(()=>{e.dataset.amFormLine="play"},[],a)}const amDirectBlockMotion = new WeakMap();
const whatsappLink = 'a:is([href*="//wa.me/"], [href*="whatsapp.com/"])';

function findWhatsAppBlock(scope, selector) {
  const block = scope && k(selector, scope);
  return block && k(whatsappLink, block) ? block : null;
}

function prepareWhatsAppBlock(block) {
  // Shared button enhancement can add animation attributes after startup.
  O('[data-anim], [data-pop], p, small, ' + whatsappLink, block).forEach(item => { item.style.visibility = 'visible'; });
  const existing = amDirectBlockMotion.get(block);
  if (existing) return existing;

  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const initialStyle = { opacity: block.style.opacity, pointerEvents: block.style.pointerEvents };
  let animation;
  let finished = false;

  function finish() {
    if (finished) return;
    finished = true;
    animation?.cancel();
    Object.assign(block.style, initialStyle);
    block.removeEventListener('focusin', finish);
    motion.removeEventListener('change', onMotionChange);
  }

  function onMotionChange() { if (motion.matches) finish(); }

  function play(delay = 0) {
    if (finished || animation) return;
    if (motion.matches || typeof block.animate !== 'function') { finish(); return; }
    animation = block.animate([
      { clipPath: 'inset(0% 0% 100% 0%)', opacity: 1 },
      { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 },
    ], { duration: 550, delay: delay * 1000, easing: 'cubic-bezier(.17,.84,.44,1)', fill: 'both' });
    animation.finished.then(finish, () => {});
  }

  const control = {
    play,
    finish,
    pause() { if (!finished) animation?.pause(); },
    reset() { finish(); amDirectBlockMotion.delete(block); },
  };
  amDirectBlockMotion.set(block, control);
  if (motion.matches || block.contains(document.activeElement)) finish();
  else {
    // Leave the layout box intact until its scroll observer has recorded the entry.
    block.style.opacity = '0';
    block.style.pointerEvents = 'none';
    block.addEventListener('focusin', finish, { once: true });
    motion.addEventListener('change', onMotionChange);
  }
  return control;
}

function installWhatsAppBlockReveal() {
  for (const form of O('form[data-am-enquiry="inline"]')) {
    const panel = form.closest('.am-home-form-panel, .am-contact-form-panel');
    const block = findWhatsAppBlock(panel, ':scope > .am-home-form-direct');
    if (block) prepareWhatsAppBlock(block);
  }
  if (!('MutationObserver' in window)) return;
  const previous = new WeakMap();
  const observe = new MutationObserver(records => {
    for (const panel of new Set(records.map(record => record.target))) {
      const state = panel.getAttribute('data-am-outcome-panel');
      const block = state === 'error' || state === 'success'
        ? findWhatsAppBlock(panel, '[data-am-response="' + state + '"] .am-response-direct')
        : null;
      if (previous.get(panel)?.block === block) continue;
      previous.get(panel)?.control.reset();
      previous.delete(panel);
      if (!block) continue;
      const control = prepareWhatsAppBlock(block);
      previous.set(panel, { block, control });
      control.play(.14);
    }
  });
  O('.am-home-form-panel, .am-contact-form-panel, [data-popup="enquiry"] .am-modal-card').forEach(panel => {
    observe.observe(panel, { attributes: true, attributeFilter: ['data-am-outcome-panel'] });
  });
}

function installInlinePanelReveal(panel, handled, groups) {
  const form = panel.querySelector('form[data-am-enquiry="inline"]');
  if (!form) return;

  const intro = panel.querySelector(':scope > .am-form-content[data-anim-group]');
  const direct = findWhatsAppBlock(panel, ':scope > .am-home-form-direct');
  const directReveal = direct && prepareWhatsAppBlock(direct);
  const fieldSelector = '[data-am-field-row][data-anim="line"]';
  const actionSelector = '.am-ui-submit, input.am-form-submit';
  const submitDuration = .55;
  const submit = form.querySelector('.am-ui-submit') || form.querySelector('input.am-form-submit');
  const entries = [
    ...(intro ? O('[data-anim]', intro) : []),
    ...O(fieldSelector + ', .am-form-consent[data-anim="lines"]', form),
    ...(submit ? [submit] : []),
    ...(direct ? [direct] : []),
  ].map(element => ({
    element,
    field: element.matches(fieldSelector),
    action: element.matches(actionSelector),
    directBlock: element === direct,
    formItem: form.contains(element),
    prepared: element === direct,
  }));
  if (!entries.length) return;
  [intro, form, direct].filter(Boolean).forEach(group => groups.add(group));
  entries.forEach(({ element }) => {
    handled.add(element);
    O('[data-anim]', element).forEach(child => handled.add(child));
  });

  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const duration = .58;
  const step = .055;
  let eligible = -1;
  let next = 0;
  let startAt = 0;
  let frame = 0;
  let finished = false;
  let watcher;
  let nearby;
  let timeline;

  function finish(immediate = false) {
    if (finished) return;
    finished = true;
    cancelAnimationFrame(frame);
    watcher?.disconnect();
    nearby?.disconnect();
    panel.removeEventListener('focusin', onFocus);
    motion.removeEventListener('change', onMotionChange);
    if (immediate) {
      timeline?.progress(1).kill();
      directReveal?.finish();
      entries.forEach(({ element, masks, text, originalActionStyle }) => {
        text?.split?.revert();
        if (text?.kind === 'fade-up') W().set(element, { opacity: 1, clearProps: 'transform' });
        if (originalActionStyle) Object.assign(element.style, originalActionStyle);
        element.style.visibility = 'visible';
        element.removeAttribute('data-am-inline-pending');
        element.removeAttribute('data-am-form-line');
        masks?.forEach(mask => {
          mask.removeAttribute('data-am-inline-mask');
          mask.style.removeProperty('--am-inline-mask-duration');
        });
        O('[data-anim]', element).forEach(child => { if (!text) child.style.visibility = 'visible'; });
      });
    }
    [intro, form, direct].filter(Boolean).forEach(group => group.setAttribute('data-anim-played', ''));
  }

  function onFocus() { finish(true); }
  function onMotionChange() { if (motion.matches) finish(true); }

  function playReadyEntries() {
    if (finished || next > eligible || !entries[next]?.prepared) return;
    timeline ??= W().timeline({ paused: true, onComplete: () => { if (next === entries.length) finish(); } });
    let at = Math.max(timeline.time(), startAt);
    while (next <= eligible && entries[next]?.prepared) {
      const { element, masks, text, originalActionStyle, formItem, directBlock } = entries[next++];
      if (directBlock) {
        // A direct block that enters late can join after the timeline has reached its cue.
        if (at > timeline.time()) timeline.call(() => directReveal.play(), [], at);
        else {
          directReveal.play();
          if (timeline.time() >= timeline.duration()) finish();
        }
        continue;
      }
      timeline.call(() => {
        // A fully clipped trigger has no intersection area. Apply the clip only once it plays.
        if (originalActionStyle) {
          element.style.clipPath = 'inset(0% 0% 100% 0%)';
          element.style.transitionProperty = 'none';
        }
        element.style.visibility = 'visible';
        element.removeAttribute('data-am-inline-pending');
      }, [], at);
      if (masks) {
        masks.forEach(mask => st(mask, timeline, at, duration));
        lt(element, timeline, at, duration);
      } else if (originalActionStyle) {
        timeline.fromTo(element, { yPercent: 100, clipPath: 'inset(0% 0% 100% 0%)' }, {
          yPercent: 0,
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: submitDuration,
          ease: 'am-soft',
          immediateRender: false,
          clearProps: 'transform',
          onComplete: () => Object.assign(element.style, originalActionStyle),
        }, at);
      } else {
        Z(timeline, text, at, formItem ? { duration, step } : undefined);
      }
      at += formItem ? step : q.step;
    }
    startAt = at;
    timeline.play();
  }

  function prepareNextEntry() {
    frame = 0;
    if (finished) return;
    const entry = entries.find(item => !item.prepared);
    if (!entry) return;
    let { element } = entry;
    const { action, field } = entry;
    try {
      const upgraded = element.matches('input.am-form-submit') && element.closest('.am-ui-submit');
      if (upgraded) {
        const index = positions.get(element);
        watcher.unobserve(element);
        element.removeAttribute('data-am-inline-pending');
        entry.element = element = upgraded;
        positions.set(element, index);
        element.setAttribute('data-am-inline-pending', '');
        if (index > eligible) watcher.observe(element);
      }
      if (field) {
        entry.masks = O('[data-anim="mask"]', element);
        const displays = entry.masks.map(mask => getComputedStyle(mask).display);
        entry.masks.forEach((mask, index) => ot(mask, displays[index]));
      } else if (action) {
        entry.originalActionStyle = {
          clipPath: element.style.clipPath,
          transform: element.style.transform,
          transitionProperty: element.style.transitionProperty,
        };
      } else {
        entry.text = K(element);
        element.style.visibility = 'hidden';
      }
      entry.prepared = true;
      playReadyEntries();
      if (entries.some(item => !item.prepared)) frame = requestAnimationFrame(prepareNextEntry);
    } catch (error) {
      console.error('[alta-mare] inline form reveal', error);
      finish(true);
    }
  }

  function beginPreparation() {
    nearby?.disconnect();
    if (!finished && !frame && entries.some(item => !item.prepared)) {
      frame = requestAnimationFrame(prepareNextEntry);
    }
  }

  if (motion.matches || panel.contains(document.activeElement) || !('IntersectionObserver' in window)) {
    finish(true);
    return;
  }
  Re();
  const positions = new Map(entries.map(({ element }, index) => [element, index]));
  watcher = new IntersectionObserver(records => {
    for (const record of records) {
      if (!record.isIntersecting || (record.target !== direct && record.intersectionRatio < .35)) continue;
      eligible = Math.max(eligible, positions.get(record.target));
      watcher.unobserve(record.target);
    }
    if (eligible < next) return;
    beginPreparation();
    playReadyEntries();
  }, { threshold: [0, .35] });
  nearby = new IntersectionObserver(records => {
    if (records.some(record => record.isIntersecting)) beginPreparation();
  }, { rootMargin: '70% 0px' });
  entries.forEach(({ element, formItem, directBlock }) => {
    if (formItem) element.setAttribute('data-am-inline-pending', '');
    else if (!directBlock) element.style.visibility = 'hidden';
    watcher.observe(element);
  });
  nearby.observe(panel);
  panel.addEventListener('focusin', onFocus);
  motion.addEventListener('change', onMotionChange);
}
function ct(e,t,a,r,n){
const inlineForm = 'form[data-am-enquiry="inline"]';
const contactSection = e.matches('.section_contacts');
const contactPanel = e.matches(inlineForm) && e.closest('.am-contact-form-panel');
const contactDirect = contactSection
  ? findWhatsAppBlock(e, '.am-contact-form-panel > .am-home-form-direct')
  : findWhatsAppBlock(contactPanel, ':scope > .am-home-form-direct');
const contactReveal = contactDirect && prepareWhatsAppBlock(contactDirect);
const contactSubmit = contactPanel && (k('.am-ui-submit', e) || k('input.am-form-submit', e));
if (contactSubmit && !contactSubmit.hasAttribute('data-anim')) contactSubmit.setAttribute('data-anim', 'mask');
let o=O("[data-anim]",e).filter(f=>f!==r&&f.parentElement.closest("[data-anim-group]")===e&&!contactDirect?.contains(f));
let i=inlineForm,s=o.map(f=>f.closest(i)),c=o.map((f,L)=>s[L]&&f.dataset.anim==="mask"?getComputedStyle(f).display:void 0);const u=new Map,d=()=>o.map((f,L)=>{const h=s[L]&&f.closest("[data-am-field-row]")||f;return u.has(h)||u.set(h,Math.round(h.getBoundingClientRect().top/8)),u.get(h)}),l=s.some(Boolean)?d():null,v=matchMedia("(max-width:767px) and (hover:none)").matches&&!matchMedia("(prefers-reduced-motion: reduce)").matches;let E=o.map((f,L)=>n?.has(f)?null:s[L]&&f.matches('[data-am-field-row][data-anim="line"]')?(f.style.visibility="visible",{el:f,kind:"enquiry-line"}):v&&s[L]&&f.dataset.anim==="mask"?ot(f,c[L]):K(f,void 0,void 0,c[L])),x=window.matchMedia("(prefers-reduced-motion: reduce)").matches?{duration:0,step:0}:void 0,T=l||d(),w=[...new Set(T)].sort((f,L)=>f-L),C=e.hasAttribute("data-anim-x"),g=o.map(f=>C?Math.round(f.getBoundingClientRect().left/40):0),A=[...new Set(g)].sort((f,L)=>f-L),p=T[s.findIndex(Boolean)],P=w.indexOf(p);
if (contactPanel && contactReveal && !x) {
  const submitIndex = o.indexOf(contactSubmit);
  const submitRow = submitIndex >= 0 ? w.indexOf(T[submitIndex]) : w.length - 1;
  const contactDirectStart = Math.max(0, P)*q.step + (Math.max(0, submitRow-P) + 1)*.06;
  t.call(() => contactReveal.play(), [], a + contactDirectStart);
}
return E.forEach((f,L)=>{if(!f)return;let h=w.indexOf(T[L]),y=s[L],S=(y&&x?P:h)*q.step;const b=y?.closest(".am-home-form-panel"),m=y&&(x||(b?{duration:.58,step:.055}:{duration:.67,step:.06})),M=y&&!x?P*q.step+Math.max(0,h-P)*m.step:S,D=a+M+A.indexOf(g[L])*q.step;if(f.kind==="enquiry-mask"){st(f.el,t,D,m?.duration??q.reveal);return}if(f.kind!=="enquiry-line"){Z(t,f,D,m||void 0);return}x||lt(f.el,t,D,m.duration)}),E.filter(Boolean)}let _e;function dt(e,t){if(!("IntersectionObserver"in window)||matchMedia("(prefers-reduced-motion: reduce)").matches||e.closest("[data-header], [data-intro], [data-popup]"))return()=>{};if(!_e){let v=function(w,C=0){if(d=0,!document.hidden){if(performance.now()-u<s||k("[data-veil].is-on")){E();return}for(;C<w.length;){const{element:g,run:A}=w[C++];if(!(!i.has(g)||!o.get(g)?.has(A))){A();break}}C<w.length&&(d=requestAnimationFrame(()=>v(w,C)))}},E=function(w=s){c||!i.size||(c=window.setTimeout(x,w))},x=function(){if(c=0,d){E();return}const w=s-(performance.now()-u);if(w>0){E(w);return}if(document.hidden)return;if(k("[data-veil].is-on")){E(s);return}const C=[];for(const g of i){const{top:A,bottom:p,left:P,right:f,width:L,height:h}=g.getBoundingClientRect();if(!(Math.min(innerHeight,p)-Math.max(0,A)<Math.min(16,h*.5)||Math.min(innerWidth,f)-Math.max(0,P)<Math.min(8,L*.5)||!L||!h))for(const y of o.get(g))C.push({element:g,run:y})}l.matches&&C.length>1?v(C):C.forEach(({run:g})=>g())};var a=v,r=E,n=x;const o=new Map,i=new Set,s=120;let c=0,u=-1/0,d=0;const l=matchMedia("(pointer:coarse)"),T=new IntersectionObserver(w=>{for(const C of w)o.has(C.target)&&(C.isIntersecting&&C.intersectionRatio>0?i.add(C.target):i.delete(C.target));E()},{threshold:[0,.01]});window.addEventListener("scroll",()=>{u=performance.now(),E()},{passive:!0}),document.addEventListener("visibilitychange",()=>{document.hidden||E()}),_e=(w,C)=>{let g=o.get(w);return g||(o.set(w,g=new Set),T.observe(w)),g.add(C),()=>{!g.delete(C)||g.size||(o.delete(w),i.delete(w),T.unobserve(w))}}}return _e(e,t)}const amHomeTouchCatchup = location.pathname === '/' &&
      matchMedia('(width < 768px) and (hover: none) and (prefers-reduced-motion: no-preference)');
    function amRevealPassedText(element) {
      switch (element.getAttribute('data-anim')) {
        case 'lines':
          element.style.visibility = 'visible';
          break;
        case 'fade-up':
          element.style.visibility = 'visible';
          element.style.opacity = '1';
          break;
        case 'line':
          element.style.visibility = 'visible';
          element.style.setProperty('--am-line', '1');
          break;
        default:
          return false;
      }
      return true;
    }
    function ye(element, start, reveal, passedElement, finishPassed) {
      let trigger;
      let played = false;
      function play(self) {
        if (played) return;
        played = true;
        stopBackup();
        // A whole target that was passed between updates can be ready on return.
        if (self && passedElement && amHomeTouchCatchup.matches &&
            self.progress === 1 && self.direction > 0 &&
            !passedElement.contains(document.activeElement) &&
            passedElement.getBoundingClientRect().bottom <= 0 &&
            finishPassed()) return;
        reveal();
      }
      const stopBackup = dt(element, () => {
        play();
        trigger?.kill();
      });
      trigger = window.ScrollTrigger.create({
        trigger: element, start, once: true, onEnter: play, onKill: stopBackup,
      });
      return trigger;
    }
const ndaGroups = new Map();
function installNdaReveal() {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  for (const group of O(".section_cta > .am-pilot-nda-wrap[data-anim-group]")) {
    const button = k(':scope > a[data-btn][data-popup-open="enquiry"]', group);
    const text = O(":scope > :is(.am-pilot-nda-caption,.am-pilot-nda-title,.am-pilot-nda-note)[data-anim]", group);
    if (!button || !text.length) continue;
    const initialStyle = {
      clipPath: button.style.clipPath,
      pointerEvents: button.style.pointerEvents,
      transform: button.style.transform,
      transitionProperty: button.style.transitionProperty,
    };
    let timeline;
    let trigger;
    let preparationFrame = 0;
    let nextTextIndex = 0;
    let released = false;
    const release = () => {
      if (released) return;
      released = true;
      Object.assign(button.style, initialStyle);
      button.removeEventListener("focus", finish);
      reduce.removeEventListener("change", onMotionChange);
    };
    const finish = () => {
      cancelAnimationFrame(preparationFrame);
      preparationFrame = 0;
      if (timeline) timeline.progress(1, false);
      text.forEach(el => { el.style.visibility = "visible"; });
      group.setAttribute("data-anim-played", "");
      release();
      trigger?.kill();
    };
    const onMotionChange = () => { if (reduce.matches) finish(); };
    const prepareNextText = () => {
      preparationFrame = 0;
      if (released) return;
      if (reduce.matches) {
        finish();
        return;
      }
      const index = nextTextIndex++;
      try {
        Z(timeline, K(text[index]), index * q.step);
      } catch (error) {
        finish();
        console.error("[alta-mare] NDA text reveal", error);
        return;
      }
      if (nextTextIndex < text.length) {
        preparationFrame = requestAnimationFrame(prepareNextText);
        return;
      }
      group.setAttribute("data-anim-played", "");
      // Match the downward translate with the bottom inset to keep the mask edge fixed.
      timeline.fromTo(button, { yPercent: 100, clipPath: "inset(0% 0% 100% 0%)" }, {
        yPercent: 0,
        clipPath: "inset(0% 0% 0% 0%)",
        duration: .55,
        ease: "am-soft",
        immediateRender: false,
        clearProps: "transform",
      }, "-=0.18");
      timeline.play();
    };
    ndaGroups.set(group, () => {
      if (released || trigger) return;
      trigger = ye(group, ge, () => {
        if (released) return;
        timeline = W().timeline({ paused: true, onComplete: release });
        preparationFrame = requestAnimationFrame(prepareNextText);
      });
    });
    if (reduce.matches || button.matches(":focus")) finish();
    else {
      Object.assign(button.style, {
        clipPath: "inset(0% 0% 100% 0%)",
        pointerEvents: "none",
        transitionProperty: "none",
      });
      button.addEventListener("focus", finish, { once: true });
      reduce.addEventListener("change", onMotionChange);
    }
  }
}
function ve(){let e=new Set(qe.flatMap(({lead:t,section:a,body:r})=>[t,...r.map(n=>k(n,a)).filter(n=>n?.matches('[data-anim="lines"]'))]));const inlinePanelGroups = new Set();
O(".am-home-form-panel").forEach(panel => installInlinePanelReveal(panel, e, inlinePanelGroups));
if(Ge=!0,te.forEach(t=>e.add(t.lead)),"IntersectionObserver"in window&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches){let t=new Set;if(O('[data-anim="lines"]').forEach(a=>{e.has(a)||ndaGroups.has(a.closest("[data-anim-group]"))||a.closest("[data-intro]")||!(rt(a)||it(a))||(a.style.visibility="hidden",e.add(a),t.add(a))}),t.size){const a=location.pathname==="/"&&matchMedia("(max-width:767px) and (hover:none)").matches,r=new Set;let n=0;const o=()=>{n=0;for(const d of r)if(r.delete(d),!!t.has(d)){c(d);break}r.size&&(n=requestAnimationFrame(o))};let i,s=new Map,c=d=>{r.delete(d),t.delete(d)&&(s.get(d)?.(),s.delete(d),i?.unobserve(d),Z(W().timeline(),K(d),0),t.size||window.removeEventListener("resize",u))},u=()=>{i?.disconnect();let d=Math.round(window.innerHeight*(1-Y.viewport));i=new IntersectionObserver(l=>{l.forEach(({target:v,isIntersecting:E,intersectionRatio:x})=>{!E||x<.01||!t.has(v)||(a?r.add(v):c(v))}),a&&r.size&&!n&&o()},{rootMargin:`0px 0px -${d}px 0px`,threshold:.01}),t.forEach(l=>i.observe(l))};u(),window.addEventListener("resize",u),t.forEach(d=>s.set(d,dt(d,()=>c(d))))}}O("[data-anim-group]:not([data-intro])").forEach(t=>{const startNda=ndaGroups.get(t);if(startNda){startNda();return}if(inlinePanelGroups.has(t))return;ye(t,ge,()=>{ct(t,W().timeline(),0,void 0,e),t.setAttribute("data-anim-played","")},
    t.closest('.section_home-numbers') && t,()=>{
      const items=O('[data-anim]',t).filter(item=>!e.has(item)&&item.parentElement.closest('[data-anim-group]')===t);
      if(!items.every(item=>item.matches('[data-anim="lines"],[data-anim="fade-up"],[data-anim="line"]')))return false;
      items.forEach(amRevealPassedText);
      t.setAttribute('data-anim-played','');
      return true;
    })}),O("[data-anim]").filter(t=>!e.has(t)&&!t.closest("[data-anim-group]")).forEach(t=>{let a=t.matches(Je)?Ue:ge;ye(t,a,()=>Z(W().timeline(),K(t),0),t.matches(Je) && t,()=>amRevealPassedText(t))}),_t(),te.forEach(nt)}var Nt=".main-wrapper > [data-hero] ~ :not(.am-figma-stripe)";function Ft(){let e=k("[data-hero]"),t=k("[data-hero-parallax]");!e||!t||window.gsap.to(t,{yPercent:V.parallax,ease:"none",...e.matches(".section_home-hero")&&{force3D:!0},scrollTrigger:{trigger:e,start:"top top",end:"bottom top",scrub:e.matches(".section_home-hero")?.3:!0,invalidateOnRefresh:!0}})}function ut(){return k("[data-intro]:not(.am-pilot-hero-content), .section_404")}function J(e,t,a){t.length&&e.fromTo(t,{autoAlpha:0},{autoAlpha:1,duration:q.reveal,ease:"am-soft"},a)}function mt(e,t,a){e.call(()=>{a?.(),document.dispatchEvent(new Event("am:entry-header"))},[],t)}function jt(e,t){if(!t||window.matchMedia("(prefers-reduced-motion: reduce), (forced-colors: active)").matches)return null;let a=k(".am-contact-details-panel",e);if(!a)return null;let r=t.getBoundingClientRect().top,n=new Map;if(O('[class*="am-contacts-order-"]',a).forEach(i=>{let s=Number(i.className.match(/\bam-contacts-order-(\d+)\b/)?.[1]),{top:c,height:u}=i.getBoundingClientRect();if(!s||!u)return;let d=Math.ceil(s/2),l=n.get(d)||{top:c,elements:[]};l.top=Math.min(l.top,c),l.elements.push(i),n.set(d,l)}),!n.size)return null;let o=[...n.values()].sort((i,s)=>i.top-s.top);return{panel:a,sorted:o,leading:o[0].top<r}}
function prepareContactRows({ panel, sorted }, timeline, startTime) {
  timeline.set(panel, { autoAlpha: 1 }, startTime);
  sorted.forEach(({ elements }, rowIndex) => {
    const rowTime = startTime + rowIndex * q.step;
    elements.forEach(element => {
      // The CMS link is stable even if the hover runtime replaces its label.
      if (element.matches('a.am-contact-link')) {
        J(timeline, [element], rowTime);
        return;
      }
      const text = se(element, {
        words: false,
        shared: true,
        alignRows: true,
        neutralizeOffsets: true,
      });
      Z(timeline, text || K(element, 'lines'), rowTime);
    });
  });
}

function waitForContactMarkup() {
  if (!k('.section_contacts') || document.readyState === 'complete' ||
      performance.getEntriesByType('navigation')[0]?.domContentLoadedEventEnd > 0) {
    return null;
  }

  return new Promise(resolve => {
    const done = () => {
      document.removeEventListener('DOMContentLoaded', afterDomReady);
      window.removeEventListener('load', done);
      resolve();
    };
    // Let the CMS and Contacts DOMContentLoaded callbacks finish in registration order.
    const afterDomReady = () => setTimeout(done, 0);
    document.addEventListener('DOMContentLoaded', afterDomReady, { once: true });
    window.addEventListener('load', done, { once: true });
  });
}
function Wt(e,t,a,r){let n=k(".am-project-facts",e);if(!n||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return null;let o=O(":scope > dt",n).map(d=>({label:d,value:d.nextElementSibling,top:d.getBoundingClientRect().top})).filter(({label:d,value:l})=>d.getClientRects().length&&l?.matches("dd"));if(!o.length)return null;o.sort((d,l)=>d.top-l.top);let i=k(".am-project-intro",e),s=i&&k(".am-pilot-detail-description",i);t.set([n,i].filter(Boolean),{autoAlpha:1},a);let c=(d,l)=>{d.hasAttribute("data-anim")?(r.add(d),Z(t,K(d),l)):J(t,[d],l)};o.forEach(({label:d,value:l},v)=>{let E=a+v*q.step;c(d,E);let x=O("[data-anim]",l);x.forEach(w=>c(w,E));let T=[...l.childNodes].some(w=>w.nodeType===Node.TEXT_NODE&&w.textContent.trim());(!x.length||T)&&J(t,[l],E+(x.length?q.wordStep:0))});let u=a+o.length*q.step;return s&&c(s,u),u+(s?2*q.step:0)}function zt(e,t,a){let r=document.documentElement,n=r.classList.contains("am-entry-content"),o=k("h1",e),i=window.matchMedia("(prefers-reduced-motion: reduce)").matches,s=jt(e,o);s?.leading&&(prepareContactRows(s,t,a),a+=s.sorted.length*q.step);let c=o&&k('.am-contact-form-panel .am-home-services-caption[data-anim="lines"], .am-404-caption',e),u=c&&c.getBoundingClientRect().top<o.getBoundingClientRect().top&&!i,d=u&&e.matches(".section_404"),l=a,v=new Set;u&&(d?(J(t,[c],a+q.step),a+=2*q.step):(Z(t,K(c),a),v.add(c),a+=q.step));let E=O("[data-back], [data-am-back], .am-404-back",e),x=e.matches(".section_article-hero")&&!i,T=d?l:a;x&&E.length&&(a+=q.step);let w=e.matches(".section_project-hero");w&&o&&window.gsap.set(o,{autoAlpha:1});let C=a;o?.hasAttribute("data-anim")?(Z(t,K(o),a),C=t.recent().endTime()):d?(J(t,[o],a),C=a+q.reveal):o&&!w&&E.push(o),J(t,E,T);let g=E.length?Math.max(C,a+q.reveal):C;s&&!s.leading&&prepareContactRows(s,t,g);let A=w?Wt(e,t,g,v):null;w&&mt(t,A??g,()=>{e.setAttribute("data-am-project-entry","");let P=k(".am-project-wordmark",e);!P||i||J(window.gsap.timeline(),[P],0)}),ct(e,t,g+(x?q.step:0),o,v);let p=O([".section_journal-hero [data-journal-filters]",".section_article-hero [data-article-category-link]",".section_contacts :is(.am-contacts-intro-description, .am-enquiry-form-block)",".section_404 :is(.am-404-description, .am-error-return, .am-404-divider)",".section_project-hero .am-project-intro",".section_project-hero .am-project-facts:not(.am-project-intro *)"].join(","));if(!u&&e.matches(".section_404")&&c&&p.push(c),s||p.push(...O(".section_contacts .am-contact-details-panel")),s?.leading){let P=k(".am-contacts-intro-description",e),f=k(".am-enquiry-form-block",e);J(t,[P].filter(Boolean),g),J(t,[f].filter(Boolean),g+q.step)}else A==null&&J(t,p,g);if(!n){let P=A==null?g+(x?3*q.step:0):A+2*q.step,f=O(Nt),L=e.matches(".section_journal-hero");L&&i?t.set(f,{autoAlpha:1},g):L&&f.length?t.fromTo(f,{autoAlpha:0,y:16},{autoAlpha:1,y:0,duration:q.reveal,ease:"am-soft",clearProps:"transform"},g):J(t,f,P),t.call(()=>{r.classList.add("am-entry-content"),_("text-reveal",ve),window.ScrollTrigger.refresh()},[],P)}return C}function ft(e,t){let a=window.gsap,r=k("[data-header]"),n=a.timeline(),o=ut()||k("[data-intro]"),i=o?.matches(".section_service-hero"),s=window.matchMedia("(prefers-reduced-motion: reduce)").matches,c=i&&!s,u=0,d=k("[data-hero-media]"),l=k("[data-hero-scale]"),v=d&&o?.matches(".am-pilot-hero-content");if(v?n.to(d,{opacity:1,duration:V.fadeNoVeil,ease:"am-soft"},e+V.navDelay):d&&(a.set(d,{opacity:t?0:1}),t&&n.to(d,{opacity:1,duration:V.fadeNoVeil,ease:"am-soft"},0)),r){let w=!t&&window.matchMedia(amAdaptiveNavQuery).matches;n.set(r,{opacity:1},w?e:0);let C=O("[data-header-fade]",r);C.length&&n.fromTo(C,{opacity:0},{opacity:1,duration:q.reveal,ease:"am-soft"},e);let g=O(".roll-stack",r).filter(p=>p.getClientRects().length);u=g.length,g.length&&n.fromTo(g,{yPercent:50},{yPercent:0,duration:q.reveal,stagger:q.step,ease:"am-soft"},e+V.navDelay);let A=O("[data-header-icon]",r);A.length&&n.fromTo(A,{yPercent:101},{yPercent:0,duration:q.reveal,ease:"am-soft"},e+V.navDelay)}let E=e+V.navDelay+Math.max(2,u)*q.step,x=i&&k("[data-hero-scale]",o)?.closest("[data-hero-parallax]"),T=c&&x?E:0;if(l){let w={scale:1,duration:V.scaleDur,ease:"am-soft"};c?n.to(l,w,T):v&&Number(d.style.opacity)>0?n.to(l,w,e+V.navDelay):i||n.fromTo(l,{scale:V.scaleFrom},w,v?e+V.navDelay:0)}if(c&&x?(n.to(x,{opacity:1,duration:V.fadeNoVeil,ease:"am-soft"},T),E+=V.fadeNoVeil):x&&n.set(x,{opacity:1},0),o){let w=i&&k("h1",o);w&&(a.set(w,{opacity:0}),n.set(w,{autoAlpha:1},E));let C=zt(o,n,E);i&&o.nextElementSibling?.matches(".am-figma-stripe")&&mt(n,c?C:E)}return n}var ce={visited:"am-visited",transition:"am-transition"};function ht(){return j.classList.contains("is-preload")?"preload":j.classList.contains("is-cover")?"cover":"none"}function Ht(e=document.fonts.ready){let t=k("[data-hero-scale] img")||k("[data-hero] img"),a=(!t||t.complete?Promise.resolve():new Promise(r=>{t.addEventListener("load",r,{once:!0}),t.addEventListener("error",r,{once:!0})})).then(()=>t&&t.decode?t.decode().catch(()=>{}):0);return Promise.race([Promise.allSettled([e,a]),me(He.maxWait)])}function setVeilCounter(digits, value) {
  digits?.style.setProperty('--am-veil-step', String(value * 20));
}

function readColdCounterAdvance(veil) {
  const digits = veil && k('[data-veil-digits]', veil);
  const step = digits && parseFloat(getComputedStyle(digits).getPropertyValue('--am-veil-step'));
  const animation = digits?.getAnimations().find(effect => effect.animationName === 'am-preloader-counter-fallback');
  const elapsed = Math.min(1, (animation?.currentTime ?? 0) / 1000);
  return { value: step ? step / 20 : 0, elapsed };
}

async function Xt(criticalReady, advance) {
  const gsap = window.gsap;
  const digits = k('[data-veil-digits]');
  const strip = k('[data-veil-strip]');
  const segments = strip ? [...strip.children] : [];
  const lastSegment = Math.max(1, segments.length - 1);
  const progress = { value: advance.value };
  const lastScales = [];

  j.classList.add('am-progress-started');
  if (strip) strip.style.clipPath = 'none';
  for (const segment of segments) segment.style.transformOrigin = 'left center';

  function paint() {
    const value = progress.value;
    segments.forEach((segment, index) => {
      const scale = Math.min(1, Math.max(0, value * 1.5 - .5 * index / lastSegment));
      if (scale === lastScales[index]) return;
      lastScales[index] = scale;
      segment.style.transform = 'scaleX(' + scale + ')';
    });
  }

  paint();
  const assets = Promise.race([criticalReady, me(2100)]);
  try {
    if (advance.value < .95) {
      // Continue along the same curve as the CSS fallback from its sampled time.
      const ease = gsap.parseEase('am-soft');
      const easedStart = ease(advance.elapsed);
      const easeRemaining = fraction => easedStart >= 1 ? fraction :
        (ease(advance.elapsed + fraction * (1 - advance.elapsed)) - easedStart) / (1 - easedStart);
      const sweep = gsap.to(progress, {
        value: .95,
        duration: 1 - advance.elapsed,
        ease: easeRemaining,
        onUpdate: paint,
      });
      await Promise.all([sweep.then(), assets]);
    } else {
      await assets;
    }
    const finalAdvance = readColdCounterAdvance(k('[data-veil]')).value;
    progress.value = finalAdvance;
    setVeilCounter(digits, finalAdvance);
    digits?.setAttribute('data-am-veil-controlled', '');
    await gsap.to(progress, {
      value: 1,
      duration: .1,
      ease: 'am-soft',
      onUpdate: () => { setVeilCounter(digits, progress.value); paint(); },
    }).then();
  } finally {
    j.classList.add('am-progress-done');
  }
}
function gt(e,t){let a=window.gsap,r=k("[data-veil]"),n=j.classList.contains("is-preload"),o=a.timeline(),i=()=>{j.classList.remove("is-preload","is-cover","am-veil-arrival"),r&&(r.classList.remove("is-on"),a.set(r,{clearProps:"opacity"}));e.start(),t?.(),window.ScrollTrigger.refresh()},s=0;if(n){let u=k("[data-veil-counter]"),d=.42;o.to("[data-veil-counter-inner]",{y:-(u?u.offsetHeight:16)*1.01,duration:d,ease:"am-soft"},0).to("[data-veil-strip]",{yPercent:101,duration:d,ease:"am-soft"},0),s=d}let c=n?.42:He.dissolve;return r&&o.to(r,{opacity:0,duration:c,ease:"am-soft"},s),o.add(ft(V.textAfterVeil,!1),s),o.call(i,[],r?s+c:s),o}var we=!1,yt=()=>we;function be(e,t,a){if(we)return;we=!0;let r=window.gsap,n=k("[data-veil]");if(!n||window.matchMedia("(prefers-reduced-motion: reduce)").matches){location.assign(e);return}t.stop(),a||=k("[data-adaptive-menu][data-ui-open], [data-services-submenu][data-ui-open]"),j.classList.remove("is-preload");const outgoingDigits=k("[data-veil-digits]",n),outgoingProgress={value:0};setVeilCounter(outgoingDigits,0);n.classList.add("is-on");let o=O("[data-veil-seg]");if(r.set(n,{opacity:0}),a){let i=parseInt(getComputedStyle(a).zIndex,10);if(a.matches("[data-adaptive-menu]")){let s=k("[data-header]"),c=s?parseInt(getComputedStyle(s).zIndex,10):0,u=Math.max((i||0)+2,(c||0)+1);n.style.setProperty("z-index",String(u),"important")}else Number.isFinite(i)&&r.set(n,{zIndex:i+1});document.dispatchEvent(new CustomEvent("am:route-cover",{detail:a}))}r.set(o,{scaleX:0}),r.set("[data-veil-strip]",{yPercent:0}),r.timeline({onComplete:()=>{oe(ce.transition,"1"),location.assign(e)}}).to(n,{opacity:1,duration:Ae.cover,ease:"am-soft"},0).to(outgoingProgress,{value:1,duration:Ae.cover,ease:"none",onUpdate:()=>setVeilCounter(outgoingDigits,outgoingProgress.value)},0).to(o,{scaleX:1,duration:Ae.cover,ease:"am-soft",stagger:Ae.segStagger},0)}function Ie(e,t,a){if(!t||e.defaultPrevented||e.button!==0||e.altKey||e.metaKey||e.ctrlKey||e.shiftKey||t.hasAttribute("download")||t.target&&t.target!=="_self"||t.hasAttribute("data-popup-open")||t.hasAttribute("data-scroll-to"))return null;let r=t.getAttribute("href");if(!r||r.startsWith("#"))return null;let n=new URL(t.href,location.href);if(n.origin!==location.origin||n.pathname===location.pathname&&n.search===location.search&&(n.hash||a))return null;let o=t.matches("[data-header] .am-header-menu-link, [data-back], [data-am-back], .am-404-back");return t.hasAttribute("data-no-transition")&&!a&&!o?null:n.href}function Yt(e){document.addEventListener("click",t=>{let a=t.target.closest("[data-services-submenu] a[href]");if(!a)return;let r=a.closest("[data-services-submenu]"),n=Ie(t,a,r);n&&(t.preventDefault(),be(n,e,r))},!0),document.addEventListener("click",t=>{let a=Ie(t,t.target.closest("a[href]"));a&&(t.preventDefault(),be(a,e))}),window.addEventListener("pageshow",t=>{if(!t.persisted)return;we=!1;let a=k("[data-veil]");a&&(a.classList.remove("is-on"),window.gsap.set(a,{clearProps:"opacity,zIndex"})),j.classList.remove("is-preload","is-cover","am-veil-arrival"),e.start()})}
function prepareEnquiryWhatsAppButtons(root) {
  const selector = '[data-popup="enquiry"] .am-response-direct a.am-ui-button:is([href*="//wa.me/"], [href*="whatsapp.com/"])';
  for (const button of O(selector, root)) {
    if (button.hasAttribute('data-btn')) continue;
    const nativeLabel = k('.am-ui-roll-line', button);
    if (!nativeLabel) continue;

    // Keep the editable link and normalize its label to the existing button renderer.
    const fill = document.createElement('span');
    fill.setAttribute('data-btn-fill', '');
    fill.setAttribute('aria-hidden', 'true');
    const label = document.createElement('span');
    label.setAttribute('data-roll', '');
    label.textContent = nativeLabel.textContent;
    De(label);
    button.replaceChildren(fill, label);
    button.removeAttribute('data-wf--am-button--variant');
    button.setAttribute('data-btn', '');
  }
}
function ke(e=document){prepareEnquiryWhatsAppButtons(e);if(!$())return;let t=window.gsap;O("[data-btn], [data-btn-secondary]",e).forEach(a=>{if(a._amBtn)return;a._amBtn=!0;let r=k("[data-btn-fill]",a);if(a.hasAttribute("data-btn-secondary")){if(!r)return;let d={duration:Ye.secondary,ease:"am-soft",overwrite:"auto"};Te(a,()=>t.to(r,{opacity:1,...d}),()=>t.to(r,{opacity:0,...d}));return}
    const stack = k(".roll-stack", a);
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let fillInitialized = false;
    let restPadding;
    let restMinWidth;
    const tweenTo = active => {
      const reduce = reducedMotion.matches;
      if (restPadding === undefined) {
        const style = getComputedStyle(a);
        restPadding = parseFloat(style.paddingLeft) || 0;
        restMinWidth = parseFloat(style.minWidth) || 0;
      }
      const grow = active && !reduce ? Ye.grow * parseFloat(getComputedStyle(j).fontSize) : 0;
      const options = { duration: reduce ? 0 : q.hoverBtn, ease: "am-soft", overwrite: "auto" };
      if (active && r && !fillInitialized) {
        fillInitialized = true;
        t.set(r, { y: 0, yPercent: 100 });
      }
      if (r) t.to(r, { yPercent: active ? 0 : 100, ...options });
      if (stack) t.to(stack, { yPercent: active ? -50 : 0, ...options });
      t.to(a, {
        autoRound: false,
        paddingLeft: restPadding + grow,
        paddingRight: restPadding + grow,
        ...(restMinWidth ? { minWidth: restMinWidth + 2 * grow } : {}),
        ...options,
      });
    };
    Te(a, () => tweenTo(true), () => tweenTo(false));
})}function Vt(){const e={capture:!0,passive:!0};let t=!1;const a=()=>{t||(t=!0,document.removeEventListener("pointerover",r,e),document.removeEventListener("pointerdown",r,e),_("project hover",$t),_("swipe-sliders",ta))},r=s=>{s.target instanceof Element&&s.target.closest("[data-project-track], [data-drag]")&&a()};document.addEventListener("pointerover",r,e),document.addEventListener("pointerdown",r,e);const n=()=>requestAnimationFrame(()=>requestAnimationFrame(a)),o=()=>j.matches(".is-preload,.is-cover")||!j.classList.contains("am-entry-content");if(!o()){n();return}const i=new MutationObserver(()=>{(!o()||t)&&(i.disconnect(),t||n())});i.observe(j,{attributes:!0,attributeFilter:["class"]}),setTimeout(()=>{i.disconnect(),t||n()},7e3)}function $t(){for(let e of O("[data-project-track]")){let t=function(o){clearTimeout(n),r!==o&&(r?.removeAttribute("data-am-project-hover-active"),r=o,r?.setAttribute("data-am-project-hover-active",""))},a=function(){e.toggleAttribute("data-am-project-hover",$()),t($()?e.querySelector("[data-project-card]:hover:not([hidden])"):null)},r=null,n=0;e.addEventListener("pointerover",o=>{if(!$(o))return;let i=o.target.closest("[data-project-card]:not([hidden])");i&&i.closest("[data-project-track]")===e&&t(i)}),e.addEventListener("pointerout",o=>{if(!$(o))return;let i=o.relatedTarget;e.contains(i)?r?.contains(o.target)&&!r.contains(i)&&(n=setTimeout(()=>t(null),250)):t(null)}),e.addEventListener("pointercancel",()=>t(null)),Pe.addEventListener("change",a),a()}}var Be=(e,t,a,r,n)=>{let o=n*n,i=o*n;return .5*(2*t+(-e+a)*n+(2*e-5*t+4*a-r)*o+(-e+3*t-3*a+r)*i)};function Kt(e){let t=R.slots,a=t[0].r,r=t[t.length-1].r;if(e<=a)return t[0];if(e>=r)return t[t.length-1];let n=Math.floor(e)-a,o=e-t[n].r,i=t[Math.max(n-1,0)],s=t[n],c=t[n+1],u=t[Math.min(n+2,t.length-1)];return{x:Be(i.x,s.x,c.x,u.x,o),y:Be(i.y,s.y,c.y,u.y,o),s:Be(i.s,s.s,c.s,u.s,o),rot:s.rot+(c.rot-s.rot)*o,o:s.o+(c.o-s.o)*o}}function vt({min:e,at1:t}){let a=1/t-1,r=Math.log((1/e-1)/a)/Math.log(R.scale.edgeAt);return{k:a,q:r,min:e}}var Ut=vt(R.scale.in),Zt=vt(R.scale.out);function Jt(e){let t=e>=0?Ut:Zt,a=Math.abs(e);return Math.max(t.min,1/(1+t.k*Math.pow(a,t.q)))}function Qt(e){return e>=0?R.scale.in.min:R.scale.out.min}function Gt(e,t,a,r,n,o){let i=R.depth,s=i.maxDeg*Math.min(Math.abs(e),i.fullAt)/i.fullAt,c=s*Math.PI/180,u=Math.cos(c),d=Math.sin(c),l=e>=0?1:-1,v=r*l,E=n*l,x=1,T=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([w,C])=>{let g=w*t/2,A=C*a/2,p=g*v+A*E,P=g+(u-1)*p*v,f=A+(u-1)*p*E,L=p*d,h=o/(o-L),y=P*h,S=f*h;return x=Math.max(x,Math.abs(y)/(t/2),Math.abs(S)/(a/2)),(y+t/2).toFixed(1)+"px "+(S+a/2).toFixed(1)+"px"});return{clip:s<.01?"inset(0)":"polygon("+T.join(",")+")",reach:x,deg:s,ux:v,uy:E}}function ea(e){let t=k('[data-module="services-scene"]');if(!t)return;let a=window.gsap,r=O("[data-scene-card]",t),n=r.length;if(!n)return;t.style.setProperty("--svc-n",n);let o=r.map(l=>k("[data-scene-media] img",l)),i=r.map(l=>k("[data-scene-media]",l)),s=(()=>{let l=R.slots.find(E=>E.r===1),v=Math.hypot(l.x,l.y);return{x:l.x/v,y:l.y/v}})(),c=r.map(l=>k("[data-scene-text]",l)),u=k("[data-scene-head]",t),d=k("[data-scene-track]",t);a.matchMedia().add("(min-width: "+R.minWidth+"px)",()=>{let l=window.innerHeight,v=0,E=1,x=null,T=1,w=!1,C=!0,g=()=>{l=window.innerHeight,v=t.getBoundingClientRect().top+window.scrollY,E=St(),C=!0},A=M=>{let D=M-v,I=R.intro*l,F=R.early*l;if(D<=-F)return-1;if(D<I)return-1+(D+F)/(I+F);let B=(D-I)/l;return B<=n-1?B:Math.min(B,n-1+R.exit)},p=M=>v+(M<0?-R.early*l:R.intro*l+M*l),P=r.map(()=>!1),f=0,L=0,h=window.scrollY;function y(){let M=window.scrollY;if(!C&&M===h&&f===0&&Math.abs(L)<.001)return;C=!1;let D=a.ticker.deltaRatio(60);(!(D>0)||D>10)&&(D=1);let I=(M-h)/(D/60);h=M,L+=(I-L)*(1-Math.pow(R.speedSmooth,D));let F=L,B=1-Math.pow(R.follow,D),z=Math.abs(F)/R.tiltSpeed,X=Math.sign(F)*Math.tanh(Math.pow(z,R.tiltCurve))*(w?R.tiltSnap:1);f+=(X-f)*B,(!isFinite(f)||Math.abs(f)<5e-4)&&(f=0);let ne=A(M),pa=ne<0?ne*R.introFrom:ne;u.style.transform="translate3d(0,"+-a.utils.clamp(0,l,M-v)+"px,0)";let fa=v+R.intro*l+(n-1)*l,Fe=a.utils.clamp(0,l,M-fa),ha=M<v?-a.utils.clamp(0,l,v-M):Fe-Fe*Fe/(2*l);d.style.transform="translate3d(0,"+ha+"px,0)",r.forEach((je,Q)=>{let G=Q-pa,Ee=Kt(G),xe=Jt(G),ga=R.tiltNear+(R.tiltFar-R.tiltNear)*a.utils.clamp(0,1,Math.abs(G)-1),Me=Ee.rot-f*ga;if(je.style.transform="translate3d("+Ee.x*E+"px,"+Ee.y*E+"px,0) rotate("+Me+"deg) scale("+xe+")",o[Q]){let wt=Qt(G),ya=(xe-wt)/(1-wt),bt=R.scale.photoMin+(1-R.scale.photoMin)*ya,va=420*E,wa=560*E,de=Gt(G,va,wa,s.x,s.y,R.depth.perspective*E);i[Q]&&(i[Q].style.clipPath=de.clip);let kt=Math.abs(Me)*Math.PI/180,Et=Math.cos(kt),xt=Math.sin(kt),Mt=xe/bt,ba=Math.max(1,Mt*(Et+4/3*xt),Mt*(Et+.75*xt))*1.01,ka=R.depth.perspective*E;o[Q].style.transform=(de.deg>=.01?"perspective("+ka+"px) rotate3d("+de.uy+","+-de.ux+",0,"+de.deg+"deg) ":"")+"rotate("+-Me+"deg) scale("+bt/xe*ba+")"}if(je.style.opacity=Ee.o,je.style.zIndex=10-Math.round(Math.abs(G)*2),!c[Q])return;c[Q].style.transform="rotate("+-Me+"deg)";let We=G>R.textOut.at&&G<R.textIn.from;We!==P[Q]&&(P[Q]=We,a.to(c[Q],We?{autoAlpha:1,duration:R.textIn.dur,ease:"am-soft",overwrite:!0}:{autoAlpha:0,duration:R.textOut.dur,ease:"am-soft",overwrite:!0}))})}function S(){let M=A(window.scrollY);if(M<=-1||M>=n-1||M<R.snap.minPos)return;let D=M-Math.floor(M);if(D<.003||D>.997)return;let I=R.snap.threshold,F=T>0?D>I?Math.ceil(M):Math.floor(M):D<1-I?Math.floor(M):Math.ceil(M);w=!0,e.scrollTo(p(F),{duration:R.snap.dur,lock:!0,easing:B=>B<.5?4*B*B*B:1-Math.pow(-2*B+2,3)/2,onComplete:()=>{w=!1}}),setTimeout(()=>{w=!1},R.snap.unlock)}let b=window.scrollY,m=()=>{let M=window.scrollY;M!==b&&(T=M>b?1:-1),b=M,!w&&(clearTimeout(x),x=setTimeout(S,R.snap.idle))};return g(),y(),a.ticker.add(y),e.on("scroll",m),window.addEventListener("resize",g),window.ScrollTrigger.addEventListener("refresh",g),()=>{a.ticker.remove(y),e.off("scroll",m),clearTimeout(x),window.removeEventListener("resize",g),window.ScrollTrigger.removeEventListener("refresh",g),u.style.transform="",d.style.transform="",r.forEach((M,D)=>{M.style.transform=M.style.opacity=M.style.zIndex="",o[D]&&(o[D].style.transform=""),i[D]&&(i[D].style.clipPath=""),c[D]&&(a.killTweensOf(c[D]),c[D].style.opacity=c[D].style.visibility=c[D].style.transform="")})}})}
function installForWhomEndPadding() {
  const track = document.querySelector('.am-whom-track');
  if (!track) return;

  const updatePadding = () => {
    const { paddingInlineStart, paddingInlineEnd } = getComputedStyle(track);
    if (paddingInlineEnd !== paddingInlineStart) track.style.paddingInlineEnd = paddingInlineStart;
  };
  updatePadding();
  const resize = new ResizeObserver(updatePadding);
  resize.observe(track, { box: 'border-box' });
}
function installSharedRailSnap(track, isHorizontal) {
  const updateSnap = () => {
    const cards = [...track.children].filter(card => !card.hidden && card.offsetWidth);
    const lastCard = cards.at(-1);
    const horizontal = isHorizontal() && cards.length > 1 && lastCard.offsetLeft !== cards[0].offsetLeft;
    track.toggleAttribute("data-am-shared-rail", horizontal);
  };
  if ("ResizeObserver" in window) {
    const resize = new ResizeObserver(updateSnap);
    resize.observe(track);
    for (const card of track.children) resize.observe(card);
  }
  new MutationObserver(updateSnap).observe(track, { subtree: true, attributes: true, attributeFilter: ["hidden"] });
  window.addEventListener("resize", updateSnap, { passive: true });
  updateSnap();
}

function ta() {
  const gsap = window.gsap;
  const wide = matchMedia("(min-width: " + R.minWidth + "px)");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const fineHover = matchMedia("(hover: hover) and (pointer: fine)");
  const macSafari = navigator.vendor === "Apple Computer, Inc." && navigator.maxTouchPoints === 0 &&
    /Macintosh.*Version\/[\d.]+.*Safari\//.test(navigator.userAgent);
  const style = document.createElement("style");
  style.textContent = `
    html body [data-drag][data-am-shared-rail]:not(.is-drag) { scroll-snap-type:x mandatory }
    [data-am-shared-rail] > :not([hidden]) { scroll-snap-align:start;scroll-snap-stop:always }
    [data-project-track] > [data-project-format]:not([hidden]) { flex-grow: 1 }
    @media (min-width: 1280px) and (hover: hover) and (pointer: fine) {
      #works [data-project-track][data-am-shared-rail] { overscroll-behavior-x: none; scroll-snap-type: none }
    }
    @media (hover: hover) and (pointer: fine) {
      [data-project-track][data-am-shared-rail].is-drag [data-project-link] { cursor: inherit }
    }
  `;
  document.head.append(style);

  for (const track of O("[data-drag]")) {
    if (track._amDrag) continue;
    track._amDrag = true;
    const projectTrack = track.hasAttribute("data-project-track");
    const homeWorks = projectTrack && Boolean(track.closest("#works"));
    const isHorizontal = () => !(track.hasAttribute("data-scene-track") && wide.matches);
    const canScroll = () => isHorizontal() && track.scrollWidth > track.clientWidth + 1;
    if (!track.classList.contains("am-whom-track")) installSharedRailSnap(track, isHorizontal);
    let pointer = null, dragging = false, distance = 0, startX = 0, startScroll = 0;
    let animation, target = null;
    let lastShift = -Infinity, shiftDirection = 0;

    function stops() {
      const cards = [...track.children].filter(card => !card.hidden && card.offsetWidth);
      if (!cards.length) return [0];
      const first = cards[0].offsetLeft;
      const end = track.scrollWidth - track.clientWidth;
      return [...new Set(cards.map(card => Math.max(0, Math.min(end, card.offsetLeft - first))))];
    }
    const nearest = (points, position) => points.reduce((best, point, index) =>
      Math.abs(point - position) < Math.abs(points[best] - position) ? index : best, 0);
    const cancel = () => animation?.kill();
    const settle = (left, duration, ease = "am-soft") => {
      cancel();
      const snap = track.style.scrollSnapType;
      track.style.scrollSnapType = "none";
      target = left;
      const finish = () => {
        track.style.scrollSnapType = snap;
        target = null;
        animation = null;
      };
      if (reduced.matches || Math.abs(track.scrollLeft - left) < 1) {
        track.scrollLeft = left;
        finish();
      } else {
        animation = gsap.to(track, { scrollLeft: left, duration, ease,
          overwrite: true, onComplete: finish, onInterrupt: finish });
      }
    };
    const step = (direction, smoothProject = false) => {
      const points = stops();
      const current = nearest(points, target ?? track.scrollLeft);
      const next = Math.max(0, Math.min(points.length - 1, current + direction));
      if (next !== current) settle(points[next], smoothProject ? .46 : .36, smoothProject ? "sine.inOut" : undefined);
    };

    const nativeHomeWheel = () => homeWorks && wide.matches && fineHover.matches;
    let wheelIdle = 0;
    let wheelMoved = false;
    const clearWheelSnap = () => {
      clearTimeout(wheelIdle);
      wheelIdle = 0;
      wheelMoved = false;
    };
    const deferWheelSnap = () => {
      clearTimeout(wheelIdle);
      wheelIdle = window.setTimeout(() => {
        const moved = wheelMoved;
        clearWheelSnap();
        if (!moved || pointer !== null || !nativeHomeWheel() || !canScroll()) return;
        const position = track.scrollLeft;
        const end = track.scrollWidth - track.clientWidth;
        if (position <= 1 || end - position <= 1) return;
        const points = stops();
        const destination = points[nearest(points, position)];
        if (Math.abs(destination - position) > 1) settle(destination, .36, "sine.inOut");
      }, 140);
    };
    if (homeWorks) track.addEventListener("scroll", () => {
      // Native inertia may keep the rail moving after the final wheel event.
      if (!wheelIdle) return;
      wheelMoved = true;
      deferWheelSnap();
    }, { passive: true });

    track.addEventListener("pointerdown", event => {
      if (pointer !== null || !event.isPrimary || !canScroll()) return;
      if (event.pointerType !== "mouse") {
        cancel();
        distance = 0;
        track.classList.remove("is-drag");
        return;
      }
      if (event.button !== 0) return;
      event.preventDefault();
      if (homeWorks) clearWheelSnap();
      if (target !== null) track.classList.add("is-drag");
      cancel();
      pointer = event.pointerId;
      dragging = false;
      distance = 0;
      startX = event.clientX;
      startScroll = track.scrollLeft;
    });
    track.addEventListener("pointermove", event => {
      if (pointer !== event.pointerId) return;
      const delta = event.clientX - startX;
      distance = Math.max(distance, Math.abs(delta));
      if (!dragging) {
        if (distance <= ie.clickGuard) return;
        dragging = true;
        try { track.setPointerCapture(event.pointerId); } catch {}
        track.classList.add("is-drag");
      }
      track.scrollLeft = startScroll - delta;
    });
    const release = event => {
      if (pointer !== event.pointerId) return;
      pointer = null;
      if (dragging) {
        const points = stops();
        const position = track.scrollLeft;
        let destination = nearest(points, position);
        const projectRelease = event.type === "pointerup" && track.hasAttribute("data-project-track");
        if (event.type === "pointerup" && isHorizontal()) {
          const initial = nearest(points, startScroll);
          const movement = position - startScroll;
          const neighbor = initial + Math.sign(movement);
          if (destination === initial && neighbor !== initial && points[neighbor] !== undefined) {
            const threshold = Math.min(projectRelease ? 28 : 40, Math.abs(points[neighbor] - points[initial]) * .2);
            if (Math.abs(movement) >= threshold) destination = neighbor;
          }
        }
        settle(points[destination], projectRelease ? .46 : ie.settle, projectRelease ? "sine.inOut" : undefined);
      }
      dragging = false;
      track.classList.remove("is-drag");
    };
    for (const event of ["pointerup", "pointercancel", "lostpointercapture"]) track.addEventListener(event, release);
    track.addEventListener("pointerleave", event => { if (!dragging) release(event); });
    track.addEventListener("click", event => {
      if (event.detail && distance > ie.clickGuard) {
        event.preventDefault();
        event.stopPropagation();
      }
      distance = 0;
    }, true);
    track.addEventListener("dragstart", event => { if (isHorizontal()) event.preventDefault(); });

    let trackpadGesture;
    const handleHorizontalWheel = (event, smoothProject) => {
      const { timeStamp: now, deltaX, deltaY } = event;
      const x = Math.abs(deltaX), y = Math.abs(deltaY);
      if (smoothProject && x === 0 && y > 0) return;
      const previous = trackpadGesture;
      const locked = previous && now - previous.last <= 150;
      if (locked && !isHorizontal()) {
        trackpadGesture = undefined;
        return;
      }
      if (locked ? y >= 12 && y > 2 * x : x <= y || !canScroll()) return;

      event.preventDefault();
      event.stopPropagation();
      if (locked) previous.last = now;
      if (x <= y || x < 1) return;

      const direction = Math.sign(deltaX);
      if (locked) {
        const reversed = direction !== previous.direction;
        // A small sign change or a small rebound can still be part of the momentum tail.
        const decisiveReverse = reversed && x >= Math.max(8, Math.min(18, previous.peak * .08),
          Math.min(48, previous.magnitude * .4));
        const renewedSwipe = !reversed && now - previous.start >= 45 && x >= Math.max(8,
          Math.min(24, previous.peak * .12), previous.trough * 2.1, previous.magnitude * 1.4);
        if (!decisiveReverse && !renewedSwipe) {
          if (!reversed) {
            if (x < previous.magnitude && x <= previous.peak * .4) previous.trough = Math.min(previous.trough, x);
            previous.peak = Math.max(previous.peak, x);
            previous.magnitude = x;
          }
          return;
        }
      }

      trackpadGesture = { direction, start: now, last: now, peak: x, magnitude: x, trough: Infinity };
      step(direction, smoothProject);
    };

    track.addEventListener("wheel", event => {
      if (event.ctrlKey || event.metaKey || event.altKey || pointer !== null) return;
      if (nativeHomeWheel() && !event.shiftKey) {
        if (Math.abs(event.deltaX) > Math.abs(event.deltaY) && canScroll()) {
          event.stopPropagation();
          const interrupted = target !== null;
          cancel();
          if (interrupted && event.cancelable) {
            // WebKit can drop the first native wheel delta after a programmatic scroll.
            const mode = event.deltaMode;
            event.preventDefault();
            const unit = mode === 1 ? 16 : mode === 2 ? track.clientWidth : 1;
            const position = track.scrollLeft;
            track.scrollLeft = position + event.deltaX * unit;
            wheelMoved ||= track.scrollLeft !== position;
          }
          deferWheelSnap();
        }
        return;
      }
      const smoothProject = projectTrack && fineHover.matches;
      if ((macSafari || smoothProject) && !event.shiftKey) {
        handleHorizontalWheel(event, smoothProject);
        return;
      }
      if (!canScroll()) return;
      const x = Math.abs(event.deltaX), y = Math.abs(event.deltaY);
      // Desktop browsers may deliver Shift+wheel already mapped onto the X axis.
      if (event.shiftKey && (y > x || (fineHover.matches && x > 0))) {
        if (homeWorks) clearWheelSnap();
        event.preventDefault();
        event.stopPropagation();
        const direction = Math.sign(y > x ? event.deltaY : event.deltaX);
        const continued = event.timeStamp - lastShift <= ie.wheelGap && direction === shiftDirection;
        lastShift = event.timeStamp;
        shiftDirection = direction;
        if (!continued) step(direction);
        return;
      }
      // The browser handles horizontal touch/wheel momentum and the page handles vertical scrolling.
      if (x > y) event.stopPropagation();
    }, { passive: false });
  }
}
var aa=()=>window.gsap,ae=e=>{let t=N.clipFrom;return`inset(${t.top*e}% ${t.right*e}% ${t.bottom*e}% ${t.left*e}%)`},na='a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
const safariPopupStrength = '--am-safari-popup-strength';

function popupBackdropFrame(layer, progress) {
  return layer.hasAttribute('data-am-safari-popup-scrim')
    ? { [safariPopupStrength]: progress * .2 }
    : { opacity: progress };
}

function prepareSafariPopupBackdrop(backdrop) {
  const footer = k('#am-footer-toolbar-edge');
  const neutral = footer?.style.getPropertyValue('--am-footer-neutral');
  const canvas = neutral || getComputedStyle(document.documentElement).backgroundColor;
  const footerStyle = footer && getComputedStyle(footer);
  if (!backdrop.hasAttribute('data-am-safari-popup-scrim')) {
    backdrop.setAttribute('data-am-safari-popup-scrim', '');
    for (const side of ['top', 'bottom']) {
      backdrop.append(amCreateSafariToolbarEdge('data-am-popup-toolbar-edge', side));
    }
  }
  for (const edge of O('[data-am-popup-toolbar-edge]', backdrop)) {
    const color = edge.dataset.amPopupToolbarEdge === 'bottom' && footerStyle?.display !== 'none'
      ? footerStyle?.backgroundColor || canvas : canvas;
    edge.style.setProperty('--am-safari-popup-edge-base', color);
  }
}

function getPopupBackdrop(root) {
  const existing = k('[data-popup-overlay]', root);
  const proposal = root.matches('[data-popup="enquiry"][data-modal="form"]');
  const safari = amUsesIPhoneSafariEdges() && typeof CSS.registerProperty === 'function'
    && (proposal || root.matches('[data-modal="company-details"]'));
  if (!proposal && !safari) return existing;

  if (!safari && !matchMedia('(max-width: 767px), (hover: none) and (pointer: coarse)').matches) {
    if (!existing?.hasAttribute('data-am-proposal-backdrop')) return existing;
    existing.remove();
    return null;
  }

  const backdrop = existing || document.createElement('div');
  if (!existing) {
    backdrop.setAttribute('data-popup-overlay', '');
    if (proposal) backdrop.setAttribute('data-am-proposal-backdrop', '');
    backdrop.setAttribute('aria-hidden', 'true');
    root.prepend(backdrop);
  }
  if (safari) prepareSafariPopupBackdrop(backdrop);
  return backdrop;
}
function enquiryCloseGlyph(card) {
  if (!card.closest('[data-popup="enquiry"][data-modal="form"]')) return null;
  if (!matchMedia('(width < 1280px), (hover: none) and (pointer: coarse)').matches) return null;
  return k(':scope > [data-modal-close] svg', card);
}

function preparePopupRevealMask(element, makeInlineBlock) {
  if (!element.parentElement.matches('.anim-mask,[data-anim-mask]')) {
    const mask = document.createElement('span');
    mask.className = 'anim-mask';
    element.before(mask);
    mask.append(element);
  }
  if (makeInlineBlock) element.style.display = 'inline-block';
}

function ra(e,t,a,r,n){
const closeGlyph = enquiryCloseGlyph(e);
const directBlock = findWhatsAppBlock(e, ':scope > .am-response-direct');
const directReveal = directBlock && prepareWhatsAppBlock(directBlock);
const o=matchMedia("(prefers-reduced-motion: reduce)").matches,i=O("[data-pop]",e).filter(item=>!directBlock?.contains(item)),s=[],c=[],u="cubic-bezier(.17,.84,.44,1)",d=(g,A,p,P,f=0,L=u)=>{const h=g.animate([A,p],{duration:P*1e3,delay:f*1e3,easing:L,fill:"both"});return c.push({node:g,animation:h,to:p}),h},l=window.innerHeight-e.getBoundingClientRect().top,v=i.map(g=>g.dataset.pop==="mask"&&getComputedStyle(g).display==="inline");if(i.forEach((g,A)=>{if(g.dataset.pop==="mask")preparePopupRevealMask(g,v[A])}),o)return{items:s,from:l,tl:{kill(){}},directReveal};const E=e.getBoundingClientRect().top,x=i.map(g=>Math.round(((g.closest('form[data-am-enquiry="popup"]')&&g.closest("[data-am-field-row]")||g).getBoundingClientRect().top-E)/8)),T=[...new Set(x)].sort((g,A)=>g-A);i.forEach((g,A)=>{if(g===closeGlyph)return;const p=g.matches('.am-form-consent[data-pop="lines"]')?"consent":g.dataset.pop,P={el:g,kind:p,row:T.indexOf(x[A])};if(p==="lines"){const f=window.SplitText.create(g,{type:"lines",mask:"lines",linesClass:"am-line"});P.split=f,P.targets=f.lines}s.push(P)});
if (directReveal) {
  const firstFormRow = s.find(({el}) => el.closest('form[data-am-enquiry="popup"]'))?.row ?? 0;
  directReveal.play(.1 + firstFormRow * .04);
}
t?d(t,popupBackdropFrame(t,0),popupBackdropFrame(t,1),.32,0,"linear"):d(a,{backgroundColor:r},{backgroundColor:n},.32,0,"linear"),d(e,{transform:"translateY("+l+"px) scale(.85)"},{transform:"translateY(0px) scale(1)"},.72),d(e,{clipPath:ae(1)},{clipPath:ae(0)},.85),s.forEach(g=>{const{el:A,kind:p,targets:P,row:f}=g,L=.1+f*.04,h="translateY("+Y.lineShift+"%)";p==="line"?(A.style.transformOrigin="0 50%",d(A,{transform:"scaleX(0)"},{transform:"scaleX(1)"},.62,L)):p==="consent"?d(A,{transform:"translateY(8px)",opacity:0},{transform:"translateY(0px)",opacity:1},.7,L):p==="mask"?d(A,{transform:h},{transform:"translateY(0%)"},.7,L):P.forEach((y,S)=>d(y,{transform:h},{transform:"translateY(0%)"},.7,L+S*.04))});let w=!0;const C=()=>{if(!w)return;w=!1;const g=c.map(({node:A,to:p})=>{const P=getComputedStyle(A);return Object.fromEntries(Object.keys(p).map(f=>[f,f===safariPopupStrength?P.getPropertyValue(f):P[f]]))});c.forEach(({node:A,animation:p},P)=>{p.cancel();
    for (const [property, value] of Object.entries(g[P])) {
      if (property === safariPopupStrength) A.style.setProperty(property, value);
      else A.style[property] = value;
    }})};return Promise.all(c.map(({animation:g})=>g.finished)).then(()=>{w&&(w=!1,c.forEach(({animation:g})=>g.cancel()),s.forEach(g=>g.split?.revert()))}).catch(()=>{}),{items:s,from:l,tl:{kill:C},directReveal}}function ia(e){let t=aa(),a=null,r=null;function n(i,s){let c=k('[data-popup="'+i+'"]');if(!c||a&&a.root===c)return;a&&o(!0),r&&(r.tl.kill(),r.done());let u=k("[data-popup-card]",c),d=getPopupBackdrop(c),l=d?null:c._amBg||(c._amBg=getComputedStyle(c).backgroundColor),v=l&&l.replace(/rgba?\(([^)]+)\)/,(b,m)=>"rgba("+m.split(",").slice(0,3).join(",")+",0)");if(c.hidden=!1,c.classList.add("is-open"),c.setAttribute("aria-hidden","false"),e.stop(),ee(u),ke(u),c.matches('[data-modal="form"]')&&typeof u.animate=="function"){const b=ra(u,d,c,v,l);a={root:c,card:u,overlay:d,bgFrom:v,trigger:s,...b};const m=k("[data-popup-focus]",u)||u;m===u&&u.setAttribute("tabindex","-1"),m.focus({preventScroll:!0});return}t.set(u,{clearProps:"transform"});
const closeGlyph = enquiryCloseGlyph(u);
const directBlock = c.matches('[data-popup="enquiry"][data-modal="form"]') ? findWhatsAppBlock(u, ':scope > .am-response-direct') : null;
const directReveal = directBlock && prepareWhatsAppBlock(directBlock);
let E=u.getBoundingClientRect().top,x=O("[data-pop]",u).filter(item=>!directBlock?.contains(item)),T=c.matches('[data-modal="form"]'),w=T&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,C=T?x.map(b=>b.dataset.pop==="mask"?getComputedStyle(b).display:void 0):[],g=T?.04:N.step,A=T?.1:N.contentAt,p=T?x.map(b=>b.closest('form[data-am-enquiry="popup"]')):[],P=x.map((b,m)=>{let M=p[m]&&b.closest("[data-am-field-row]");return Math.round(((M||b).getBoundingClientRect().top-E)/8)}),f=[...new Set(P)].sort((b,m)=>b-m),L=x.map((b,m)=>{if(b===closeGlyph){preparePopupRevealMask(b,C[m]==="inline");return null}let M=T&&b.matches('.am-form-consent[data-pop="lines"]')?"consent":b.getAttribute("data-pop"),D;return M==="line"?(t.set(b,{scaleX:0,transformOrigin:"0 50%"}),D={el:b,kind:M}):M==="consent"?(t.set(b,{opacity:0,y:w?0:8}),D={el:b,kind:M}):D=K(b,M,!1,C[m]),D.row=f.indexOf(P[m]),D}),h=window.innerHeight-E,y=t.timeline();d?y.fromTo(d,popupBackdropFrame(d,0),{...popupBackdropFrame(d,1),duration:N.overlay,ease:"none"},0):y.fromTo(c,{backgroundColor:v},{backgroundColor:l,duration:T?w?0:.32:N.overlay,ease:"none"},0),y.fromTo(u,{y:h,scale:N.scaleFrom},{y:0,scale:1,duration:T?w?0:.72:N.card,ease:"am-soft"},0),y.fromTo(u,{clipPath:ae(1)},{clipPath:ae(0),duration:T?w?0:.85:N.clipDur,ease:"am-soft"},0),L.forEach((b,m)=>{if(!b)return;let M=p[m],D=T?b.kind==="line"?.62:.7:b.kind==="line"?N.lineDur:q.reveal,I=w?0:D,F=w?0:A+b.row*g;b.kind==="line"?y.to(b.el,{scaleX:1,duration:I,ease:"am-soft"},F):b.kind==="mask"?y.to(b.el,{yPercent:0,duration:I,ease:"am-soft"},F):b.kind==="consent"?y.to(b.el,{y:0,opacity:1,duration:w?0:I,ease:"am-soft",clearProps:"transform,opacity"},F):y.to(b.targets,{yPercent:0,duration:I,ease:"am-soft",stagger:w?0:g},F)});if(directReveal){const row=L.find((item,index)=>item&&p[index])?.row??0;directReveal.play(w?0:A+row*g);}
y.eventCallback("onComplete",()=>{L.forEach(b=>b?.split?.revert()),t.set(u,{clearProps:"transform,clipPath"})}),a={root:c,card:u,overlay:d,bgFrom:v,tl:y,items:L.filter(Boolean),from:h,trigger:s,directReveal};let S=k("[data-popup-focus]",u)||u;S===u&&u.setAttribute("tabindex","-1"),S.focus({preventScroll:!0})}function o(i){if(!a)return;let s=a;a=null,s.tl.kill();s.directReveal?.pause();const closeGlyph=enquiryCloseGlyph(s.card);let c=()=>{s.items.forEach(l=>{l.split&&l.split.revert(),t.set(l.el,{clearProps:l.kind==="consent"?"transform,opacity":"transform"})}),t.set(s.card,{clearProps:"transform,opacity,clipPath"}),t.set(s.overlay||s.root,{clearProps:s.overlay?"opacity":"backgroundColor"}),s.root.classList.remove("is-open"),s.root.hidden=!0,s.overlay?.style.removeProperty(safariPopupStrength),s.root.setAttribute("aria-hidden","true"),closeGlyph&&t.set(closeGlyph,{clearProps:"opacity"}),s.directReveal?.reset(),e.start(),s.trigger&&s.trigger.focus&&s.trigger.focus({preventScroll:!0})};if(i||s.root.matches('[data-modal="form"]')&&matchMedia("(prefers-reduced-motion: reduce)").matches){c();return}let u=t.timeline({onComplete:()=>{r=null,c()}});r={tl:u,done:()=>{r=null,c()}};
s.items.forEach(l=>{if(l.el===closeGlyph){t.set(l.el,{clearProps:"transform"});return}let v=l.row*N.closeStep,E={duration:N.closeItems,ease:N.closeItemsEase};if(l.kind==="line"){u.to(l.el,{scaleX:0,...E},v);return}if(l.kind==="mask"){u.to(l.el,{yPercent:Y.lineShift,...E},v);return}if(l.kind==="consent"){u.to(l.el,{opacity:0,...E},v);return}(!l.split||!l.split.isSplit)&&(l.split=window.SplitText.create(l.el,{type:"lines",mask:"lines",linesClass:"am-line"}),l.targets=l.split.lines),u.to(l.targets,{yPercent:Y.lineShift,stagger:N.closeStep,...E},v)});let d=s.items.length?N.closeCardAt:0;
if(closeGlyph){
  const interruptedOpening = (s.card.style.clipPath.match(/[0-9.]+(?=%)/g) || []).some(value=>Number(value)>0);
  if(interruptedOpening)t.set(closeGlyph,{opacity:0});
  else u.to(closeGlyph,{opacity:0,duration:.16,ease:"power1.out"},d);
}
s.card.style.clipPath||t.set(s.card,{clipPath:ae(0)}),u.to(s.card,{y:s.from,scale:N.scaleTo,clipPath:ae(N.clipTo),duration:N.close,ease:N.closeEase},d),u.to(s.overlay||s.root,s.overlay?{...popupBackdropFrame(s.overlay,0),duration:N.close*.8,ease:"none"}:{backgroundColor:s.bgFrom,duration:N.close*.8,ease:"none"},d+N.close*.2)}return document.addEventListener("click",i=>{let s=i.target.closest('[data-popup-open]:not([data-popup-open=""])');if(s){i.preventDefault(),n(s.getAttribute("data-popup-open"),s);return}a&&(i.target.closest("[data-popup-close]")||i.target===a.root)&&(i.preventDefault(),o())}),document.addEventListener("wheel",i=>{!a||i.ctrlKey||a.card.contains(i.target)||(a.card.scrollTop+=i.deltaY*(i.deltaMode===1?16:i.deltaMode===2?a.card.clientHeight:1))},{passive:!0}),document.addEventListener("keydown",i=>{if(!a)return;if(i.key==="Escape"){o();return}if(i.key!=="Tab")return;let s=O(na,a.card).filter(d=>d.offsetParent!==null);if(!s.length)return;let c=s[0],u=s[s.length-1];i.shiftKey&&(document.activeElement===c||document.activeElement===a.card)?(i.preventDefault(),u.focus()):!i.shiftKey&&document.activeElement===u&&(i.preventDefault(),c.focus())}),{open:n,close:o}}function prepareNumbersWordmark(wordmark, mask, section, gsap, scrollTrigger, ease, clamp) {
  const original = wordmark.textContent;
  const name = original.replace(/\.\s*yacht services\s*$/i, '').trim();
  wordmark.style.visibility = 'visible';
  const media = gsap.matchMedia();
  media.add({
    compact: '(width < 1280px)',
    desktop: '(width >= 1280px)',
    static: '(prefers-reduced-motion: reduce), (forced-colors: active)',
  }, ({ conditions }) => {
    wordmark.textContent = conditions.compact ? original : name;
    if (conditions.static) return;
    const touch = matchMedia('(pointer:coarse) and (hover:none)').matches;
    if (touch) {
      amTouchScrollStyles();
      mask.setAttribute('data-am-scroll-layer', '');
    }

    const split = window.SplitText.create(wordmark, { type: 'chars', charsClass: 'am-char' });
    const chars = split.chars.filter(char => char.textContent.trim());
    gsap.set(split.chars, { display: 'inline-block' });
    gsap.set(chars, { yPercent: 100 });
    gsap.set(wordmark, { x: 0, ...(touch && { force3D: true }) });
    const setX = gsap.quickSetter(wordmark, 'x', 'px');
    const setY = chars.map(char => gsap.quickSetter(char, 'yPercent'));
    const current = chars.map(() => 100);
    const targets = chars.map(() => 100);
    const revealDistance = 1 - parseFloat(re.enterEnd) / 100;
    let geometry;
    let ticking = false;

    const paint = () => {
      const follow = 1 - Math.pow(1 - re.follow, gsap.ticker.deltaRatio(60) || 1);
      let moving = false;
      current.forEach((value, index) => {
        let next = value + (targets[index] - value) * follow;
        if (Math.abs(targets[index] - next) < .05) next = targets[index];
        else moving = true;
        if (next !== value) setY[index](next);
        current[index] = next;
      });
      if (!moving) {
        gsap.ticker.remove(paint);
        ticking = false;
      }
    };

    const render = progress => {
      if (!geometry) return;
      if (conditions.compact) {
        const {
          viewportWidth, totalScroll, referenceTravel, glyphScale, baseLeft, maskOffset, revealHeight, mids,
        } = geometry;
        const referenceX = -referenceTravel * progress;
        const entry = clamp((progress * totalScroll - maskOffset) / revealHeight);
        const front = viewportWidth * entry - (baseLeft + referenceX);
        const revealWidth = viewportWidth * (1 - re.fullAt);
        mids.forEach((mid, index) => {
          targets[index] = 100 * (1 - ease(clamp((front - mid / glyphScale) / revealWidth)));
        });
        // Keep the larger painted glyph under the same reveal front as its preview-sized counterpart.
        setX(referenceX - (glyphScale - 1) * Math.max(0, front));
      } else {
        const {
          travel, overhang, totalScroll, passHeight, revealHeight,
          viewportWidth, baseLeft, maskOffset, mids, referenceRate, endRevealTravel,
        } = geometry;
        const scroll = progress * totalScroll;
        const pass = clamp(scroll / passHeight);
        const fromMask = scroll - maskOffset;
        const entry = clamp(fromMask / revealHeight);
        // Keep the preview's horizontal pace through mask entry, then settle the short line.
        const phase = clamp((fromMask - revealHeight) / (passHeight - maskOffset - revealHeight));
        const settle = phase * phase * (3 - 2 * phase);
        const referenceX = Math.min(overhang, referenceRate) * pass;
        const x = overhang
          ? -(referenceX + (overhang - referenceX) * settle)
          : travel * (1 - 2 * progress);

        // Use the preview's moving viewport window independently of the visible line's end stop.
        const openingTravel = Math.min(endRevealTravel, referenceRate * pass);
        const revealTravel = openingTravel + (endRevealTravel - openingTravel) * settle;
        const wordLeft = baseLeft - revealTravel + (1 - entry) * viewportWidth;
        const revealWidth = viewportWidth * (1 - re.fullAt);
        mids.forEach((mid, index) => {
          targets[index] = 100 * (1 - ease(clamp((viewportWidth - (wordLeft + mid)) / revealWidth)));
        });
        setX(x);
      }
      if (!ticking && targets.some((value, index) => value !== current[index])) {
        ticking = true;
        gsap.ticker.add(paint);
      }
    };

    const measure = trigger => {
      const viewport = window.innerHeight;
      const wordBounds = wordmark.getBoundingClientRect();
      const bounds = mask.getBoundingClientRect();
      const width = Math.min(document.documentElement.clientWidth, bounds.right) - Math.max(0, bounds.left);
      if (!viewport || !width || !wordBounds.width || chars.length < 2) return;
      const distance = trigger.end - trigger.start;
      const screenPerPass = distance / viewport;
      if (screenPerPass <= 0) return;
      const mids = chars.map(char => {
        const rect = char.getBoundingClientRect();
        return rect.left - wordBounds.left + rect.width / 2;
      });
      const viewportWidth = window.innerWidth;
      const baseLeft = wordBounds.left - gsap.getProperty(wordmark, 'x');
      const revealHeight = viewport * revealDistance;
      if (conditions.compact) {
        // The fluid preview's full line measures 3.86 viewport widths.
        const referenceWidth = 3.86 * viewportWidth;
        geometry = {
          viewportWidth,
          totalScroll: distance,
          referenceTravel: (referenceWidth - viewportWidth) * re.travel,
          glyphScale: wordmark.scrollWidth / referenceWidth,
          baseLeft,
          maskOffset: bounds.top - section.getBoundingClientRect().top,
          revealHeight,
          mids,
        };
        render(trigger.progress);
        return;
      }
      const overhang = Math.max(0, wordBounds.width - width);
      const travel = Math.max(0, Math.min(width * .03, (width - wordBounds.width) / 2 - 12));
      const totalScroll = distance;
      const maskOffset = bounds.top - section.getBoundingClientRect().top;
      const passHeight = Math.min(maskOffset + viewport + bounds.height / 4, totalScroll);
      if (passHeight <= maskOffset + revealHeight) return;
      // Client preview's source line measured 3.86 viewport widths across breakpoints.
      const referenceRate = (3.86 - 1) * viewportWidth * re.travel * passHeight / totalScroll;
      const endEntry = clamp((passHeight - maskOffset) / revealHeight);
      const endRevealTravel = Math.max(0, mids.at(-1) + viewportWidth * (1 - re.fullAt) - viewportWidth * endEntry + baseLeft);
      geometry = {
        travel, overhang, totalScroll, passHeight, revealHeight, viewportWidth,
        baseLeft, maskOffset, mids, referenceRate, endRevealTravel,
      };
      render(trigger.progress);
    };

    const trigger = scrollTrigger.create({
      id: 'am-numbers-wordmark-pass',
      trigger: section,
      start: 'top bottom',
      end: 'bottom top',
      invalidateOnRefresh: true,
      onUpdate: self => render(self.progress),
      onRefresh: measure,
    });
    if (!geometry) measure(trigger);

    const refreshFonts = () => trigger.refresh();
    document.fonts?.addEventListener('loadingdone', refreshFonts);
    return () => {
      gsap.ticker.remove(paint);
      document.fonts?.removeEventListener('loadingdone', refreshFonts);
      if (touch) mask.removeAttribute('data-am-scroll-layer');
      split.revert();
    };
  });
}
function oa(){let e=window.gsap,t=window.ScrollTrigger,a=e.parseEase(re.ease),r=e.utils.clamp(0,1);O("[data-marquee]").forEach(n=>{let o=n.closest("[data-marquee-mask]")||n.parentNode,i=n.closest("[data-marquee-scope]")||o.parentNode;
  if (n.matches('.am-numbers-wordmark')) {
    prepareNumbersWordmark(n, o, i, e, t, a, r);
    return;
  }
  n.style.visibility = 'visible';
let s=window.SplitText.create(n,{type:"chars",charsClass:"am-char"}),c=s.chars.filter(y=>y.textContent.trim());e.set(s.chars,{display:"inline-block",yPercent:100});let u=c.map(y=>e.quickSetter(y,"yPercent")),d=c.map(()=>100),l=[],v=!0,E=!1,x=0,T,w,C,g,A=0,p=0,P=matchMedia("(pointer:coarse)").matches&&n.matches(".am-numbers-wordmark")&&n.closest(".section_home-numbers");
  const touchLayer=P&&matchMedia("(hover:none)").matches;
  if(touchLayer){amTouchScrollStyles();o.setAttribute("data-am-scroll-layer","")}
  const f=()=>{v=!0;let y=n.getBoundingClientRect().left;l=c.map(S=>{let b=S.getBoundingClientRect();return b.left-y+b.width/2})};e.to(n,{x:()=>-Math.max(0,n.scrollWidth-window.innerWidth)*re.travel,ease:"none",...(touchLayer&&{force3D:true}),scrollTrigger:{trigger:i,start:"top bottom",end:"bottom top",scrub:!0,invalidateOnRefresh:!0,onRefresh:f}});
  let L=t.create({trigger:o,start:'top bottom',end:'top '+re.enterEnd});
  let h=t.create({trigger:i,start:'top bottom',end:'bottom top'});
  f();
  e.ticker.add(()=>{
    if(!h.isActive){v=!0;return}
const y=window.innerWidth,S=e.getProperty(n,"x"),b=window.scrollY,m=L.progress,M=v||y!==C;if((M||S!==T||b!==w||m!==g)&&(P&&M&&(A=n.getBoundingClientRect().left-S,p=window.scrollX),v=!1,E=!1,C=y,T=S,w=b,g=m,x=P?A+S-(window.scrollX-p):n.getBoundingClientRect().left),E)return;let D=y*(1-re.fullAt),I=x+(1-m)*y,F=1-Math.pow(1-re.follow,e.ticker.deltaRatio(60)||1);E=!0;for(let B=0;B<c.length;B++){let z=100*(1-a(r((y-(I+l[B]))/D))),X=d[B];d[B]+=(z-d[B])*F,Math.abs(z-d[B])<.05?d[B]=z:E=!1,d[B]!==X&&u[B](d[B])}})})}function sa(){let e=k("[data-header] [data-service-disclosure]");if(!e)return;if(k("[data-header-icon]",e)){k("[data-roll]",e)?.setAttribute("data-roll-manual","");return}if(!e.hasAttribute("data-roll"))return;let t=document.createElement("span");t.setAttribute("data-roll",""),t.setAttribute("data-roll-manual",""),t.append(...e.childNodes),e.removeAttribute("data-roll"),e.append(t),e.insertAdjacentHTML("beforeend",'<span data-clip><svg data-header-icon viewBox="0 0 16 16" aria-hidden="true"><path d="M7.33333 7.33333V3.33333H8.66667V7.33333H12.6667V8.66667H8.66667V12.6667H7.33333V8.66667H3.33333V7.33333H7.33333Z" fill="currentColor"/></svg></span>')}const amAdaptiveNavQuery = "(width < 1280px), (pointer: coarse) and (hover: none)";
function la(){let e=window.gsap,t=k("[data-header]"),a=k("[data-services-submenu]"),r=t&&k("[data-service-disclosure]",t);if(!a||!r)return;let n=k("[data-submenu-panel]",a)||a.firstElementChild,o=k("[data-header-icon] > path",r);o&&e.set(o,{transformOrigin:"50% 50%"});let i=window.matchMedia(amAdaptiveNavQuery),s=window.matchMedia("(prefers-reduced-motion: reduce)"),c=k("[data-menu-services]",a),u=!1,d=0,l=!1,v=!1,E=null,x,T,w,C;a.hidden=!0,a.removeAttribute("data-ui-open"),r.setAttribute("aria-haspopup","true"),r.setAttribute("aria-expanded","false"),c&&(c.inert=!0);let g=()=>O("[data-menu-services] a",a);function A(){if(!E){if(!g().length)return[];E=window.SplitText.create(g(),{type:"lines",mask:"lines",linesClass:"am-line"})}return E.lines}let p=k("[data-roll]",r)||r,P=()=>n.style.setProperty("--am-submenu-x",Math.round(p.getBoundingClientRect().left-n.getBoundingClientRect().left)+"px");function f(){a.hidden=!0,a.removeAttribute("data-ui-open"),T?.kill()}function L(m){let M=A(),D=g();T=e.timeline(),M.length&&T.fromTo(M,{yPercent:Y.lineShift},{yPercent:0,duration:m(q.reveal),ease:"am-soft",stagger:m(q.step)},m(H.linksAt)),D.length&&T.fromTo(D,{"--am-line":0},{"--am-line":1,duration:m(N.lineDur),ease:"am-soft",stagger:m(q.step)},m(H.linksAt))}function h(m,M){if(p===r)return;k(":scope > .roll",p)||De(p);let D=k(".roll-stack",p),I=k(".roll-ul",p);w?.kill(),C?.kill(),w=e.to(D,{yPercent:m?-50:0,duration:M(q.hover),ease:"am-soft",onComplete:m?void 0:()=>e.set(I,{scaleX:0,force3D:!1})}),m&&(C=e.to(I,{scaleX:1,force3D:!1,duration:M(q.reveal),delay:M(q.step),ease:"am-soft"}))}function y(m,M=!1){if(clearTimeout(d),m?u||i.matches:a.hidden||!u&&!M)return;u=m,r.setAttribute("aria-expanded",String(m)),c&&(c.inert=!m),t.classList.toggle("is-menu-open",m),x?.kill();let D=I=>M||s.matches?0:I;if(h(m,D),m){document.dispatchEvent(new CustomEvent("am-overlay-open",{detail:a}));let I=a.hidden;a.hidden=!1,a.setAttribute("data-ui-open",""),P(),I&&(e.set(a,{opacity:0}),e.set(n,{opacity:0,y:-H.shift}),L(D))}x=e.timeline({onComplete:m?void 0:f}).to(a,{opacity:m?1:0,duration:D(m?H.fade:H.close),ease:"none"},0).to(n,{opacity:m?1:0,y:m?0:-H.shift,duration:D(m?q.hover:H.close),ease:"am-soft"},0),o&&x.to(o,{rotation:m?-45:0,duration:D(m?q.hover:H.close),ease:"am-soft"},0),(M||s.matches)&&x.progress(1)}let S=()=>{clearTimeout(d),d=setTimeout(()=>y(!1),H.leaveDelay)};r.addEventListener("pointerenter",m=>{$(m)&&y(!0)}),r.addEventListener("pointerleave",m=>{$(m)&&S()}),n.addEventListener("pointerenter",m=>{$(m)&&y(!0)}),n.addEventListener("pointerleave",m=>{$(m)&&S()}),r.addEventListener("pointerdown",()=>{l=!0,setTimeout(()=>{l=!1},0)}),r.addEventListener("focus",()=>{!l&&!v&&y(!0)}),r.addEventListener("click",m=>{!i.matches&&(m.preventDefault(),y(!u))}),r.addEventListener("keydown",m=>{if(!i.matches&&m.key===" ")m.preventDefault(),y(!u);else if(m.key==="Tab"&&!m.shiftKey&&u){let M=k("a",n);M&&(m.preventDefault(),M.focus())}}),O("a, button",t).filter(m=>m!==r).forEach(m=>{m.addEventListener("pointerenter",M=>{$(M)&&y(!1)})}),a.addEventListener("click",m=>{(m.target===a||m.target.closest("a"))&&y(!1)}),document.addEventListener("focusin",m=>{u&&m.target!==r&&!n.contains(m.target)&&y(!1)}),document.addEventListener("keydown",m=>{m.key!=="Escape"||!u||(m.preventDefault(),v=!0,r.focus({preventScroll:!0}),v=!1,y(!1,!0))});let b=()=>{u&&y(!1)};window.addEventListener("wheel",b,{passive:!0}),window.addEventListener("touchmove",b,{passive:!0}),document.addEventListener("keydown",m=>{u&&["PageDown","PageUp","ArrowDown","ArrowUp","Home","End"].includes(m.key)&&y(!1)}),i.addEventListener("change",()=>y(!1,!0)),s.addEventListener("change",()=>{s.matches&&(!u&&!a.hidden&&y(!1,!0),x?.progress(1),T?.progress(1),w?.progress(1),C?.progress(1))}),document.addEventListener("am-header-hide",()=>y(!1)),document.addEventListener("am-overlay-open",m=>{m.detail!==a&&y(!1,!0)}),document.addEventListener("am:route-cover",m=>{m.detail===a&&y(!1)})}function ca(e){let t=window.gsap,a=k("[data-adaptive-menu]"),r=()=>k("[data-menu-open]");if(!a||a._amMenu)return;a._amMenu=!0;let n=k("[data-header]"),o=n&&k('a[href="/"]',n),i=k('[role="dialog"]',a)||a.firstElementChild,s=window.matchMedia(amAdaptiveNavQuery),c=h=>h.classList.contains("am-home-services-caption"),u=h=>h.matches("nav > a"),d=!1,l=!1,v=null,E=null,x=[],T=null,w=[],C="",g=()=>{x.forEach(h=>h.kill()),x=[],T&&T.kill()};function A(){let h=[];return O("nav",i).forEach(y=>{let S=y.previousElementSibling;S&&S.tagName!=="NAV"&&S.getClientRects().length&&h.push(S),O("a",y).filter(b=>b.getClientRects().length).forEach(b=>h.push(b))}),h}function p(h){return(!v||E!==h.map(y=>y.textContent).join("|"))&&(v&&v.revert(),v=window.SplitText.create(h,{type:"lines",mask:"lines",linesClass:"am-line"}),E=h.map(y=>y.textContent).join("|")),h.map(y=>O(".am-line",y))}function P(h){if(h===l)return;l=h;let y=document.documentElement;if(h){C=y.style.overflow,y.style.overflow="hidden",e&&e.stop();let S=m=>{for(;m&&m.parentElement&&m.parentElement!==document.body;)m=m.parentElement;return m},b=[S(a),S(n)];w=[...document.body.children].filter(m=>!b.includes(m)&&!["SCRIPT","STYLE"].includes(m.tagName)).map(m=>[m,m.inert]),w.forEach(([m])=>{m.inert=!0})}else w.forEach(([S,b])=>{S.inert=b}),w=[],y.style.overflow=C,e&&e.start()}function f(h,y){let S=r();if(!S)return;S.setAttribute("aria-expanded",String(h)),S.setAttribute("aria-label",h?"Close menu":"Open menu");let b=k("[data-roll]",S),m=k("[data-header-icon]",S),M=getComputedStyle(i).color,D=getComputedStyle(n).color,I=k("[data-header-email]",n),F=i.getBoundingClientRect().left-1,B=X=>X&&X.getClientRects().length&&X.getBoundingClientRect().left>=F,z=[S].concat([I,o].filter(B));if(y){b&&fe(b,h,!1),t.killTweensOf(z.concat(m||[])),m&&t.set(m,{rotation:h?-45:0}),t.set(z,h?{color:M}:{clearProps:"color"});return}b&&fe(b,h,!1),m&&x.push(t.to(m,{rotation:h?-45:0,duration:q.hover,ease:"am-soft"})),x.push(t.to(z,h?{color:M,duration:q.hover,ease:"am-soft"}:{color:D,duration:H.close,ease:"am-soft",clearProps:"color"})),h||[I,o].filter(X=>X&&!z.includes(X)).forEach(X=>t.set(X,{clearProps:"color"}))}const reducedMenuMotion = matchMedia('(prefers-reduced-motion: reduce)');
    const menuEdgeAlpha = '--am-menu-edge-alpha';
    const menuEdges = () => O('[data-am-menu-toolbar-edge]');
    function prepareMenuEdges() {
      const edges = menuEdges();
      if (!edges.length) return;
      const footer = k('#am-footer-toolbar-edge');
      const neutral = footer?.style.getPropertyValue('--am-footer-neutral') ||
        getComputedStyle(document.documentElement).backgroundColor;
      const footerStyle = footer && getComputedStyle(footer);
      const footerColor = footerStyle && footerStyle.display !== 'none' ? footerStyle.backgroundColor : neutral;
      const footerBounds = footerColor !== neutral && k('footer.am-footer')?.getBoundingClientRect();
      const footerCoversTop = footerBounds && footerBounds.top <= 0 && footerBounds.bottom > 0;
      for (const edge of edges) {
        const color = edge.dataset.amMenuToolbarEdge === 'bottom' || footerCoversTop ? footerColor : neutral;
        edge.style.setProperty('--am-menu-edge-base', color);
        edge.style.setProperty(menuEdgeAlpha, '1');
      }
    }
    function fadeMenu(timeline, alpha) {
      const timing = { duration: H.close, ease: 'am-soft' };
      timeline.to(a, { opacity: alpha, ...timing }, 0);
      const edges = menuEdges();
      if (edges.length) timeline.to(edges, { [menuEdgeAlpha]: alpha, ...timing }, 0);
    }
    function L(h,y,S,b){if(h?d||!s.matches:a.hidden||!d&&!y)return;if(d=h,g(),h||f(!1,y||reducedMenuMotion.matches),h){document.dispatchEvent(new CustomEvent("am-overlay-open",{detail:a}));let D=a.hidden;D&&prepareMenuEdges();a.hidden=!1,D&&(a.scrollTop=0,i.scrollTop=0),a.setAttribute("data-ui-open",""),i.inert=!1,document.dispatchEvent(new CustomEvent("am-adaptive-menu-state",{detail:true})),f(!0,reducedMenuMotion.matches),P(!0);let I=A(),F=D?p(I):I.map(B=>O(".am-line",B));D&&(t.set(i,{opacity:0,y:-H.shift}),t.set(F.flat(),{yPercent:Y.lineShift}),t.set(F.filter((B,z)=>c(I[z])).flat(),{visibility:"hidden"}),t.set(I,{"--am-line":0})),T=t.timeline().to(i,{opacity:1,y:0,duration:q.hover,ease:"am-soft",clearProps:"transform"},0),I.forEach((B,z)=>{let X=H.linksAt+z*q.step;c(B)&&T.set(F[z],{clearProps:"visibility"},X),T.to(F[z],{yPercent:0,duration:q.reveal,ease:"am-soft"},X),u(B)&&T.to(B,{"--am-line":1,duration:N.lineDur,ease:"am-soft"},X)}),D||fadeMenu(T,1);if(reducedMenuMotion.matches)T.progress(1);i.focus({preventScroll:!0});return}let m=()=>{a.hidden=!0,a.removeAttribute("data-ui-open"),i.inert=!1,t.set([a,i],{clearProps:"opacity,transform"}),P(!1),document.dispatchEvent(new CustomEvent("am-adaptive-menu-state",{detail:false})),S?.()};if(y){m();return}let M=r();M&&!b&&M.focus({preventScroll:!0}),i.inert=!0,T=t.timeline({onComplete:b?void 0:m})
        .to(i,{...(b&&{opacity:0}),y:-H.shift,duration:H.close,ease:"am-soft"},0);
      if(!b)fadeMenu(T,0);
      if(reducedMenuMotion.matches)T.progress(1)}document.addEventListener("click",h=>{if(yt()){(a.contains(h.target)||h.target.closest("[data-menu-open]"))&&h.preventDefault();return}if(h.target.closest("[data-menu-open]")){h.preventDefault(),L(!d);return}if(d)if(h.target.closest("[data-menu-close]"))h.preventDefault(),L(!1);else if(h.target===a)L(!1);else{let y=h.target.closest('a[href]:not([role="button"])');if(!y||!i.contains(y))return;let S=Ie(h,y,a);if(S)h.preventDefault(),be(S,e,a);else if(!h.defaultPrevented&&h.button===0&&!h.metaKey&&!h.ctrlKey&&!h.shiftKey&&!h.altKey&&!y.hasAttribute("download")&&(!y.target||y.target==="_self")){let b=new URL(y.href,location.href);b.origin===location.origin&&b.pathname===location.pathname&&b.search===location.search&&b.hash||y.hasAttribute("data-scroll-to")?(h.preventDefault(),h.stopImmediatePropagation(),L(!1,!1,()=>y.click())):L(!1)}}},!0),document.addEventListener("keydown",h=>{if(!(!d||yt())){if(h.key==="Escape")h.preventDefault(),L(!1);else if(h.key==="Tab"){let y=[r()].concat(O('a[href], button:not([disabled]), [tabindex="0"]',i)).filter(S=>S&&S.getClientRects().length&&getComputedStyle(S).visibility!=="hidden");if(!y.length)return;h.shiftKey&&document.activeElement===y[0]?(h.preventDefault(),y[y.length-1].focus()):!h.shiftKey&&document.activeElement===y[y.length-1]&&(h.preventDefault(),y[0].focus())}}}),document.addEventListener("am-overlay-open",h=>{h.detail!==a&&!a.hidden&&L(!1,!0)}),document.addEventListener("am:route-cover",h=>{h.detail===a&&L(!1,!1,void 0,!0)}),s.addEventListener("change",()=>L(!1,!0)),reducedMenuMotion.addEventListener("change",()=>{if(reducedMenuMotion.matches)T?.progress(1)}),window.addEventListener("pageshow",h=>{h.persisted&&L(!1,!0)})}const amTouchFooterCovers=new WeakMap;
window.amPrepareTouchFooter=function(stripe){
  if(amTouchFooterCovers.has(stripe)||
    !matchMedia("(pointer:coarse) and (hover:none) and (prefers-reduced-motion:no-preference)").matches||
    typeof stripe.animate!=="function")return;
  const cover=document.createElement("div");
  const background=getComputedStyle(stripe.parentElement).backgroundColor;
  cover.style.cssText="position:absolute;inset:0;transform-origin:right center;background:"+background;
  stripe.append(cover);
  amTouchFooterCovers.set(stripe,cover);
};

window.amRevealTouchFooter=function(stripe){
  const cover=amTouchFooterCovers.get(stripe);
  if(!cover)return false;
  amTouchFooterCovers.delete(stripe);
  const remove=()=>cover.remove();
  if(matchMedia("(prefers-reduced-motion:reduce)").matches){remove();return true}
  try{
    cover.animate(
      [{transform:"scaleX(1)"},{transform:"scaleX(0)"}],
      {duration:amUsesIPhoneSafariEdges()?600:1200,easing:"cubic-bezier(.25,.46,.45,.94)",fill:"both"}
    ).finished.then(remove,remove);
  }catch{remove()}
  return true;
};

function amTouchScrollStyles(){
  if(document.getElementById("am-touch-scroll-styles"))return;
  const style=document.createElement("style");
  style.id="am-touch-scroll-styles";
  style.textContent=`
    @media (pointer:coarse) and (hover:none) {
      .am-numbers-wordmark-mask[data-am-scroll-layer] {
        -webkit-mask-image:none;
        mask-image:none;
        isolation:isolate;
      }
      .am-numbers-wordmark-mask[data-am-scroll-layer]::after {
        display:block;
        inset:38% 0 0;
        background:linear-gradient(to bottom, rgb(255 244 222 / 0), #fff4de);
      }
    }
    @keyframes am-photo-parallax-scroll {
      from { transform:translate3d(0, calc(-1 * var(--am-photo-travel)), 0); }
      to { transform:translate3d(0, var(--am-photo-travel), 0); }
    }
    @media (prefers-reduced-motion:no-preference) {
      [data-am-native-photo-scroll] { view-timeline-name:--am-photo-scroll; }
      [data-am-native-photo-scroll] > [data-parallax-image] {
        animation:am-photo-parallax-scroll 1ms linear both;
        animation-timeline:--am-photo-scroll;
        animation-range:cover;
      }
    }
  `;
  document.head.append(style);
}

function amNativePhotoScroll(frame,image,travel){
  if(!CSS.supports("animation-timeline: --am-photo-scroll")||
     !CSS.supports("animation-range: cover")||
     !CSS.supports("view-timeline-name: --am-photo-scroll")||
     !("ResizeObserver" in window))return false;
  amTouchScrollStyles();
  const measure=()=>image.style.setProperty("--am-photo-travel",travel()/2+"px");
  measure();
  frame.setAttribute("data-am-native-photo-scroll","");
  new ResizeObserver(measure).observe(frame);
  window.addEventListener("resize",measure,{passive:true});
  return true;
}

function da(){const e=O(".am-filler-media[data-parallax-frame], .am-home-form-media[data-parallax-frame]");if(e.length&&"IntersectionObserver"in window){const t=window.matchMedia("(prefers-reduced-motion: reduce)"),a=new IntersectionObserver(r=>{for(const{target:n,isIntersecting:o}of r){if(!o)continue;a.unobserve(n);const i=n.querySelector("img[loading=lazy]");i&&(i.fetchPriority="low",i.loading="eager",!(!i.decode||t.matches||i.complete&&i.naturalWidth)&&(i.style.opacity="0",i.decode().then(()=>{const s=n.getBoundingClientRect();!t.matches&&s.bottom>0&&s.top<window.innerHeight?window.gsap.to(i,{opacity:1,duration:.18,ease:"none",clearProps:"opacity"}):i.style.removeProperty("opacity")},()=>i.style.removeProperty("opacity"))))}},{rootMargin:location.pathname==="/"?"3200px 0px":"1000px 0px"});e.forEach(r=>a.observe(r))}O("[data-parallax-frame]").forEach(t=>{const a=k("[data-parallax-image]",t);if(!a)return;const r=e.includes(t),n=r&&k(".section_home-filler .am-filler-media"),o=()=>{const s=t.offsetHeight,c=n?.offsetHeight||window.innerHeight;return Math.min(Xe.speed*(c+s),2*s*Xe.room/100)};
  const touchPhoto=r&&matchMedia("(pointer:coarse) and (hover:none)").matches;
  if(touchPhoto&&amNativePhotoScroll(t,a,o))return;
  const create=()=>{const layer=r?{force3D:!0}:{};return window.gsap.fromTo(a,{y:()=>-o()/2,...layer},{y:()=>o()/2,ease:"none",...layer,scrollTrigger:{trigger:t,start:"top bottom",end:"bottom top",scrub:touchPhoto ? .18 : !0,invalidateOnRefresh:!0}})};
  if(touchPhoto)window.gsap.matchMedia().add("(prefers-reduced-motion: no-preference)",()=>{create()});
  else create()})}function ua(){let e='form[data-am-enquiry] select[name="area_of_interest"]',t=document.createElement("canvas").getContext("2d"),a=[];for(let n of document.querySelectorAll(e)){let o=Array.from(n.options).find(l=>l.value==="");if(!o||n.closest("[data-am-service-control]"))continue;let i=n.value,s=document.createElement("span");s.dataset.amServiceControl="";let c=document.createElement("span");c.dataset.amServicePlaceholder="",c.setAttribute("aria-hidden","true"),c.textContent=o.textContent.trim();for(let l of["data-anim","data-pop"])n.hasAttribute(l)&&(s.setAttribute(l,n.getAttribute(l)),n.removeAttribute(l));o.remove(),n.value=i,n.before(s),s.append(n,c);let u=()=>{let l=getComputedStyle(n),{fontSize:v,fontFamily:E,fontStyle:x,fontWeight:T,lineHeight:w,letterSpacing:C,color:g,paddingInlineStart:A}=l;if(Object.assign(c.style,{fontSize:v,fontFamily:E,fontStyle:x,fontWeight:T,lineHeight:w,letterSpacing:C,color:g}),s.style.setProperty("--am-service-padding",A),!t)return;t.font=`${x} ${T} ${v} ${E}`;let p=parseFloat(C)||0,P=n.selectedOptions[0]?.text||c.textContent,f=t.measureText(P).width+Math.max(0,P.length-1)*p;const iconWidth = parseFloat(l.backgroundSize);
    const paddingStart = parseFloat(A) || 0;
    const paddingEnd = Number.isFinite(iconWidth) ? iconWidth : parseFloat(l.paddingInlineEnd) || 0;
    if (Number.isFinite(iconWidth)) n.style.setProperty("padding-inline-end", `${iconWidth}px`, "important");
    s.style.setProperty("--am-service-width", `${Math.ceil(f + paddingStart + paddingEnd)}px`)},d=()=>{c.hidden=!!n.value,n.closest("[data-am-field-row]")?.classList.toggle("is-completed",!!n.value),u()};n.addEventListener("input",d),n.addEventListener("change",d),n.addEventListener("keydown",l=>{l.key==="Escape"&&CSS.supports("selector(:open)")&&n.matches(":open")&&l.stopPropagation()}),n.form.addEventListener("reset",l=>queueMicrotask(()=>{l.defaultPrevented||(Array.from(n.options).some(v=>v.defaultSelected)||(n.selectedIndex=-1),d())})),n.form.addEventListener("formdata",({formData:l})=>{!n.value&&!n.matches(":disabled")&&!l.has(n.name)&&l.set(n.name,"")}),a.push(u),d()}if(!a.length)return;let r=()=>a.forEach(n=>n());window.addEventListener("resize",r),document.fonts?.ready.then(r)}
function configureEnquiryPhoneFields() {
  for (const field of document.querySelectorAll('form[data-am-enquiry] input[name="phone"]')) {
    field.type = 'tel';
    field.inputMode = 'tel';
    field.autocomplete = 'tel';
  }
}
(function(){let{gsap:e,ScrollTrigger:t,SplitText:a,CustomEase:r,Lenis:n}=window;if(!e||!t||!a||!r||!n){j.classList.remove("js-anim"),console.error("[alta-mare] GSAP / plugins / Lenis missing");return}let o=ht(),i=document.querySelector("[data-veil]"),s=i&&getComputedStyle(i),c=document.querySelector(".section_service-hero > [data-hero-parallax], .section_home-hero [data-hero-media]");if(c){let{animationName:g,opacity:A}=getComputedStyle(c);g==="am-visible"&&Number(A)>0&&(c.style.opacity=A)}let u=o!=="none"&&s&&(s.visibility==="hidden"||Number(s.opacity)===0)&&document.querySelector(".section_article-hero");u&&!window.__amAnchor&&(j.classList.add("am-entry-content"),e.set(O("[data-header],.section_article-hero h1,.section_article-hero [data-anim],.section_article-hero [data-back],.section_article-hero [data-am-back],.section_article-hero [data-article-category-link],.section_article-hero .am-article-excerpt,.section_article-hero [data-am-bind=publish-date],.section_article-hero+.am-article-cover"),{autoAlpha:1})),o!=="none"&&s&&(s.visibility==="hidden"||Number(s.opacity)<1)&&(j.classList.remove("is-preload","is-cover"),o==="preload"?oe(ce.visited,"1"):oe(ce.transition,null));const coldCounterAdvance = ht() === "preload" ? readColdCounterAdvance(k("[data-veil]")) : 0;j.classList.add("js-ready"),e.registerPlugin(t,a,r),r.create("am-soft",Se.soft),r.create("am-out",Se.out),r.create("am-in-out",Se.inOut),_("For Whom end padding",installForWhomEndPadding),_("NDA reveal",installNdaReveal),_("WhatsApp block reveal",installWhatsAppBlockReveal),window.scrollTo(0,0);let d=ht(),l=Lt({stopped:d!=="none"}),v=!!window.__amAnchor;v&&j.classList.add("am-entry-content");let E=Promise.resolve(window.AMFontsReady).catch(()=>{}).then(()=>document.fonts.ready),x=Ht(E),T=d==="preload"?Xt(x,coldCounterAdvance):x;_("enquiry service control",ua),_("enquiry phone fields",configureEnquiryPhoneFields),_("services-trigger-markup",sa),_("roll-links",ee),_("buttons",ke),Pe.addEventListener("change",()=>{$()&&(_("roll-links (desktop)",ee),_("buttons (desktop)",ke))}),_("scroll-to",()=>Tt(l)),_("services-submenu",la),_("dropdowns",he),document.addEventListener("DOMContentLoaded",()=>_("dropdowns (DOM ready)",he),{once:!0}),_("menu",()=>ca(l)),_("numbers",Dt),_("section entry",Ot),_("journal section entry",It),_("header-theme",At),_("header-wake",()=>Ct(l)),_("header-hide",Pt),_("hero-parallax",Ft),_("parallax",da),_("services-scene",()=>ea(l)),Vt(),_("page-transition",()=>Yt(l));let w=_("popups",()=>ia(l)),C=()=>{let g=window.__amAnchor;if(!g)return;window.__amAnchor=null;let A=null;try{A=document.querySelector(g)}catch{}if(A){let p=document.querySelector("[data-header]");l.scrollTo(A,{immediate:!0,force:!0,offset:-(p?p.offsetHeight:0)}),et=g==="#works"&&location.pathname==="/"&&A.id==="works",t.refresh()}history.replaceState(history.state,"",location.pathname+location.search+g)};const stillVeil = d === "cover" && !j.classList.contains("am-veil-arrival") && matchMedia("(prefers-reduced-motion: reduce)").matches;
const stillEntryReady = stillVeil ? Promise.race([x, me(850)]) : null;
const veilEntryFonts = d === "preload" ? Promise.race([E, me(2100)]) : stillEntryReady || E;
veilEntryFonts.then(()=>{let g=v?()=>_("text-reveal",ve):void 0;!v&&!ut()&&!document.querySelector("[data-intro]")&&(j.classList.add("am-entry-content"),_("text-reveal",ve)),_("marquee",oa);let A=()=>_("roll-links (before intro)",ee);
const contactMarkupReady = waitForContactMarkup();
const entryReady = ready => contactMarkupReady ? Promise.all([ready, contactMarkupReady]) : ready;
d==="preload"?entryReady(T).then(()=>{oe(ce.visited,"1"),_("anchor",C),A(),gt(l,g)}):d==="cover"?(oe(ce.transition,null),entryReady(stillEntryReady || x).then(()=>{_("anchor",C),A(),gt(l,g)})):entryReady(x).then(()=>{_("anchor",C),A(),u&&!v?_("text-reveal",ve):ft(V.textAfterNoVeil,!0),g?.(),t.refresh()})}),window.addEventListener("load",()=>{_("roll-links (late)",ee),_("buttons (late)",ke),setTimeout(()=>_("dropdowns (late)",he)),t.refresh()}),window.AltaMare={lenis:l,leaveTo:g=>be(g,l),mode:d,popups:w}})()})();

// Tint the iPhone Safari bottom edge as the footer enters the viewport.
// WebKit can sample a fixed edge's background for its own toolbar area.
(() => {
  if (!amUsesIPhoneSafariEdges()) return;

  const install = () => {
    const header = document.querySelector('[data-header]');
    const menu = document.querySelector('[data-adaptive-menu]');
    if (header && menu) {
      for (const [side, host] of [['top', header], ['bottom', document.body]]) {
        host.append(amCreateSafariToolbarEdge('data-am-menu-toolbar-edge', side));
      }
    }

    if (document.querySelector('.section_404')) return;
    const footer = document.querySelector('footer.am-footer');
    if (footer) mount(footer);
  };

  const mount = (footer) => {
    const style = document.createElement('style');
    style.id = 'am-ios-footer-edge';
    style.textContent = "@media (width < 768px) {\n  body .am-footer {\n    --am-footer-edge-height: calc(12px + env(safe-area-inset-bottom, 0px));\n    min-height: calc(54rem + var(--am-footer-edge-height));\n    padding-bottom: calc(2rem + var(--am-footer-edge-height));\n  }\n\n  footer.am-footer > .am-figma-stripe[data-am-illustration] {\n    bottom: var(--am-footer-edge-height);\n    height: 2rem;\n  }\n}\n\n[data-am-footer-end-marker] {\n  position: absolute;\n  inset: auto 0 0;\n  height: 128px;\n  visibility: hidden;\n  pointer-events: none;\n}\n\n#am-footer-toolbar-edge {\n  display: none;\n}\n\nhtml:not(.is-preload, .is-cover):not(:has([data-adaptive-menu][data-ui-open], [data-modal][data-ui-open], [data-popup].is-open))\n#am-footer-toolbar-edge:not([hidden]) {\n  display: block;\n  position: fixed;\n  z-index: 2147483647;\n  inset-inline: 0;\n  bottom: 0;\n  height: 14px;\n  background-color: var(--am-footer-tint, #fff4de);\n  /* WebKit can sample the background without painting over the stripe. */\n  -webkit-background-clip: text;\n  background-clip: text;\n  pointer-events: none;\n}\n\nhtml[data-am-iphone-footer-end]:not(.is-preload, .is-cover):not(:has([data-adaptive-menu][data-ui-open], [data-modal][data-ui-open], [data-popup].is-open)),\nhtml[data-am-iphone-footer-end]:not(.is-preload, .is-cover):not(:has([data-adaptive-menu][data-ui-open], [data-modal][data-ui-open], [data-popup].is-open)) body {\n  background-color: #020838 !important;\n}\n";
    document.body.append(style);

    const edge = document.createElement('div');
    edge.id = 'am-footer-toolbar-edge';
    edge.setAttribute('aria-hidden', 'true');
    edge.hidden = true;
    document.body.append(edge);

    const canvas = getComputedStyle(document.documentElement).backgroundColor;
    const [red, green, blue] = canvas.match(/^rgb\(\s*(\d+),\s*(\d+),\s*(\d+)\s*\)$/)?.slice(1).map(Number) ?? [255, 244, 222];
    const neutral = 'rgb(' + [red, green, blue].join(', ') + ')';
    edge.style.setProperty('--am-footer-neutral', neutral);
    const endMarker = document.createElement('span');
    endMarker.setAttribute('data-am-footer-end-marker', '');
    endMarker.setAttribute('aria-hidden', 'true');
    footer.append(endMarker);

    let lastColor;
    // The 128px marker switches on at 64px from the end and off past 112px.
    const enterEnd = .5;
    const leaveEnd = .125;
    const endAttribute = 'data-am-iphone-footer-end';
    const root = document.documentElement;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.target === endMarker) {
          const threshold = root.hasAttribute(endAttribute) ? leaveEnd : enterEnd;
          root.toggleAttribute(endAttribute, entry.isIntersecting && entry.intersectionRatio >= threshold);
          continue;
        }
        const visible = entry.isIntersecting && entry.intersectionRect.height > 0;
        if (edge.hidden && !visible) continue;
        const color = visible ? '#020838' : neutral;
        if (color !== lastColor) {
          edge.style.setProperty('--am-footer-tint', color);
          lastColor = color;
        }
        // Keep the neutral sample on reverse scroll so Safari can clear its cached color.
        if (edge.hidden) edge.hidden = false;
      }
    // Zero and epsilon distinguish edge contact from the first positive area.
    }, { threshold: [0, Number.EPSILON, leaveEnd, enterEnd] });
    observer.observe(footer);
    observer.observe(endMarker);

    window.addEventListener('pageshow', event => {
      if (!event.persisted) return;
      observer.unobserve(footer);
      observer.unobserve(endMarker);
      observer.observe(footer);
      observer.observe(endMarker);
    });
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', install, { once: true });
  } else {
    install();
  }
})();
