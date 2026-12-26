import{Tn as e,_ as t,a as n,b as r,c as i,g as a,h as o,m as s,o as c,s as l,un as u,v as d,x as f,y as p}from"./index-t0T2cRuB.js";var m=e=>(String(e).split(`.`)[1]??``).length,h=class{host;hooks;root;timer=0;overrides=a();constructor(t,n){this.host=t,this.hooks=n,this.root=document.createElement(`div`),this.root.className=`devm`,this.root.setAttribute(`role`,`dialog`),this.root.setAttribute(`aria-label`,`Dev-Menü`);for(let[t,n]of Object.entries(e.theme))this.root.style.setProperty(`--dev-${t}`,n)}open(){this.host.append(this.root),this.render(),this.timer=window.setInterval(()=>this.updateLive(),500)}close(){window.clearInterval(this.timer),this.root.remove(),this.hooks.onClose()}value(e){return this.overrides[e]??p[e]}set(e,n){let r=f(e,n);Math.abs(r-p[e])<1e-9?delete this.overrides[e]:this.overrides[e]=r,t(this.overrides),this.hooks.world()?.setDirector({[e]:r})}featureRows(){return s.length===0?``:`<h3 class="devm-sub">Schalter</h3>
      <p class="devm-note">Wirken sofort auf Menü, Heldenauswahl, Lager und Codex; neue Runs nutzen die Klasse. Gespeichert im Browser (<code>${e.featureStorageKey}</code>).</p>
      <div class="devm-grid">${s.map(e=>`<label class="devm-row devm-feature" data-f="${e.id}" title="${e.note}">
            <input type="checkbox" data-f="${e.id}"${o(e.id)?` checked`:``} aria-label="${e.label}">
            <span class="devm-lbl">${e.label}</span>
            <small class="devm-feature-note">${e.note}</small>
          </label>`).join(``)}</div>`}trackingRow(){return`<h3 class="devm-sub">Aufgezeichnete Läufe</h3>
      <p class="devm-note"><b data-r="runs">…</b> auf diesem Gerät. Auswerten mit <code>npm run tracking</code>.</p>
      <div class="devm-foot">
        ${u.isNativePlatform()?``:`<button class="devm-btn" data-a="runs-save">Herunterladen</button>`}
        <button class="devm-btn" data-a="runs-share">Als PR ins Repo</button>
        <button class="devm-btn" data-a="runs-copy">Als JSON kopieren</button>
        <button class="devm-btn" data-a="runs-clear">Löschen</button></div>`}bindTracking(){let e=this.root.querySelector(`[data-r=runs]`),t=()=>void l().then(t=>e&&(e.textContent=t===1?`1 Lauf`:`${t} Läufe`),()=>e&&(e.textContent=`Kein Speicher verfügbar, 0 Läufe`));t();let r=(e,n)=>{let r=this.root.querySelector(`[data-a=${e}]`);r?.addEventListener(`click`,()=>{n(r).catch(()=>`Fehlgeschlagen`).then(e=>{r.textContent=e,t()})})};r(`runs-save`,async()=>{let e=document.createElement(`a`);return e.href=URL.createObjectURL(new Blob([await i()],{type:`application/json`})),e.download=`rougemarv-laeufe-${new Date().toISOString().slice(0,16).replace(`:`,`-`)}.json`,e.click(),setTimeout(()=>URL.revokeObjectURL(e.href),6e4),`Heruntergeladen`}),r(`runs-share`,async()=>await n()?`Kopiert, auf GitHub einfügen`:`Noch nichts da`),r(`runs-copy`,async()=>(await navigator.clipboard.writeText(await i()),`Kopiert`)),r(`runs-clear`,async e=>e.dataset.sure?(delete e.dataset.sure,await c(),`Gelöscht`):(e.dataset.sure=`1`,`Wirklich alle löschen?`))}render(){let e=this.hooks.world(),n=r.map(e=>{let t=this.value(e.key),n=e.key in this.overrides;return`<label class="devm-row${n?` changed`:``}" data-k="${e.key}">
        <span class="devm-lbl">${e.label} <small>(${p[e.key]})</small></span>
        <input type="range" min="${e.min}" max="${e.max}" step="${e.step}" value="${t}" aria-label="${e.label}">
        <input type="number" min="${e.min}" max="${e.max}" step="${e.step}" value="${t.toFixed(m(e.step))}" aria-label="${e.label} (Zahl)">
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
          <p class="devm-note">Spawn-Director: ${e?`<b>wirkt sofort</b> auf neue Gegner und gilt`:`gilt`} für jeden neuen Run. Vorgabe in Klammern (<code>config/director.json</code>). Weniger Gegner → je Gegner mehr XP und Beute.</p>
          <div class="devm-grid">${n}</div>
          <div class="devm-foot"><button class="devm-btn" data-a="resetall"${Object.keys(this.overrides).length?``:` disabled`}>Alle auf Vorgabe</button>
            <button class="devm-btn" data-a="copy">Als JSON kopieren</button></div>
          ${this.featureRows()}
          ${this.trackingRow()}
        </section>
      </div>`,this.root.querySelector(`[data-a=close]`)?.addEventListener(`click`,()=>this.close()),this.root.querySelector(`[data-a=equip]`)?.addEventListener(`click`,()=>{this.close(),this.hooks.openEquipment()}),this.root.querySelector(`[data-a=characters]`)?.addEventListener(`click`,()=>{this.close(),this.hooks.openCharacters()}),this.root.querySelector(`[data-a=resetall]`)?.addEventListener(`click`,()=>{this.overrides={},t({}),this.hooks.world()?.setDirector({...p}),this.render()}),this.root.querySelector(`[data-a=copy]`)?.addEventListener(`click`,e=>{let t=JSON.stringify(Object.fromEntries(r.map(e=>[e.key,this.value(e.key)])),null,2);navigator.clipboard?.writeText(t),e.currentTarget.textContent=`Kopiert (defaults)`}),this.bindTracking();for(let e of this.root.querySelectorAll(`input[data-f]`))e.addEventListener(`change`,()=>{let t=e.dataset.f;d(t,e.checked),this.hooks.onFeatureChange(t,e.checked)});for(let e of this.root.querySelectorAll(`.devm-row`)){let t=e.dataset.k,n=r.find(e=>e.key===t);if(!n)continue;let[i,a]=[...e.querySelectorAll(`input`)],o=e.querySelector(`.devm-reset`),s=(r,s)=>{this.set(t,r);let c=this.value(t);i&&s!==i&&(i.value=String(c)),a&&s!==a&&(a.value=c.toFixed(m(n.step)));let l=t in this.overrides;e.classList.toggle(`changed`,l),o&&(o.disabled=!l);let u=this.root.querySelector(`[data-a=resetall]`);u&&(u.disabled=Object.keys(this.overrides).length===0),this.updateLive()};i?.addEventListener(`input`,()=>s(Number(i.value),i)),a?.addEventListener(`change`,()=>s(Number(a.value))),o?.addEventListener(`click`,e=>{e.preventDefault(),s(p[t])})}this.updateLive()}updateLive(){let e=this.root.querySelector(`.devm-live`);if(!e)return;let t=this.hooks.world();e.textContent=t?`Run: Stage ${t.stage} · Gegner ${t.aliveCount}/${t.maxAlive} · Ausrüstung g = ${t.gearExcess.toFixed(2)} (LP ×${t.gearMult.toFixed(2)})`:`Kein Run aktiv`}};export{h as DevMenu};