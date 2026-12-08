// Fliegender Teppich mit Transporter – Canvas-Animation (Hero)
(function () {
  const box = document.querySelector('.flug');
  if (!box || !window.HTMLCanvasElement) return;

  const W = 1014, H = 510;          // Bildgröße der Ebenen
  const OBEN = 60, UNTEN = 110;     // Platz für Wellen, Flug und Schatten

  const lade = src => new Promise((ok, fehler) => {
    const i = new Image(); i.onload = () => ok(i); i.onerror = fehler; i.src = src;
  });
  const basis = (document.currentScript && document.currentScript.src) || location.href;
  const pfad = n => new URL('Img/fotos/' + n, basis).href;

  Promise.all([lade(pfad('flug-teppich.webp')), lade(pfad('flug-van.webp'))]).then(([teppich, van]) => {
    const c = document.createElement('canvas');
    c.width = W; c.height = H + OBEN + UNTEN;
    c.setAttribute('role', 'img');
    c.setAttribute('aria-label', 'Studies Transporter auf fliegendem Teppich');
    const ctx = c.getContext('2d');
    const puffer = document.createElement('canvas');
    puffer.width = W; puffer.height = H + OBEN;
    const pc = puffer.getContext('2d');

    box.innerHTML = '';
    box.appendChild(c);
    box.classList.add('aktiv');

    const ruhig = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const STREIFEN = 3;

    // Welle: läuft von vorn (links) nach hinten (rechts), an den Enden stärker
    function welle(x, t) {
      const u = x / W;
      // unter dem Transporter (u 0.2 – 0.87) bleibt der Teppich ruhig, die Enden flattern
      const links = Math.max(0, (0.24 - u) / 0.24), rechts = Math.max(0, (u - 0.84) / 0.16);
      const rand = Math.min(1, Math.max(links, rechts));
      const amp = 1.2 + 24 * Math.pow(rand, 1.4);
      return amp * Math.sin(t * 2.6 - u * 11)
        + 5 * rand * Math.sin(t * 1.4 - u * 5 + 1.2);
    }

    // Windstreifen
    const wind = Array.from({ length: 7 }, (_, i) => ({
      y: OBEN + 120 + Math.random() * 300,
      len: 80 + Math.random() * 160,
      v: 260 + Math.random() * 260,
      x: Math.random() * W,
      a: 0.12 + Math.random() * 0.18
    }));

    let sichtbar = true, letzte = performance.now(), t0 = letzte;
    new IntersectionObserver(e => { sichtbar = e[0].isIntersecting; }).observe(box);

    function bild(jetzt) {
      const dt = Math.min((jetzt - letzte) / 1000, 0.05); letzte = jetzt;
      const t = ruhig ? 0 : (jetzt - t0) / 1000;
      const schweben = 0;
      const neigung = 0;

      ctx.clearRect(0, 0, c.width, c.height);

      // Schatten am Boden (wird kleiner, wenn der Teppich steigt)
      const s = 0.92 + Math.sin(t * 1.3) * 0.03;
      const sy = H + OBEN + 62;
      const g = ctx.createRadialGradient(W / 2, sy, 10, W / 2, sy, 360 * s);
      g.addColorStop(0, 'rgba(0,25,70,' + (0.42 * s) + ')');
      g.addColorStop(1, 'rgba(0,25,70,0)');
      ctx.save(); ctx.translate(W / 2, sy); ctx.scale(1, 0.13); ctx.translate(-W / 2, -sy);
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(W / 2, sy, 380 * s, 0, Math.PI * 2); ctx.fill();
      ctx.restore();

      // Wind
      if (!ruhig) {
        ctx.lineCap = 'round';
        for (const w of wind) {
          w.x += w.v * dt;
          if (w.x - w.len > W) { w.x = -40; w.y = OBEN + 120 + Math.random() * 300; }
          const lg = ctx.createLinearGradient(w.x - w.len, 0, w.x, 0);
          lg.addColorStop(0, 'rgba(255,255,255,0)');
          lg.addColorStop(1, 'rgba(255,255,255,' + w.a + ')');
          ctx.strokeStyle = lg; ctx.lineWidth = 2.5;
          ctx.beginPath(); ctx.moveTo(w.x - w.len, w.y - schweben * 0.3); ctx.lineTo(w.x, w.y - schweben * 0.3); ctx.stroke();
        }
      }

      // Teppich in schmalen Streifen verformen + Licht/Schatten je nach Steigung
      pc.clearRect(0, 0, puffer.width, puffer.height);
      for (let x = 0; x < W; x += STREIFEN) {
        pc.drawImage(teppich, x, 0, STREIFEN, H, x, OBEN + welle(x, t), STREIFEN + 0.6, H);
      }
      pc.globalCompositeOperation = 'source-atop';
      for (let x = 0; x < W; x += STREIFEN) {
        const steigung = welle(x + STREIFEN, t) - welle(x, t);
        const k = Math.max(-1, Math.min(1, steigung / 1.6));
        pc.fillStyle = k > 0 ? 'rgba(0,0,0,' + (k * 0.22) + ')' : 'rgba(255,240,220,' + (-k * 0.16) + ')';
        pc.fillRect(x, 0, STREIFEN + 0.6, puffer.height);
      }
      pc.globalCompositeOperation = 'source-over';

      ctx.save();
      ctx.translate(W / 2, OBEN + H / 2 - schweben);
      ctx.rotate(neigung);
      ctx.translate(-W / 2, -(OBEN + H / 2));
      ctx.drawImage(puffer, 0, 0);

      // Transporter steht fest auf dem Teppich
      ctx.drawImage(van, 0, OBEN);
      ctx.restore();

      if (!ruhig && sichtbar) requestAnimationFrame(bild);
      else if (!ruhig) warte();
    }
    function warte() {
      const id = setInterval(() => { if (sichtbar) { clearInterval(id); letzte = performance.now(); requestAnimationFrame(bild); } }, 300);
    }
    requestAnimationFrame(bild);
  }).catch(() => { /* Bild bleibt als Fallback stehen */ });
})();
