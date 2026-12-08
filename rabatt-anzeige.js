// ========================================
// RABATTE ANZEIGEN
// Benötigt: firebase-app-compat.js, firebase-database-compat.js, firebase-config.js
// Texte werden nur als Text eingefügt (textContent), nie als HTML.
// ========================================
(function() {
  const aktionenRef = firebase.database().ref('rabattAktionen');
  const aktuelleSeite = window.location.pathname.split('/').pop().replace('.html', '') || 'index';
  const seitenMapping = {
    'index': 'index',
    'Umzug': 'umzug',
    'MoebelAufbau': 'moebel',
    'Transport': 'transport'
  };

  const seite = seitenMapping[aktuelleSeite] || aktuelleSeite;

  aktionenRef.once('value', (snapshot) => {
    const aktionen = [];
    snapshot.forEach((child) => {
      aktionen.push(child.val());
    });

    const relevante = aktionen.filter(a =>
      a && Array.isArray(a.seiten) && a.seiten.includes(seite) &&
      typeof a.titel === 'string' && typeof a.text === 'string'
    );

    if (relevante.length === 0) return;

    const container = document.createElement('div');
    container.style.cssText = 'margin:20px auto;max-width:800px;';

    relevante.forEach(aktion => {
      const farbe = RABATT_FARBEN.includes(aktion.farbe) ? aktion.farbe : RABATT_FARBEN[0];
      const [bg, textColor] = farbe.split(',');

      const box = document.createElement('div');
      box.style.cssText = `
        background:${bg};
        color:${textColor};
        padding:18px 22px;
        border-radius:12px;
        margin-bottom:15px;
        border-left:4px solid ${textColor};
        box-shadow:0 4px 15px rgba(0,0,0,0.08);
      `;

      const titel = document.createElement('strong');
      titel.style.cssText = 'display:block;margin-bottom:5px;font-size:17px;';
      titel.textContent = aktion.titel;

      const text = document.createElement('div');
      text.style.cssText = 'font-size:15px;';
      text.textContent = aktion.text;

      box.appendChild(titel);
      box.appendChild(text);
      container.appendChild(box);
    });

    const ziel = document.getElementById("rabatt-hinweis");
    if (ziel) ziel.appendChild(container);
  }).catch(error => {
    console.error('Fehler beim Laden der Rabatte:', error);
  });
})();
