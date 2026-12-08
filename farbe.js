// Farbkonzepte zum Live-Vergleich: ?farbe=petrol | navy | standard
(function () {
  'use strict';
  const THEMEN = {
    petrol: { name: 'Petrol & Gelb', main: [13, 92, 105], mainDunkel: [9, 70, 80], hell: [19, 154, 168], dunkel: [7, 59, 68],
      akzent: '#ffc53d', akzentText: '#1d1600', bg: '#f3f7f7', btn: 'linear-gradient(90deg,#0d5c69,#139aa8)', btnText: '#fff',
      hero: 'linear-gradient(135deg,#073b44 0%,#0d5c69 55%,#138091 100%)', badge: 'rgba(255,197,61,0.18)' },
    navy: { name: 'Navy & Gold', main: [13, 43, 82], mainDunkel: [7, 26, 51], hell: [30, 74, 128], dunkel: [7, 26, 51],
      akzent: '#e8a317', akzentText: '#1a1200', bg: '#f6f4ef', btn: 'linear-gradient(90deg,#e8a317,#f5c04a)', btnText: '#1a1200',
      hero: 'linear-gradient(135deg,#071a33 0%,#0d2b52 55%,#163d6e 100%)', badge: 'rgba(232,163,23,0.18)' }
  };
  const p = new URLSearchParams(location.search).get('farbe');
  try {
    if (p === 'standard') localStorage.removeItem('farbe');
    else if (p && THEMEN[p]) localStorage.setItem('farbe', p);
  } catch (e) {}
  let key = null;
  try { key = localStorage.getItem('farbe'); } catch (e) {}
  const t = THEMEN[key];
  if (!t) return;

  const rgb = a => `rgb(${a.join(', ')})`;
  const ALT = [
    [/rgba?\(0, 119, 204(, ([\d.]+))?\)/g, t.main],
    [/rgba?\(0, 95, 163(, ([\d.]+))?\)/g, t.mainDunkel],
    [/rgba?\(0, 153, 221(, ([\d.]+))?\)/g, t.hell],
    [/rgba?\(0, 170, 255(, ([\d.]+))?\)/g, t.hell],
    [/rgba?\(0, 166, 255(, ([\d.]+))?\)/g, t.hell],
    [/rgba?\(10, 61, 98(, ([\d.]+))?\)/g, t.dunkel]
  ];
  const ersetze = v => {
    let n = v;
    for (const [re, ziel] of ALT) n = n.replace(re, (m, _g, a) => a ? `rgba(${ziel.join(', ')}, ${a})` : rgb(ziel));
    return n;
  };
  function stil(st) {
    for (let i = 0; i < st.length; i++) {
      const prop = st[i], v = st.getPropertyValue(prop);
      if (!/rgb/.test(v)) continue;
      const n = ersetze(v);
      if (n !== v) st.setProperty(prop, n, st.getPropertyPriority(prop));
    }
  }
  function regeln(liste) {
    for (const r of liste) {
      if (r.style) stil(r.style);
      if (r.cssRules) regeln(r.cssRules);
    }
  }
  function umfaerben() {
    for (const s of document.styleSheets) { try { regeln(s.cssRules); } catch (e) {} }
    document.querySelectorAll('[style]').forEach(el => stil(el.style));
  }

  const extra = document.createElement('style');
  extra.textContent = `
    :root{--blau:${rgb(t.main)}!important;--blau-dunkel:${rgb(t.dunkel)}!important}
    body{background:${t.bg}!important}
    .hero-inner{background:${t.hero}!important}
    .hero-badge{background:${t.badge}!important}
    .btn-weiss{background:${t.akzent}!important;color:${t.akzentText}!important}
    .tarif-btn:not(.wa){background:${t.btn}!important;color:${t.btnText}!important}
    .schritt::before{background:${t.akzent}!important;color:${t.akzentText}!important;box-shadow:none!important}
    .mobil-leiste .anrufen{background:${t.akzent}!important;color:${t.akzentText}!important}
    .vorteil .icon{background:${t.badge.replace(/0\.\d+\)/, '0.25)')}!important}
    .farb-vorschau{position:fixed;left:14px;bottom:14px;z-index:2000;display:flex;gap:4px;align-items:center;
      background:#fff;border-radius:999px;padding:5px 6px 5px 12px;box-shadow:0 8px 24px rgba(0,0,0,.18);
      font:600 13px 'Roboto Condensed',Arial,sans-serif;color:#333}
    .farb-vorschau a{padding:6px 10px;border-radius:999px;color:#333;text-decoration:none}
    .farb-vorschau a.an{background:${rgb(t.main)};color:#fff}
    @media(max-width:850px){.farb-vorschau{bottom:86px;left:8px;font-size:12px}}`;
  function los() {
    document.head.appendChild(extra);
    umfaerben();
    new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(n => {
      if (n.nodeType === 1) { if (n.hasAttribute('style')) stil(n.style); n.querySelectorAll && n.querySelectorAll('[style]').forEach(el => stil(el.style)); }
    }))).observe(document.body, { childList: true, subtree: true });
    window.addEventListener('load', umfaerben);
    const box = document.createElement('div');
    box.className = 'farb-vorschau';
    box.setAttribute('data-keine-uebersetzung', '');
    box.innerHTML = 'Farbe: <a href="?farbe=petrol">Petrol</a><a href="?farbe=navy">Navy</a><a href="?farbe=standard">Standard</a>';
    box.querySelector(`a[href="?farbe=${key}"]`).classList.add('an');
    document.body.appendChild(box);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', los);
  else los();
})();
