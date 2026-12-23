import{_ as e,d as t,f as n,g as r,h as i,m as a,p as o,v as s,y as c}from"./index-CamkBhYq.js";var l=e=>(String(e).split(`.`)[1]??``).length,u=class{host;hooks;root;timer=0;overrides=o();constructor(e,t){this.host=e,this.hooks=t,this.root=document.createElement(`div`),this.root.className=`devm`,this.root.setAttribute(`role`,`dialog`),this.root.setAttribute(`aria-label`,`Dev-Menü`);for(let[e,t]of Object.entries(c.theme))this.root.style.setProperty(`--dev-${e}`,t)}open(){this.host.append(this.root),this.render(),this.timer=window.setInterval(()=>this.updateLive(),500)}close(){window.clearInterval(this.timer),this.root.remove(),this.hooks.onClose()}value(e){return this.overrides[e]??r[e]}set(e,t){let n=s(e,t);Math.abs(n-r[e])<1e-9?delete this.overrides[e]:this.overrides[e]=n,a(this.overrides),this.hooks.world()?.setDirector({[e]:n})}featureRows(){return t.length===0?``:`<h3 class="devm-sub">Experimentelle Features</h3>
      <p class="devm-note">Schalter wirken sofort auf Menü, Heldenauswahl, Lager und Codex; neue Runs nutzen die Klasse. Gespeichert im Browser (<code>${c.featureStorageKey}</code>).</p>
      <div class="devm-grid">${t.map(e=>`<label class="devm-row devm-feature" data-f="${e.id}" title="${e.note}">
            <input type="checkbox" data-f="${e.id}"${n(e.id)?` checked`:``} aria-label="${e.label}">
            <span class="devm-lbl">${e.label}</span>
            <small class="devm-feature-note">${e.note}</small>
          </label>`).join(``)}</div>`}render(){let t=this.hooks.world(),n=e.map(e=>{let t=this.value(e.key),n=e.key in this.overrides;return`<label class="devm-row${n?` changed`:``}" data-k="${e.key}">
        <span class="devm-lbl">${e.label} <small>(${r[e.key]})</small></span>
        <input type="range" min="${e.min}" max="${e.max}" step="${e.step}" value="${t}" aria-label="${e.label}">
        <input type="number" min="${e.min}" max="${e.max}" step="${e.step}" value="${t.toFixed(l(e.step))}" aria-label="${e.label} (Zahl)">
        <button class="devm-reset" type="button" title="Auf Vorgabe" aria-label="${e.label} auf Vorgabe"${n?``:` disabled`}>↺</button>
      </label>`}).join(``);this.root.innerHTML=`<div class="devm-head"><b>DEV</b><span>Dev-Menü</span>
        <span class="devm-live" aria-live="polite"></span>
        <button class="devm-btn devm-close" data-a="close">Schließen ✕</button></div>
      <div class="devm-body">
        <nav class="devm-nav">
          <button class="devm-btn on" aria-current="page">Gegner &amp; Spawns</button>
          <button class="devm-btn" data-a="equip">Ausrüstung (Dev)</button>
          <button class="devm-btn" data-a="characters">Charakter-Editor</button>
        </nav>
        <section class="devm-main">
          <p class="devm-note">Spawn-Director: ${t?`<b>wirkt sofort</b> auf neue Gegner und gilt`:`gilt`} für jeden neuen Run. Vorgabe in Klammern (<code>config/director.json</code>). Weniger Gegner → je Gegner mehr XP und Beute.</p>
          <div class="devm-grid">${n}</div>
          <div class="devm-foot"><button class="devm-btn" data-a="resetall"${Object.keys(this.overrides).length?``:` disabled`}>Alle auf Vorgabe</button>
            <button class="devm-btn" data-a="copy">Als JSON kopieren</button></div>
          ${this.featureRows()}
        </section>
      </div>`,this.root.querySelector(`[data-a=close]`)?.addEventListener(`click`,()=>this.close()),this.root.querySelector(`[data-a=equip]`)?.addEventListener(`click`,()=>{this.close(),this.hooks.openEquipment()}),this.root.querySelector(`[data-a=characters]`)?.addEventListener(`click`,()=>{this.close(),this.hooks.openCharacters()}),this.root.querySelector(`[data-a=resetall]`)?.addEventListener(`click`,()=>{this.overrides={},a({}),this.hooks.world()?.setDirector({...r}),this.render()}),this.root.querySelector(`[data-a=copy]`)?.addEventListener(`click`,t=>{let n=JSON.stringify(Object.fromEntries(e.map(e=>[e.key,this.value(e.key)])),null,2);navigator.clipboard?.writeText(n),t.currentTarget.textContent=`Kopiert (defaults)`});for(let e of this.root.querySelectorAll(`input[data-f]`))e.addEventListener(`change`,()=>{let t=e.dataset.f;i(t,e.checked),this.hooks.onFeatureChange(t,e.checked)});for(let t of this.root.querySelectorAll(`.devm-row`)){let n=t.dataset.k,i=e.find(e=>e.key===n);if(!i)continue;let[a,o]=[...t.querySelectorAll(`input`)],s=t.querySelector(`.devm-reset`),c=(e,r)=>{this.set(n,e);let c=this.value(n);a&&r!==a&&(a.value=String(c)),o&&r!==o&&(o.value=c.toFixed(l(i.step)));let u=n in this.overrides;t.classList.toggle(`changed`,u),s&&(s.disabled=!u);let d=this.root.querySelector(`[data-a=resetall]`);d&&(d.disabled=Object.keys(this.overrides).length===0),this.updateLive()};a?.addEventListener(`input`,()=>c(Number(a.value),a)),o?.addEventListener(`change`,()=>c(Number(o.value))),s?.addEventListener(`click`,e=>{e.preventDefault(),c(r[n])})}this.updateLive()}updateLive(){let e=this.root.querySelector(`.devm-live`);if(!e)return;let t=this.hooks.world();e.textContent=t?`Run: Stage ${t.stage} · Gegner ${t.aliveCount}/${t.maxAlive} · Ausrüstung g = ${t.gearExcess.toFixed(2)} (LP ×${t.gearMult.toFixed(2)})`:`Kein Run aktiv`}};export{u as DevMenu};