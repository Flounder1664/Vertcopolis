import"./modulepreload-polyfill-B5Qt9EMX.js";import{A as c,i as p,b as i,t as g,a as y,D as M,c as x,B as P}from"./fromGame-1pnVTq8x.js";import{h as f,G as k,H as T}from"./helpAddress-DMps0_5A.js";const N=1;function _(a){const t=a.getHours(),s=String(a.getMinutes()).padStart(2,"0");return`${t%12||12}:${s} ${t<12?"AM":"PM"}`}function u(a){return(60-a.getSeconds())*1e3-a.getMilliseconds()+50}const A=i`<svg class="nf-icon" viewBox="0 0 32 32" width="32" height="32" aria-hidden="true">
  <path
    d="M15 2h2v2h1v3h1v3h1v3h1v3h1v3h1v3h1v3h1v3H5v-3h1v-3h1v-3h1v-3h1v-3h1v-3h1v-3h1V7h1V4h1z"
    fill="#000"
  />
  <path
    d="M15.5 5h1v3h1v3h1v3h1v3h1v3h1v3h1v2H7v-2h1v-3h1v-3h1v-3h1v-3h1v-3h1V8h1V5z"
    fill="#ffd400"
  />
  <path d="M15 10h2v9h-2zM15 21h2v2h-2z" fill="#000" />
</svg>`,G=i`<div class="nf-sky" aria-hidden="true">
  <span class="nf-star" style="left:12%;top:18%"></span>
  <span class="nf-star" style="left:34%;top:9%"></span>
  <span class="nf-star" style="left:71%;top:14%"></span>
  <span class="nf-star" style="left:88%;top:30%"></span>
  <span class="nf-sun"></span>
  <span class="nf-bldg" style="left:3%;width:15%;height:52%;--lit:0.35"></span>
  <span class="nf-bldg" style="left:20%;width:11%;height:70%;--lit:0.6"></span>
  <span class="nf-tower">
    <span class="nf-tower-top"></span>
    <span class="nf-gap"><span class="nf-tag">404</span></span>
    <span class="nf-tower-base"></span>
  </span>
  <span class="nf-bldg" style="left:63%;width:13%;height:62%;--lit:0.45"></span>
  <span class="nf-bldg" style="left:80%;width:17%;height:44%;--lit:0.3"></span>
</div>`;function d(a){const t=a.onPick;return t?{click:s=>t(s,"click"),aux:s=>{s.button===N&&t(s,"middle")}}:{click:c,aux:c}}function I(a,t){const s=d(a);return i`<a
    class=${t?"btn primary":"btn"}
    href=${a.href}
    data-act=${a.act??c}
    @click=${s.click}
    @auxclick=${s.aux}
    >${a.label}</a
  >`}function E(a){const t=a.icon??"brand",s=d(a.close),l=d(a.start);return i`
    <div class="nf-desk">
      <main class="nf-win win" aria-labelledby="nf-heading">
        <div class="win-title">
          <span class="nf-title-icon" aria-hidden="true">${p(t,{size:16})}</span>
          <span class="nf-title-text">${a.title}</span>
          <a
            class="btn xs nf-close"
            href=${a.close.href}
            data-act=${a.close.act??c}
            aria-label=${a.close.label}
            @click=${s.click}
            @auxclick=${s.aux}
            >✕</a
          >
        </div>
        ${G}
        <div class="nf-body">
          ${a.note??c}
          <div class="nf-msg">
            ${A}
            <div>
              <h1 id="nf-heading">${a.heading}</h1>
              <p>There is no page at <code>${a.path}</code>.</p>
              ${(a.lines??[]).map(e=>i`<p>${e}</p>`)}
            </div>
          </div>
          <nav class="nf-buttons" aria-label="Pages">${a.links.map((e,o)=>I(e,o===0))}</nav>
        </div>
      </main>
    </div>
    <footer class="nf-taskbar">
      <a
        class="nf-start"
        href=${a.start.href}
        data-act=${a.start.act??c}
        @click=${l.click}
        @auxclick=${l.aux}
        >${p(t,{size:16})}<span>${a.start.label}</span></a
      >
      <span class="nf-task" aria-hidden="true">${p("warning",{size:14})}<span>${a.task}</span></span>
      <span class="nf-tray"><time>${a.clock}</time></span>
    </footer>
  `}const m={code:"game",href:k,label:"Play the game"},D=[{code:"manual",href:f("/help"),label:"Player's Manual"},{code:"changelog",href:f("/help/changelog"),label:"Release notes"},{code:"rooms",href:f("/help/rooms"),label:"Every room"}];function F(a,t=T){return t&&a.origin===t||/^\/help(?:\/|$)/.test(a.pathname)?"help":"game"}function z(a){const[t,...s]=D;return a==="help"?[t,m,...s]:[m,t,...s]}function L(a){const{path:t,site:s="game",fromGame:l=!1,clock:e=""}=a,o=(n,r)=>(v,$)=>{g("not_found_pick",n),r&&l&&$==="click"&&x(v)},h=(n,r)=>({href:k,label:r,act:"back-to-game",onPick:o(n,!0)}),b=z(s).map(n=>n.code==="game"?h(n.code,n.label):{href:n.href,label:n.label,onPick:o(n.code,!1)});return E({title:s==="help"?"Verticopolis Player's Manual":"Verticopolis",heading:s==="help"?"Page 404 isn't in the manual.":"Floor 404 hasn't been built yet.",path:t,lines:["The link may be mistyped, or the page may have moved."],links:b,close:h("close","Close and go to the game"),start:h("taskbar","Start"),task:"Page not found",clock:e,...l?{note:i`<p id=${P} class="page-note" tabindex="-1" hidden></p>`}:{}})}function S(){const a=document.getElementById("app");if(!a)return;const t=F(location);g("not_found_view",t);const s={path:location.pathname,site:t,fromGame:y(location,history)},l=[...a.childNodes],e=()=>{M(L({...s,clock:_(new Date)}),a)};e();for(const h of l)h.remove();const o=()=>{e(),setTimeout(o,u(new Date))};setTimeout(o,u(new Date)),window.notFoundReady=!0}S();
//# sourceMappingURL=notFound-DU52tNE6.js.map
