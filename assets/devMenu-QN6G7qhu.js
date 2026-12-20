import{c as e,d as t,f as n,l as r,m as i,p as a,s as o,u as s}from"./index-CscLXFxc.js";var c=e=>(String(e).split(`.`)[1]??``).length,l=class{host;hooks;root;timer=0;overrides=e();constructor(e,t){this.host=e,this.hooks=t,this.root=document.createElement(`div`),this.root.className=`devm`,this.root.setAttribute(`role`,`dialog`),this.root.setAttribute(`aria-label`,`Dev-Menü`);for(let[e,t]of Object.entries(i.theme))this.root.style.setProperty(`--dev-${e}`,t)}open(){this.host.append(this.root),this.render(),this.timer=window.setInterval(()=>this.updateLive(),500)}close(){window.clearInterval(this.timer),this.root.remove(),this.hooks.onClose()}value(e){return this.overrides[e]??t[e]}set(e,n){let i=a(e,n);Math.abs(i-t[e])<1e-9?delete this.overrides[e]:this.overrides[e]=i,r(this.overrides),this.hooks.world()?.setDirector({[e]:i})}featureRows(){return i.features.length===0?``:`<h3 class="devm-sub">Experimentelle Features</h3>
      <p class="devm-note">Schalter wirken sofort auf Menü, Heldenauswahl, Lager und Codex; neue Runs nutzen die Klasse. Gespeichert im Browser (<code>${i.featureStorageKey}</code>).</p>
      <div class="devm-grid">${i.features.map(e=>`<label class="devm-row devm-feature" data-f="${e.id}" title="${e.note}">
            <input type="checkbox" data-f="${e.id}"${o(e.id)?` checked`:``} aria-label="${e.label}">
            <span class="devm-lbl">${e.label}</span>
            <small class="devm-feature-note">${e.note}</small>
          </label>`).join(``)}</div>`}render(){let e=this.hooks.world(),i=n.map(e=>{let n=this.value(e.key),r=e.key in this.overrides;return`<label class="devm-row${r?` changed`:``}" data-k="${e.key}">
        <span class="devm-lbl">${e.label} <small>(${t[e.key]})</small></span>
        <input type="range" min="${e.min}" max="${e.max}" step="${e.step}" value="${n}" aria-label="${e.label}">
        <input type="number" min="${e.min}" max="${e.max}" step="${e.step}" value="${n.toFixed(c(e.step))}" aria-label="${e.label} (Zahl)">
        <button class="devm-reset" type="button" title="Auf Vorgabe" aria-label="${e.label} auf Vorgabe"${r?``:` disabled`}>↺</button>
      </label>`}).join(``);this.root.innerHTML=`<div class="devm-head"><b>DEV</b><span>Dev-Menü</span>
        <span class="devm-live" aria-live="polite"></span>
        <button class="devm-btn devm-close" data-a="close">Schließen ✕</button></div>
      <div class="devm-body">
        <nav class="devm-nav">
          <button class="devm-btn on" aria-current="page">Gegner &amp; Spawns</button>
          <button class="devm-btn" data-a="equip">Ausrüstung (Dev)</button>
          <button class="devm-btn" disabled title="Folgt mit Issue #67">Charakter-Editor <small>folgt (#67)</small></button>
        </nav>
        <section class="devm-main">
          <p class="devm-note">Spawn-Director: ${e?`<b>wirkt sofort</b> auf neue Gegner und gilt`:`gilt`} für jeden neuen Run. Vorgabe in Klammern (<code>config/director.json</code>). Weniger Gegner → je Gegner mehr XP und Beute.</p>
          <div class="devm-grid">${i}</div>
          <div class="devm-foot"><button class="devm-btn" data-a="resetall"${Object.keys(this.overrides).length?``:` disabled`}>Alle auf Vorgabe</button>
            <button class="devm-btn" data-a="copy">Als JSON kopieren</button></div>
          ${this.featureRows()}
        </section>
      </div>`,this.root.querySelector(`[data-a=close]`)?.addEventListener(`click`,()=>this.close()),this.root.querySelector(`[data-a=equip]`)?.addEventListener(`click`,()=>{this.close(),this.hooks.openEquipment()}),this.root.querySelector(`[data-a=resetall]`)?.addEventListener(`click`,()=>{this.overrides={},r({}),this.hooks.world()?.setDirector({...t}),this.render()}),this.root.querySelector(`[data-a=copy]`)?.addEventListener(`click`,e=>{let t=JSON.stringify(Object.fromEntries(n.map(e=>[e.key,this.value(e.key)])),null,2);navigator.clipboard?.writeText(t),e.currentTarget.textContent=`Kopiert (defaults)`});for(let e of this.root.querySelectorAll(`input[data-f]`))e.addEventListener(`change`,()=>{let t=e.dataset.f;s(t,e.checked),this.hooks.onFeatureChange(t,e.checked)});for(let e of this.root.querySelectorAll(`.devm-row`)){let r=e.dataset.k,i=n.find(e=>e.key===r);if(!i)continue;let[a,o]=[...e.querySelectorAll(`input`)],s=e.querySelector(`.devm-reset`),l=(t,n)=>{this.set(r,t);let l=this.value(r);a&&n!==a&&(a.value=String(l)),o&&n!==o&&(o.value=l.toFixed(c(i.step)));let u=r in this.overrides;e.classList.toggle(`changed`,u),s&&(s.disabled=!u);let d=this.root.querySelector(`[data-a=resetall]`);d&&(d.disabled=Object.keys(this.overrides).length===0),this.updateLive()};a?.addEventListener(`input`,()=>l(Number(a.value),a)),o?.addEventListener(`change`,()=>l(Number(o.value))),s?.addEventListener(`click`,e=>{e.preventDefault(),l(t[r])})}this.updateLive()}updateLive(){let e=this.root.querySelector(`.devm-live`);if(!e)return;let t=this.hooks.world();e.textContent=t?`Run: Stage ${t.stage} · Gegner ${t.aliveCount}/${t.maxAlive} · Ausrüstung g = ${t.gearExcess.toFixed(2)} (LP ×${t.gearMult.toFixed(2)})`:`Kein Run aktiv`}};export{l as DevMenu};