// Schwere Gegenstände (über 100 kg): Formular-Abschnitt + Aufpreis-Berechnung
(function () {
  'use strict';

  // Aufpreis pro Gegenstand nach Gewicht
  function aufpreisFuerGewicht(kg) {
    kg = Number(kg) || 0;
    if (kg > 250) return 200;
    if (kg > 200) return 150;
    if (kg > 150) return 100;
    if (kg >= 100) return 50;
    return 0;
  }

  function aufpreisSchwer(liste) {
    return (liste || []).reduce((s, g) => s + aufpreisFuerGewicht(g.kg), 0);
  }

  function zeile() {
    const d = document.createElement('div');
    d.className = 'schwer-item';
    d.innerHTML =
      '<input type="text" class="schwer-art" placeholder="Gegenstand (z.B. Klavier, Tresor)">' +
      '<input type="number" class="schwer-kg" min="100" step="1" placeholder="Gewicht in kg">' +
      '<button type="button" class="schwer-remove" title="Entfernen">🗑️</button>';
    d.querySelector('.schwer-remove').onclick = () => {
      const liste = d.parentNode;
      d.remove();
      if (!liste.children.length) liste.appendChild(zeile());
    };
    return d;
  }

  function einbauen(container) {
    if (!container) return;
    container.innerHTML =
      '<style>' +
      '.schwer-box{margin:10px 0 20px}' +
      '.schwer-gruppe{display:flex;flex-wrap:wrap;gap:10px;margin-bottom:16px}' +
      '.schwer-gruppe input[type=radio]{display:none}' +
      '.schwer-gruppe label{flex:1;text-align:center;padding:10px 12px;border-radius:10px;background:#f6f9f9;border:1px solid #ccc;cursor:pointer;min-width:80px;font-weight:500}' +
      '.schwer-gruppe input[type=radio]:checked + label{background:#0d5c69;color:#fff;border-color:#094650}' +
      '.schwer-item{display:flex;gap:8px;margin-bottom:8px;flex-wrap:wrap}' +
      '.schwer-item .schwer-art{flex:2;min-width:150px;margin:0}' +
      '.schwer-item .schwer-kg{flex:1;min-width:110px;margin:0}' +
      '.schwer-remove{background:none;border:1px solid #ccc;border-radius:6px;cursor:pointer;padding:0 10px}' +
      '.schwer-add{background:none;border:1px dashed #0d5c69;color:#0d5c69;border-radius:6px;padding:8px 12px;cursor:pointer;margin-top:4px}' +
      '.schwer-hinweis{font-size:14px;color:#666;margin:4px 0 10px}' +
      '</style>' +
      '<label>Schwere Gegenstände über 100 kg vorhanden?</label>' +
      '<div class="schwer-gruppe">' +
      '<input type="radio" id="schwer_ja" name="schwer" value="Ja"><label for="schwer_ja">Ja</label> ' +
      '<input type="radio" id="schwer_nein" name="schwer" value="Nein" checked><label for="schwer_nein">Nein</label>' +
      '</div>' +
      '<div class="schwer-box" id="schwerBox" style="display:none">' +
      '<p class="schwer-hinweis">Bitte Gegenstand und ungefähres Gewicht angeben. Aufpreis pro Gegenstand: ab 100 kg 50 €, über 150 kg 100 €, über 200 kg 150 €, über 250 kg 200 €.</p>' +
      '<div id="schwerListe"></div>' +
      '<button type="button" class="schwer-add" id="schwerAdd">+ Weiteren Gegenstand hinzufügen</button>' +
      '</div>';
    const box = container.querySelector('#schwerBox');
    const liste = container.querySelector('#schwerListe');
    liste.appendChild(zeile());
    container.querySelector('#schwerAdd').onclick = () => liste.appendChild(zeile());
    const ja = container.querySelector('#schwer_ja');
    container.querySelectorAll('input[name="schwer"]').forEach(r =>
      r.addEventListener('change', () => { box.style.display = ja.checked ? 'block' : 'none'; }));
  }

  // Liest die Eingaben. Gibt null zurück (mit Hinweis), wenn "Ja" gewählt, aber nichts Gültiges eingetragen ist.
  function lesen() {
    const ja = document.getElementById('schwer_ja');
    if (!ja || !ja.checked) return [];
    const liste = [];
    document.querySelectorAll('#schwerListe .schwer-item').forEach(z => {
      const art = z.querySelector('.schwer-art').value.trim();
      const kg = parseFloat(z.querySelector('.schwer-kg').value);
      if (art && kg > 0) liste.push({ art: art, kg: kg });
    });
    if (!liste.length) {
      alert('❌ Bitte geben Sie bei den schweren Gegenständen an, was es ist und wie viel es wiegt.');
      return null;
    }
    return liste;
  }

  // HTML für die Übersicht
  function uebersicht(liste) {
    if (!liste || !liste.length) return 'Keine';
    return liste.map(g => {
      const a = aufpreisFuerGewicht(g.kg);
      const art = String(g.art).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
      return `• ${art} – ${g.kg} kg${a ? ` (+${a} €)` : ''}`;
    }).join('<br>');
  }

  window.SchwereGegenstaende = { einbauen, lesen, aufpreisSchwer, aufpreisFuerGewicht, uebersicht };
})();
