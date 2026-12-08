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
    #leistungen{background:${t.bg};}
    .tarif-container{gap:20px!important}
    .tarif-card{text-align:left!important;padding:28px 24px!important;border-radius:20px!important;
      border:1px solid rgba(${t.main.join(',')},0.12);box-shadow:0 10px 30px rgba(${t.dunkel.join(',')},0.08)!important;
      position:relative;overflow:hidden;transition:transform .25s ease, box-shadow .25s ease, border-color .25s!important}
    .tarif-card::before{content:"";position:absolute;left:0;right:0;top:0;height:4px;background:${t.akzent};opacity:0;transition:opacity .25s}
    .tarif-card:hover{transform:translateY(-6px)!important;border-color:rgba(${t.main.join(',')},0.35);box-shadow:0 22px 45px rgba(${t.dunkel.join(',')},0.18)!important}
    .tarif-card:hover::before{opacity:1}
    .kachel{width:64px;height:64px;border-radius:18px;display:flex;align-items:center;justify-content:center;margin-bottom:18px;
      background:linear-gradient(135deg,${rgb(t.main)},${rgb(t.hell)});color:#fff;box-shadow:0 10px 20px rgba(${t.main.join(',')},0.30)}
    .kachel svg{width:32px;height:32px}
    .tarif-card:nth-child(4) .kachel{background:linear-gradient(135deg,${rgb(t.dunkel)},${rgb(t.main)})}
    .tarif-card h3{color:${rgb(t.dunkel)}!important;font-size:23px!important;transform:none!important}
    .tarif-card p{min-height:0!important;margin-bottom:14px!important}
    .karten-punkte{list-style:none;margin:0 0 22px;padding:0;display:grid;gap:8px}
    .karten-punkte li{display:flex;align-items:center;gap:8px;font-size:15px;font-weight:600;color:${rgb(t.dunkel)}}
    .karten-punkte svg{width:18px;height:18px;flex-shrink:0;padding:3px;border-radius:50%;background:${t.akzent};color:${t.akzentText};stroke-width:3}
    .tarif-card .preis-hinweis{margin:-6px 0 16px!important;color:${rgb(t.main)}!important}
    .tarif-btn{display:flex!important;align-items:center;justify-content:center;gap:8px;transform:none!important;border-radius:12px!important}
    .tarif-btn .pfeil{width:18px;height:18px;transition:transform .2s}
    .tarif-card:hover .tarif-btn .pfeil{transform:translateX(4px)}
    .vorteil .icon{color:${rgb(t.main)}}
    .vorteil .icon svg{width:22px;height:22px}
    @media(max-width:850px){.tarif-card{text-align:center!important}.kachel{margin:0 auto 16px}.karten-punkte{justify-items:center}}
    .farb-vorschau{position:fixed;left:14px;bottom:14px;z-index:2000;display:flex;gap:4px;align-items:center;
      background:#fff;border-radius:999px;padding:5px 6px 5px 12px;box-shadow:0 8px 24px rgba(0,0,0,.18);
      font:600 13px 'Roboto Condensed',Arial,sans-serif;color:#333}
    .farb-vorschau a{padding:6px 10px;border-radius:999px;color:#333;text-decoration:none}
    .farb-vorschau a.an{background:${rgb(t.main)};color:#fff}
    @media(max-width:850px){.farb-vorschau{bottom:86px;left:8px;font-size:12px}}`;
  // ---------- Neues Karten-Design für die Farbkonzepte ----------
  // Icons: Lucide (ISC-Lizenz, lucide.dev)
  const ico = (inner, cls = '') => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
  const I = {
    paket: '<path d="M16.5 9.4 7.55 4.24"/><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><path d="M3.27 6.96 12 12.01l8.73-5.05"/><path d="M12 22.08V12"/>',
    werkzeug: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
    lkw: '<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/>',
    recycle: '<path d="M7 19H4.815a1.83 1.83 0 0 1-1.57-.881 1.785 1.785 0 0 1-.004-1.784L7.196 9.5"/><path d="M11 19h8.203a1.83 1.83 0 0 0 1.556-.89 1.784 1.784 0 0 0 0-1.775l-1.226-2.12"/><path d="m14 16-3 3 3 3"/><path d="M8.293 13.596 7.196 9.5 3.1 10.598"/><path d="m9.344 5.811 1.093-1.892A1.83 1.83 0 0 1 11.985 3a1.784 1.784 0 0 1 1.546.888l3.943 6.843"/><path d="m13.378 9.633 4.096 1.098 1.097-4.096"/>',
    haus: '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>',
    globus: '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
    haken: '<path d="M20 6 9 17l-5-5"/>',
    pfeil: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>'
  };
  const KARTEN = [
    ['paket', ['Privat & Gewerbe', 'Preis sofort online']],
    ['werkzeug', ['Werkzeug inklusive', 'Preis sofort online']],
    ['lkw', ['Transporter bis 3,5 t', 'Auch Einzelstücke']],
    ['recycle', ['Ausräumen & Abtransport', 'Fachgerechte Entsorgung']]
  ];
  const VORTEILE = ['haus', 'lkw', 'werkzeug', 'globus'];

  function neuesDesign() {
    document.querySelectorAll('#leistungen .tarif-card').forEach((k, i) => {
      const d = KARTEN[i]; if (!d || k.querySelector('.kachel')) return;
      const alt = k.querySelector('img, .emoji-icon');
      const kachel = document.createElement('div');
      kachel.className = 'kachel';
      kachel.innerHTML = ico(I[d[0]]);
      if (alt) alt.replaceWith(kachel); else k.prepend(kachel);
      const p = k.querySelector('p');
      const ul = document.createElement('ul');
      ul.className = 'karten-punkte';
      ul.innerHTML = d[1].map(t => `<li>${ico(I.haken)}<span>${t}</span></li>`).join('');
      p.after(ul);
      const btn = k.querySelector('.tarif-btn:not(.wa)');
      if (btn) btn.insertAdjacentHTML('beforeend', ico(I.pfeil, 'pfeil'));
    });
    document.querySelectorAll('.vorteil .icon').forEach((el, i) => {
      if (VORTEILE[i]) el.innerHTML = ico(I[VORTEILE[i]]);
    });
  }

  function los() {
    document.head.appendChild(extra);
    umfaerben();
    neuesDesign();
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
