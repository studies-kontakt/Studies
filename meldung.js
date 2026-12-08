// Professionelles Meldungsfenster (statt alert)
(function () {
  'use strict';

  const css = document.createElement('style');
  css.textContent =
    '.mld-hg{position:fixed;inset:0;background:rgba(8,40,46,.55);backdrop-filter:blur(3px);display:flex;align-items:center;justify-content:center;z-index:10000;padding:20px;opacity:0;transition:opacity .25s}' +
    '.mld-hg.offen{opacity:1}' +
    '.mld-box{background:#fff;border-radius:18px;max-width:420px;width:100%;padding:34px 28px 26px;text-align:center;box-shadow:0 20px 60px rgba(0,0,0,.25);transform:translateY(16px) scale(.97);transition:transform .25s;font-family:"Roboto Condensed",sans-serif}' +
    '.mld-hg.offen .mld-box{transform:none}' +
    '.mld-icon{width:72px;height:72px;border-radius:50%;margin:0 auto 18px;display:flex;align-items:center;justify-content:center}' +
    '.mld-icon svg{width:38px;height:38px}' +
    '.mld-erfolg .mld-icon{background:#e3f1f2;color:#0d5c69}' +
    '.mld-fehler .mld-icon{background:#fdecea;color:#c0392b}' +
    '.mld-titel{font-size:24px;font-weight:700;color:#0d5c69;margin:0 0 10px}' +
    '.mld-fehler .mld-titel{color:#c0392b}' +
    '.mld-text{font-size:16px;color:#4a5a5c;line-height:1.55;margin:0 0 24px}' +
    '.mld-btn{background:#0d5c69;color:#fff;border:none;border-radius:10px;padding:13px 30px;font-size:17px;font-weight:600;cursor:pointer;min-width:160px;font-family:inherit}' +
    '.mld-btn:hover{background:#094650}' +
    '.mld-akzent{height:4px;width:56px;background:#ffc53d;border-radius:4px;margin:0 auto 16px}';
  document.head.appendChild(css);

  const ICON = {
    erfolg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
    fehler: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><line x1="12" y1="7" x2="12" y2="13"/><circle cx="12" cy="17" r="0.6" fill="currentColor"/></svg>'
  };

  function zeigen(opt) {
    const typ = opt.typ === 'fehler' ? 'fehler' : 'erfolg';
    const hg = document.createElement('div');
    hg.className = 'mld-hg mld-' + typ;
    hg.setAttribute('role', 'dialog');
    hg.setAttribute('aria-modal', 'true');
    hg.innerHTML =
      '<div class="mld-box">' +
      '<div class="mld-icon">' + ICON[typ] + '</div>' +
      '<h3 class="mld-titel"></h3><div class="mld-akzent"></div>' +
      '<p class="mld-text"></p>' +
      '<button type="button" class="mld-btn"></button>' +
      '</div>';
    hg.querySelector('.mld-titel').textContent = opt.titel || '';
    hg.querySelector('.mld-text').textContent = opt.text || '';
    const btn = hg.querySelector('.mld-btn');
    btn.textContent = opt.button || 'OK';
    document.body.appendChild(hg);
    requestAnimationFrame(() => hg.classList.add('offen'));
    btn.focus();
    let zu = false;
    function schliessen() {
      if (zu) return; zu = true;
      hg.classList.remove('offen');
      setTimeout(() => { hg.remove(); if (opt.danach) opt.danach(); }, 220);
    }
    btn.addEventListener('click', schliessen);
    if (typ === 'fehler') hg.addEventListener('click', e => { if (e.target === hg) schliessen(); });
    document.addEventListener('keydown', function esc(e) {
      if (e.key === 'Escape' || e.key === 'Enter') { document.removeEventListener('keydown', esc); schliessen(); }
    });
  }

  window.Meldung = {
    erfolg: (danach) => zeigen({
      typ: 'erfolg',
      titel: 'Vielen Dank für Ihre Anfrage!',
      text: 'Ihre Anfrage wurde erfolgreich versendet. Wir prüfen alle Angaben und melden uns schnellstmöglich bei Ihnen.',
      button: 'Weiter',
      danach
    }),
    fehler: (danach) => zeigen({
      typ: 'fehler',
      titel: 'Senden fehlgeschlagen',
      text: 'Ihre Anfrage konnte leider nicht versendet werden. Bitte versuchen Sie es später erneut oder schreiben Sie uns direkt per WhatsApp.',
      button: 'OK',
      danach
    }),
    zeigen
  };
})();
