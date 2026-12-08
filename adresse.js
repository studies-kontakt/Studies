// Adress-Eingabe: Straße + Hausnummer in einem Feld, mit Vorschlägen beim Tippen (OpenRouteService / Pelias)
(function () {
  'use strict';

  const API_KEY = 'eyJvcmciOiI1YjNjZTM1OTc4NTExMTAwMDFjZjYyNDgiLCJpZCI6IjZhMzUxMGQyMDMzODRhNzNiY2ExYmFiYjRjYTRhYTRkIiwiaCI6Im11cm11cjY0In0=';
  const URL_AUTO = 'https://api.heigit.org/pelias/v1/autocomplete';
  const FOKUS = { lat: 49.7596, lon: 6.6439 }; // Trier

  const css = document.createElement('style');
  css.textContent =
    '.adr-wrap{position:relative;grid-column:1/-1;width:100%}' +
    '.adr-wrap input{width:100%}' +
    '.adr-liste{position:absolute;left:0;right:0;top:100%;z-index:50;background:#fff;border:1px solid #cfd8d8;border-radius:10px;' +
    'box-shadow:0 8px 24px rgba(0,0,0,.12);margin-top:-8px;overflow:hidden;display:none}' +
    '.adr-item{padding:10px 12px;cursor:pointer;font-size:15px;line-height:1.3;border-bottom:1px solid #eef2f2}' +
    '.adr-item:last-child{border-bottom:none}' +
    '.adr-item small{display:block;color:#6b7b7d;font-size:13px}' +
    '.adr-item.aktiv,.adr-item:hover{background:#e3f1f2}';
  document.head.appendChild(css);

  // "Saarstraße 10a" -> { strasse: "Saarstraße", nr: "10a" }
  function zerlegen(text) {
    const t = text.trim().replace(/,\s*$/, '');
    const vorne = t.match(/^(\d+\s*[a-zA-Z]?)\s*,?\s+(\D.*)$/); // "12, Rue X" (Luxemburg/Frankreich)
    if (vorne) return { strasse: vorne[2].trim(), nr: vorne[1].replace(/\s+/g, '') };
    const m = t.match(/^(.*?\D)\s*(\d+\s*[a-zA-Z]?(?:\s*[-\/]\s*\d+\s*[a-zA-Z]?)?)$/);
    if (m) return { strasse: m[1].trim(), nr: m[2].replace(/\s+/g, '') };
    return { strasse: t, nr: '' };
  }

  function einrichten(p) {
    const strasse = document.getElementById(p + '_strasse');
    const nr = document.getElementById(p + '_hausnr');
    const plz = document.getElementById(p + '_plz');
    const stadt = document.getElementById(p + '_stadt');
    if (!strasse || !nr) return;

    const gruppe = strasse.parentNode;
    strasse.style.display = 'none';
    nr.style.display = 'none';

    const wrap = document.createElement('div');
    wrap.className = 'adr-wrap';
    const feld = document.createElement('input');
    feld.type = 'text';
    feld.id = p + '_adresse';
    feld.placeholder = 'Straße und Hausnummer';
    feld.autocomplete = 'off';
    feld.value = [strasse.value, nr.value].filter(Boolean).join(' ');
    const liste = document.createElement('div');
    liste.className = 'adr-liste';
    wrap.appendChild(feld);
    wrap.appendChild(liste);
    gruppe.insertBefore(wrap, strasse);

    let treffer = [];
    let aktiv = -1;
    let timer = null;
    let anfrageNr = 0;

    function uebernehmenText() {
      const z = zerlegen(feld.value);
      strasse.value = z.strasse;
      nr.value = z.nr;
    }

    function schliessen() { liste.style.display = 'none'; aktiv = -1; }

    function zeigen() {
      liste.innerHTML = '';
      if (!treffer.length) return schliessen();
      treffer.forEach((t, i) => {
        const d = document.createElement('div');
        d.className = 'adr-item' + (i === aktiv ? ' aktiv' : '');
        const zeile1 = document.createElement('span');
        zeile1.textContent = t.zeile1;
        const zeile2 = document.createElement('small');
        zeile2.textContent = t.zeile2;
        d.appendChild(zeile1);
        d.appendChild(zeile2);
        d.addEventListener('mousedown', e => { e.preventDefault(); waehlen(i); });
        liste.appendChild(d);
      });
      liste.style.display = 'block';
    }

    function waehlen(i) {
      const t = treffer[i];
      if (!t) return;
      strasse.value = t.strasse;
      nr.value = t.nr;
      if (plz) plz.value = t.plz;
      if (stadt) stadt.value = t.stadt;
      feld.value = t.nr ? `${t.strasse} ${t.nr}` : `${t.strasse} `;
      schliessen();
      if (!t.nr) feld.focus(); // Hausnummer fehlt noch
    }

    async function suchen(text) {
      const meine = ++anfrageNr;
      const url = `${URL_AUTO}?api_key=${API_KEY}&text=${encodeURIComponent(text)}` +
        `&focus.point.lat=${FOKUS.lat}&focus.point.lon=${FOKUS.lon}&layers=address,street&size=6&lang=de`;
      try {
        const res = await fetch(url);
        if (!res.ok) throw new Error(res.status);
        const data = await res.json();
        if (meine !== anfrageNr) return; // veraltete Antwort
        const gesehen = new Set();
        treffer = (data.features || []).map(f => {
          const pr = f.properties || {};
          const s = pr.street || pr.name || '';
          const n = pr.housenumber || '';
          const o = pr.locality || pr.localadmin || pr.county || '';
          const land = pr.country_a && pr.country_a !== 'DEU' ? `, ${pr.country}` : '';
          return {
            strasse: s, nr: n, plz: pr.postalcode || '', stadt: o,
            zeile1: n ? `${s} ${n}` : s,
            zeile2: `${pr.postalcode || ''} ${o}${land}`.trim()
          };
        }).filter(t => {
          const k = t.zeile1 + '|' + t.zeile2;
          if (!t.strasse || gesehen.has(k)) return false;
          gesehen.add(k);
          return true;
        });
        aktiv = -1;
        zeigen();
      } catch (e) {
        console.warn('Adressvorschläge nicht verfügbar:', e);
        treffer = [];
        schliessen();
      }
    }

    feld.addEventListener('input', () => {
      uebernehmenText();
      clearTimeout(timer);
      const text = feld.value.trim();
      if (text.length < 3) { treffer = []; return schliessen(); }
      timer = setTimeout(() => suchen(text), 300);
    });

    feld.addEventListener('keydown', e => {
      if (liste.style.display !== 'block') return;
      if (e.key === 'ArrowDown') { aktiv = Math.min(treffer.length - 1, aktiv + 1); zeigen(); e.preventDefault(); }
      else if (e.key === 'ArrowUp') { aktiv = Math.max(0, aktiv - 1); zeigen(); e.preventDefault(); }
      else if (e.key === 'Enter' && aktiv >= 0) { waehlen(aktiv); e.preventDefault(); }
      else if (e.key === 'Escape') schliessen();
    });

    feld.addEventListener('blur', () => { uebernehmenText(); setTimeout(schliessen, 150); });
  }

  window.AdressSuche = { einrichten: prefixe => prefixe.forEach(einrichten), zerlegen };
})();
