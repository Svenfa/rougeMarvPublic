import{C as e,S as t,Tn as n,_ as r,b as i,c as a,dn as o,g as s,l as c,o as l,s as u,v as d,x as f,y as p}from"./index-CuAKBQMx.js";var m=e=>(String(e).split(`.`)[1]??``).length,h=class{host;hooks;root;timer=0;overrides=d();constructor(e,t){this.host=e,this.hooks=t,this.root=document.createElement(`div`),this.root.className=`devm`,this.root.setAttribute(`role`,`dialog`),this.root.setAttribute(`aria-label`,`Dev-Menü`);for(let[e,t]of Object.entries(n.theme))this.root.style.setProperty(`--dev-${e}`,t)}open(){this.host.append(this.root),this.render(),this.timer=window.setInterval(()=>this.updateLive(),500)}close(){window.clearInterval(this.timer),this.root.remove(),this.hooks.onClose()}value(e){return this.overrides[e]??f[e]}set(t,n){let r=e(t,n);Math.abs(r-f[t])<1e-9?delete this.overrides[t]:this.overrides[t]=r,p(this.overrides),this.hooks.world()?.setDirector({[t]:r})}featureRows(){return s.length===0?``:`<h3 class="devm-sub">Schalter</h3>
      <p class="devm-note">Wirken sofort auf Menü, Heldenauswahl, Lager und Codex; neue Runs nutzen die Klasse. Gespeichert im Browser (<code>${n.featureStorageKey}</code>).</p>
      <div class="devm-grid">${s.map(e=>`<label class="devm-row devm-feature" data-f="${e.id}" title="${e.note}">
            <input type="checkbox" data-f="${e.id}"${r(e.id)?` checked`:``} aria-label="${e.label}">
            <span class="devm-lbl">${e.label}</span>
            <small class="devm-feature-note">${e.note}</small>
          </label>`).join(``)}</div>`}trackingRow(){return`<h3 class="devm-sub">Aufgezeichnete Läufe</h3>
      <p class="devm-note"><b data-r="runs">…</b> auf diesem Gerät. Auswerten mit <code>npm run tracking</code>.</p>
      <div class="devm-foot">
        ${o.isNativePlatform()?``:`<button class="devm-btn" data-a="runs-save">Herunterladen</button>`}
        <button class="devm-btn" data-a="runs-share">Als PR ins Repo</button>
        <button class="devm-btn" data-a="runs-copy">Als JSON kopieren</button>
        <button class="devm-btn" data-a="runs-clear">Löschen</button></div>`}bindTracking(){let e=this.root.querySelector(`[data-r=runs]`),t=()=>void a().then(t=>e&&(e.textContent=t===1?`1 Lauf`:`${t} Läufe`),()=>e&&(e.textContent=`Kein Speicher verfügbar, 0 Läufe`));t();let n=(e,n)=>{let r=this.root.querySelector(`[data-a=${e}]`);r?.addEventListener(`click`,()=>{n(r).catch(()=>`Fehlgeschlagen`).then(e=>{r.textContent=e,t()})})};n(`runs-save`,async()=>{let e=document.createElement(`a`);return e.href=URL.createObjectURL(new Blob([await c()],{type:`application/json`})),e.download=`rougemarv-laeufe-${new Date().toISOString().slice(0,16).replace(`:`,`-`)}.json`,e.click(),setTimeout(()=>URL.revokeObjectURL(e.href),6e4),`Heruntergeladen`}),n(`runs-share`,async()=>await l()?`Kopiert, auf GitHub einfügen`:`Noch nichts da`),n(`runs-copy`,async()=>(await navigator.clipboard.writeText(await c()),`Kopiert`)),n(`runs-clear`,async e=>e.dataset.sure?(delete e.dataset.sure,await u(),`Gelöscht`):(e.dataset.sure=`1`,`Wirklich alle löschen?`))}render(){let e=this.hooks.world(),n=t.map(e=>{let t=this.value(e.key),n=e.key in this.overrides;return`<label class="devm-row${n?` changed`:``}" data-k="${e.key}">
        <span class="devm-lbl">${e.label} <small>(${f[e.key]})</small></span>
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
      </div>`,this.root.querySelector(`[data-a=close]`)?.addEventListener(`click`,()=>this.close()),this.root.querySelector(`[data-a=equip]`)?.addEventListener(`click`,()=>{this.close(),this.hooks.openEquipment()}),this.root.querySelector(`[data-a=characters]`)?.addEventListener(`click`,()=>{this.close(),this.hooks.openCharacters()}),this.root.querySelector(`[data-a=resetall]`)?.addEventListener(`click`,()=>{this.overrides={},p({}),this.hooks.world()?.setDirector({...f}),this.render()}),this.root.querySelector(`[data-a=copy]`)?.addEventListener(`click`,e=>{let n=JSON.stringify(Object.fromEntries(t.map(e=>[e.key,this.value(e.key)])),null,2);navigator.clipboard?.writeText(n),e.currentTarget.textContent=`Kopiert (defaults)`}),this.bindTracking();for(let e of this.root.querySelectorAll(`input[data-f]`))e.addEventListener(`change`,()=>{let t=e.dataset.f;i(t,e.checked),this.hooks.onFeatureChange(t,e.checked)});for(let e of this.root.querySelectorAll(`.devm-row`)){let n=e.dataset.k,r=t.find(e=>e.key===n);if(!r)continue;let[i,a]=[...e.querySelectorAll(`input`)],o=e.querySelector(`.devm-reset`),s=(t,s)=>{this.set(n,t);let c=this.value(n);i&&s!==i&&(i.value=String(c)),a&&s!==a&&(a.value=c.toFixed(m(r.step)));let l=n in this.overrides;e.classList.toggle(`changed`,l),o&&(o.disabled=!l);let u=this.root.querySelector(`[data-a=resetall]`);u&&(u.disabled=Object.keys(this.overrides).length===0),this.updateLive()};i?.addEventListener(`input`,()=>s(Number(i.value),i)),a?.addEventListener(`change`,()=>s(Number(a.value))),o?.addEventListener(`click`,e=>{e.preventDefault(),s(f[n])})}this.updateLive()}updateLive(){let e=this.root.querySelector(`.devm-live`);if(!e)return;let t=this.hooks.world();e.textContent=t?`Run: Stage ${t.stage} · Gegner ${t.aliveCount}/${t.maxAlive} · Ausrüstung g = ${t.gearExcess.toFixed(2)} (LP ×${t.gearMult.toFixed(2)})`:`Kein Run aktiv`}};export{h as DevMenu};