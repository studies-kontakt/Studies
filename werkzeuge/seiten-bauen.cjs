// Baut die französischen und englischen Seiten (/fr/, /en/), die Regionen-Seiten,
// die SEO-Angaben im <head> (Titel, Beschreibung, hreflang, Schema) und die sitemap.xml.
//
// Aufruf (im Hauptordner):   node werkzeuge/seiten-bauen.cjs
// Nach jeder Textänderung an den deutschen Seiten oder in sprache.js erneut ausführen.
'use strict';

const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');
const INHALT = require('./regionen-inhalt.cjs');

const ROOT = path.resolve(__dirname, '..');
const DOMAIN = 'https://studies-service.de';
const SPRACHEN = ['de', 'fr', 'en'];
const WA_NR = '+491782550568';
const HEUTE = new Date().toISOString().slice(0, 10);

// ---------------------------------------------------------------------------
// Seiten: Datei je Sprache, Titel und Beschreibung für Google
// ---------------------------------------------------------------------------
const SEITEN = [
  {
    id: 'start', datei: { de: 'index.html', fr: 'fr/index.html', en: 'en/index.html' }, prio: '1.0', firma: true,
    titel: {
      de: 'Umzugsunternehmen Trier & Luxemburg – Preis online | Studies',
      fr: 'Déménageur Luxembourg & Trèves – débarras, transport | Studies',
      en: 'Removal Company Luxembourg & Trier – House Clearance | Studies',
    },
    beschreibung: {
      de: 'Umzugsfirma aus Trier: Umzüge, Entrümpelung, Möbelmontage und Transporte in Trier, Rheinland-Pfalz und Luxemburg. Umzugskosten sofort online berechnen – faire Preise.',
      fr: 'Déménageur pour le Luxembourg et la Grande Région : déménagement, petit déménagement, débarras, montage de meubles et transport. Prix en ligne immédiat ou devis sur WhatsApp.',
      en: 'Moving company based in Trier: removals, house clearance, furniture assembly and van transport in Luxembourg, Trier and across the EU. Get your price online.',
    },
  },
  {
    id: 'umzug', datei: { de: 'Unterseiten/Umzug.html', fr: 'fr/demenagement.html', en: 'en/moving.html' }, prio: '0.9',
    titel: {
      de: 'Umzug Trier – Umzugskosten sofort online berechnen | Studies',
      fr: 'Déménagement Luxembourg & Trèves – devis en ligne | Studies',
      en: 'Moving Company Luxembourg & Trier – Instant Quote | Studies',
    },
    beschreibung: {
      de: 'Umzugsunternehmen in Trier: Umzugshelfer, Transporter und Möbel Ab- und Aufbau. Adressen eingeben und Umzugskosten sofort online berechnen – privat, Gewerbe & Praxis.',
      fr: 'Société de déménagement pour le Luxembourg et Trèves : saisissez vos adresses et obtenez le prix de votre déménagement immédiatement – démontage et montage des meubles inclus.',
      en: 'Moving in Luxembourg, Trier or Rhineland-Palatinate? Enter your addresses and get your removal price instantly – furniture disassembly and assembly included.',
    },
  },
  {
    id: 'moebel', datei: { de: 'Unterseiten/MoebelAufbau.html', fr: 'fr/montage-meubles.html', en: 'en/furniture-assembly.html' }, prio: '0.8',
    titel: {
      de: 'Möbelmontage Trier & Luxemburg – Ab- und Aufbau | Studies',
      fr: 'Montage de meubles Luxembourg & Trèves | Studies',
      en: 'Furniture Assembly Luxembourg & Trier | Studies',
    },
    beschreibung: {
      de: 'Möbel Ab- und Aufbau in Trier und Luxemburg: Schränke, Betten, Küchenmöbel. Werkzeug inklusive – Preis sofort online berechnen.',
      fr: 'Démontage et montage de meubles au Luxembourg et à Trèves : armoires, lits, cuisines. Outils inclus – calculez votre prix en ligne.',
      en: 'Furniture disassembly and assembly in Luxembourg and Trier: wardrobes, beds, kitchens. Tools included – get your price online.',
    },
  },
  {
    id: 'transport', datei: { de: 'Unterseiten/Transport.html', fr: 'fr/transport.html', en: 'en/transport.html' }, prio: '0.8',
    titel: {
      de: 'Transportunternehmen Trier – Transporter mit Fahrer | Studies',
      fr: 'Camionnette avec chauffeur Luxembourg – petit déménagement | Studies',
      en: 'Man with a Van Luxembourg & Trier | Studies',
    },
    beschreibung: {
      de: 'Transportservice mit Transporter bis 3,5 t und Fahrer – auch für einzelne Möbelstücke. Trier, Rheinland-Pfalz, Luxemburg und EU-weit. Preis online berechnen.',
      fr: 'Service de transport avec camionnette jusqu’à 3,5 t et chauffeur – même pour un seul meuble. Luxembourg, Trèves et toute l’UE. Prix en ligne.',
      en: 'Van transport with driver, up to 3.5 t – even for single items of furniture. Luxembourg, Trier and across the EU. Get your price online.',
    },
  },
  {
    id: 'ueber', datei: { de: 'Unterseiten/ÜberUns.html', fr: 'fr/a-propos.html', en: 'en/about.html' }, prio: '0.6',
    titel: {
      de: 'Über Studies – Umzüge & Transporte aus Trier',
      fr: 'À propos de Studies – déménagements depuis Trèves',
      en: 'About Studies – Removals & Transport from Trier',
    },
    beschreibung: {
      de: 'Studies: Umzüge, Möbelmontage, Transporte und Entrümpelung von Trier aus – in Rheinland-Pfalz, Luxemburg und EU-weit. Ein persönlicher Ansprechpartner für Ihre Anfrage.',
      fr: 'Studies : déménagements, montage de meubles, transports et débarras depuis Trèves – au Luxembourg, en Rhénanie-Palatinat et dans toute l’UE.',
      en: 'Studies: removals, furniture assembly, transport and house clearance from Trier – in Luxembourg, Rhineland-Palatinate and across the EU.',
    },
  },
  {
    id: 'lux', region: true, datei: { de: 'umzug-luxemburg.html', fr: 'fr/demenagement-luxembourg.html', en: 'en/removals-luxembourg.html' }, prio: '0.9',
    titel: {
      de: 'Umzugsfirma Luxemburg – Umzug in & nach Luxemburg | Studies',
      fr: 'Déménageur Luxembourg – déménagement au & vers le Luxembourg | Studies',
      en: 'Removal Company Luxembourg – Moving in & to Luxembourg | Studies',
    },
    beschreibung: {
      de: 'Umzugsunternehmen für Luxemburg – Umzug in oder nach Luxemburg: Privat- und Gewerbeumzüge mit Möbel Ab- und Aufbau, von Trier aus. Preis sofort online berechnen oder per WhatsApp anfragen.',
      fr: 'Déménageur au Luxembourg : déménagement au Luxembourg ou vers le Luxembourg, petit déménagement, bureaux – particuliers et entreprises, démontage et montage des meubles. Prix en ligne immédiat ou demande sur WhatsApp.',
      en: 'Removal company for Luxembourg – man with a van, moving within or to Luxembourg: home and office removals with furniture assembly, based near Trier. Get your price online or ask on WhatsApp.',
    },
    linkText: { de: 'Umzug in & nach Luxemburg', fr: 'Déménagement au & vers le Luxembourg', en: 'Removals in & to Luxembourg' },
  },
  {
    id: 'entr', region: true, datei: { de: 'entruempelung-trier.html', fr: 'fr/debarras-luxembourg-treves.html', en: 'en/house-clearance-trier-luxembourg.html' }, prio: '0.9',
    titel: {
      de: 'Entrümpelung Trier & Luxemburg – Haushaltsauflösung | Studies',
      fr: 'Débarras & vide maison Luxembourg – Trèves | Studies',
      en: 'House Clearance & Junk Removal Luxembourg – Trier | Studies',
    },
    beschreibung: {
      de: 'Entrümpelung, Wohnungsauflösung, Haushaltsauflösung und Sperrmüll in Trier, Rheinland-Pfalz und Luxemburg: Ausräumen, Abtransport und fachgerechte Entsorgung. Jetzt per WhatsApp anfragen.',
      fr: 'Débarras de maison, vide maison, désencombrement de cave et grenier au Luxembourg et à Trèves : nous vidons, évacuons et éliminons dans les règles. Demandez votre prix sur WhatsApp.',
      en: 'House and flat clearance in Trier, Rhineland-Palatinate and Luxembourg: clearing, removal and proper disposal. Ask for your price on WhatsApp.',
    },
    linkText: { de: 'Entrümpelung Trier & Luxemburg', fr: 'Débarras Luxembourg & Trèves', en: 'House clearance Trier & Luxembourg' },
  },
  {
    id: 'senior', region: true, datei: { de: 'seniorenumzug-trier.html', fr: 'fr/demenagement-seniors.html', en: 'en/senior-moving.html' }, prio: '0.8',
    titel: {
      de: 'Seniorenumzug Trier & Luxemburg – Umzug ins Pflegeheim | Studies',
      fr: 'Déménagement senior Luxembourg & Trèves – maison de retraite | Studies',
      en: 'Senior Moving Trier & Luxembourg – Care Home Moves | Studies',
    },
    beschreibung: {
      de: 'Seniorenumzug in Trier, Rheinland-Pfalz und Luxemburg: Umzug ins betreute Wohnen oder Pflegeheim, Möbel Ab- und Aufbau und Wohnungsauflösung aus einer Hand. Preis sofort online berechnen.',
      fr: 'Déménagement senior au Luxembourg et à Trèves : résidence seniors ou maison de retraite, démontage et montage des meubles et débarras de l’ancien logement. Prix en ligne immédiat ou demande sur WhatsApp.',
      en: 'Senior moving in Trier, Rhineland-Palatinate and Luxembourg: moves into assisted living or care homes, furniture assembly and clearing the old home. Get your price online or ask on WhatsApp.',
    },
    linkText: { de: 'Seniorenumzug Trier & Luxemburg', fr: 'Déménagement senior Luxembourg & Trèves', en: 'Senior moving Trier & Luxembourg' },
  },
];
const NACH_ID = Object.fromEntries(SEITEN.map(s => [s.id, s]));

// Datei -> öffentliche Adresse (Cloudflare Pages liefert Seiten ohne .html aus)
function adresse(datei) {
  let p = '/' + datei.replace(/\\/g, '/');
  p = p.replace(/(^|\/)index\.html$/, '$1').replace(/\.html$/, '');
  return DOMAIN + encodeURI(p);
}
// Datei -> Link innerhalb der Seite (funktioniert online und lokal)
function link(datei) {
  return encodeURI(('/' + datei).replace(/(^|\/)index\.html$/, '$1'));
}

// DE-Pfad (ab Wurzel, decodiert) -> Seite
const DE_PFADE = new Map();
for (const s of SEITEN) {
  DE_PFADE.set('/' + s.datei.de, s);
  if (s.datei.de === 'index.html') DE_PFADE.set('/', s);
}

// ---------------------------------------------------------------------------
// SEO-Block im <head>
// ---------------------------------------------------------------------------
const esc = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const LOCALE = { de: 'de_DE', fr: 'fr_FR', en: 'en_GB' };
const LAND_LU = { de: 'Luxemburg', fr: 'Luxembourg', en: 'Luxembourg' };
const RLP = { de: 'Rheinland-Pfalz', fr: 'Rhénanie-Palatinat', en: 'Rhineland-Palatinate' };
const EU = { de: 'Europäische Union', fr: 'Union européenne', en: 'European Union' };

function firmaSchema(l) {
  let sameAs = [];
  try { sameAs = JSON.parse(fs.readFileSync(path.join(__dirname, 'profile.json'), 'utf8')).sameAs || []; } catch (e) {}
  const s = {
    '@context': 'https://schema.org',
    '@type': 'MovingCompany',
    '@id': DOMAIN + '/#firma',
    name: 'Studies',
    url: DOMAIN + '/',
    logo: DOMAIN + '/Img/Logo.png',
    image: [DOMAIN + '/Img/fotos/transporter-teppich.webp', DOMAIN + '/Img/fotos/ladung-lkw.webp', DOMAIN + '/Img/fotos/gewerbeumzug.webp'],
    description: NACH_ID.start.beschreibung[l],
    telephone: WA_NR,
    email: 'studies.kontakt@gmail.com',
    address: { '@type': 'PostalAddress', streetAddress: 'Herzogenbuschersstraße 1 d', addressLocality: 'Trier', postalCode: '54292', addressRegion: 'Rheinland-Pfalz', addressCountry: 'DE' },
    areaServed: [
      { '@type': 'City', name: l === 'fr' ? 'Trèves' : 'Trier' },
      { '@type': 'State', name: RLP[l] },
      { '@type': 'Country', name: LAND_LU[l] },
      { '@type': 'AdministrativeArea', name: EU[l] },
    ],
    contactPoint: { '@type': 'ContactPoint', contactType: 'customer service', telephone: WA_NR, email: 'studies.kontakt@gmail.com', url: 'https://wa.me/491782550568' },
    priceRange: '€€',
  };
  if (sameAs.length) s.sameAs = sameAs;
  return s;
}

function regionSchema(seite, l) {
  const c = INHALT[seite.id];
  return [
    {
      '@context': 'https://schema.org', '@type': 'Service',
      name: seite.linkText[l], serviceType: seite.linkText[l],
      description: seite.beschreibung[l], url: adresse(seite.datei[l]),
      provider: { '@type': 'MovingCompany', '@id': DOMAIN + '/#firma', name: 'Studies', url: DOMAIN + '/' },
      areaServed: c.orte.liste[l].map(n => ({ '@type': 'Place', name: n })),
    },
    {
      '@context': 'https://schema.org', '@type': 'FAQPage',
      mainEntity: c.faq.liste.map(q => ({ '@type': 'Question', name: q.f[l], acceptedAnswer: { '@type': 'Answer', text: q.a[l] } })),
    },
  ];
}

function seoBlock(seite, l) {
  const z = [];
  z.push('<!-- SEO:START (automatisch erzeugt von werkzeuge/seiten-bauen.cjs – hier nicht von Hand ändern) -->');
  z.push(`<title>${esc(seite.titel[l])}</title>`);
  z.push(`<meta name="description" content="${esc(seite.beschreibung[l])}">`);
  z.push(`<link rel="canonical" href="${adresse(seite.datei[l])}">`);
  for (const a of SPRACHEN) z.push(`<link rel="alternate" hreflang="${a}" href="${adresse(seite.datei[a])}">`);
  z.push(`<link rel="alternate" hreflang="x-default" href="${adresse(seite.datei.de)}">`);
  z.push(`<meta property="og:type" content="website">`);
  z.push(`<meta property="og:site_name" content="Studies">`);
  z.push(`<meta property="og:locale" content="${LOCALE[l]}">`);
  z.push(`<meta property="og:title" content="${esc(seite.titel[l])}">`);
  z.push(`<meta property="og:description" content="${esc(seite.beschreibung[l])}">`);
  z.push(`<meta property="og:url" content="${adresse(seite.datei[l])}">`);
  z.push(`<meta property="og:image" content="${DOMAIN}/Img/fotos/transporter-teppich.webp">`);
  const schemas = [];
  if (seite.firma) schemas.push(firmaSchema(l));
  if (seite.region) schemas.push(...regionSchema(seite, l));
  for (const s of schemas) z.push('<script type="application/ld+json">\n' + JSON.stringify(s, null, 2) + '\n</script>');
  z.push('<!-- SEO:END -->');
  return z.join('\n');
}

const SEO_RE = /<!-- SEO:START[\s\S]*?<!-- SEO:END -->\n?/;
function seoEinsetzen(html, block) {
  if (SEO_RE.test(html)) return html.replace(SEO_RE, block + '\n');
  // Erstes Mal: alte Angaben entfernen
  html = html
    .replace(/[ \t]*<title>[\s\S]*?<\/title>\s*\n?/i, '')
    .replace(/[ \t]*<meta\s+name="description"[^>]*>\s*\n?/gi, '')
    .replace(/[ \t]*<meta\s+property="og:[^>]*>\s*\n?/gi, '')
    .replace(/[ \t]*<link\s+rel="canonical"[^>]*>\s*\n?/gi, '')
    .replace(/[ \t]*<link\s+rel="alternate"\s+hreflang[^>]*>\s*\n?/gi, '')
    .replace(/[ \t]*<!--\s*JSON-LD[^>]*-->\s*\n?/gi, '')
    .replace(/[ \t]*<script type="application\/ld\+json">[\s\S]*?<\/script>\s*\n?/gi, '');
  const m = html.match(/<meta\s+name="viewport"[^>]*>\n?/i);
  if (!m) throw new Error('viewport-Meta fehlt');
  return html.replace(m[0], m[0].replace(/\n?$/, '\n') + block + '\n');
}

// ---------------------------------------------------------------------------
// Links in übersetzten Seiten: relativ -> ab Wurzel, deutsche Seiten -> Sprachversion
// ---------------------------------------------------------------------------
function linkUmschreiben(wert, quelldatei, l) {
  if (/^(?:[a-z]+:|#|\/\/|data:)/i.test(wert)) return wert;
  const m = wert.match(/^([^?#]*)(.*)$/);
  let p = m[1], rest = m[2];
  if (!p) return wert;
  let abs;
  if (p.startsWith('/')) abs = p;
  else abs = path.posix.normalize(path.posix.join('/', path.posix.dirname(quelldatei), p));
  let dec = abs;
  try { dec = decodeURIComponent(abs); } catch (e) {}
  const seite = DE_PFADE.get(dec);
  if (seite && l !== 'de') return link(seite.datei[l]) + rest;
  return encodeURI(dec) + rest;
}

function attributeUmschreiben(html, quelldatei, l) {
  return html.replace(/\b(href|src)="([^"]*)"/g, (all, a, v) => `${a}="${linkUmschreiben(v.replace(/&amp;/g, '&'), quelldatei, l).replace(/&/g, '&amp;')}"`);
}

const WA_TEXTE = {
  'Hallo%2C%20ich%20interessiere%20mich%20f%C3%BCr%20eine%20Entsorgung%20%2F%20Entr%C3%BCmpelung.': {
    fr: encodeURIComponent('Bonjour, je suis intéressé(e) par un débarras / une évacuation.'),
    en: encodeURIComponent('Hello, I am interested in a house clearance / disposal.'),
  },
};

// ---------------------------------------------------------------------------
// Übersetzte Seite aus deutscher Vorlage rendern (Texte über sprache.js)
// ---------------------------------------------------------------------------
async function uebersetzen(browser, seite, l, spracheJs) {
  const quelle = seite.datei.de;
  let html = fs.readFileSync(path.join(ROOT, quelle), 'utf8').replace(/^\uFEFF/, '').replace(/\r\n/g, '\n').replace(SEO_RE, '');
  const skripte = [];
  html = html.replace(/<script\b[\s\S]*?<\/script>/gi, s => `<!--SKRIPT:${skripte.push(s) - 1}-->`);

  const page = await browser.newPage();
  await page.route('**/*', r => r.abort());
  await page.setContent(html, { waitUntil: 'domcontentloaded' });
  await page.evaluate(() => {
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    window.__vorher = [];
    let n; while ((n = w.nextNode())) window.__vorher.push([n, n.nodeValue]);
  });
  await page.evaluate(l => { window.__SPRACHE_RENDER = l; }, l);
  await page.addScriptTag({ content: spracheJs });
  const { out, fehlend } = await page.evaluate(() => {
    const fehlend = [];
    for (const [n, alt] of window.__vorher) {
      const t = alt.replace(/\s+/g, ' ').trim();
      if (!n.isConnected || n.nodeValue !== alt || !/[A-Za-zÄÖÜäöüß]{3,}/.test(t)) continue;
      const p = n.parentElement;
      if (!p || p.closest('script,style,noscript,[data-keine-uebersetzung]')) continue;
      if (/^(Studies|Logo|WhatsApp|studies\.kontakt@gmail\.com|Transport|Obaida Al Khatib|E-Mail|Home|Kontakt)$/i.test(t) || /WhatsApp: \+49/.test(t)) continue;
      fehlend.push(t);
    }
    document.querySelectorAll('.sprachwahl,[data-sprache-js],script').forEach(e => e.remove());
    for (const el of document.querySelectorAll('*')) {
      for (const a of [...el.attributes]) if (/^data-(de|tr)-/.test(a.name)) el.removeAttribute(a.name);
    }
    return { out: '<!DOCTYPE html>\n' + document.documentElement.outerHTML + '\n', fehlend };
  });
  await page.close();

  html = out.replace(/<!--SKRIPT:(\d+)-->/g, (_, i) => skripte[+i]);
  // Skripte: relative Pfade und Weiterleitungen zum Rechner
  html = html.replace(/(['"])(review\d?\.html|kontakt\d?\.html|Kontakt2\.html|Tanke\.html)\1/g, (all, q, f) => q + '/Unterseiten/' + f + q);
  html = attributeUmschreiben(html, quelle, l);
  for (const [de, t] of Object.entries(WA_TEXTE)) html = html.split(de).join(t[l]);
  html = seoEinsetzen(html, seoBlock(seite, l));
  return { html, fehlend };
}

// ---------------------------------------------------------------------------
// Regionen-Seiten (Umzug Luxemburg, Entrümpelung)
// ---------------------------------------------------------------------------
const NAV = [
  ['start', { de: 'Home', fr: 'Accueil', en: 'Home' }],
  ['umzug', { de: 'Umzug', fr: 'Déménagement', en: 'Moving' }],
  ['moebel', { de: 'Möbel Ab-/Aufbau', fr: 'Montage / démontage de meubles', en: 'Furniture assembly' }],
  ['transport', { de: 'Transport', fr: 'Transport', en: 'Transport' }],
  ['lux', { de: 'Umzug Luxemburg', fr: 'Déménagement Luxembourg', en: 'Removals Luxembourg' }],
  ['entr', { de: 'Entrümpelung', fr: 'Débarras', en: 'House clearance' }],
  ['senior', { de: 'Seniorenumzug', fr: 'Déménagement senior', en: 'Senior moving' }],
  ['ueber', { de: 'Über uns', fr: 'À propos', en: 'About us' }],
];
const LINKNAMEN = {
  umzug: { de: 'Umzugspreis berechnen', fr: 'Calculer le prix du déménagement', en: 'Calculate moving price' },
  start: { de: 'Zur Startseite', fr: 'Page d’accueil', en: 'Home page' },
};
const FUSS = {
  impressum: { de: 'Impressum', fr: 'Mentions légales', en: 'Legal notice' },
  datenschutz: { de: 'Datenschutz', fr: 'Confidentialité', en: 'Privacy policy' },
  kontakt: { de: 'Kontakt', fr: 'Contact', en: 'Contact' },
  mobilAngebot: { de: '📝 Angebot', fr: '📝 Devis', en: '📝 Quote' },
};

function knopf(k, l, klasse) {
  const href = k.ziel ? link(NACH_ID[k.ziel].datei[l]) : k.href[l];
  const extern = /^https?:/.test(href);
  return `<a class="r-btn ${klasse}" href="${esc(href)}"${extern ? ' target="_blank" rel="noopener"' : ''}>${k.text[l]}</a>`;
}

function regionSeite(seite, l) {
  const c = INHALT[seite.id];
  const k1 = knopf(c.knopf1, l, c.knopf1.gruen ? 'r-btn-gruen' : 'r-btn-gelb');
  const k2 = knopf(c.knopf2, l, c.knopf1.gruen ? 'r-btn-rahmen' : 'r-btn-gruen');
  const k1cta = knopf(c.knopf1, l, c.knopf1.gruen ? 'r-btn-gruen' : 'r-btn-gelb');
  const k2cta = knopf(c.knopf2, l, 'r-btn-rahmen');
  const nav = NAV.map(([id, t]) => `    <a class="Kopfzeile-Link" href="${link(NACH_ID[id].datei[l])}">${t[l]}</a>`).join('\n');
  const weiter = c.links.map(id => `<a href="${link(NACH_ID[id].datei[l])}">${(NACH_ID[id].linkText || LINKNAMEN[id])[l]} →</a>`).join('\n      ');
  const mobilZiel = c.knopf1.ziel ? link(NACH_ID[c.knopf1.ziel].datei[l]) : 'mailto:studies.kontakt@gmail.com';
  const waHref = (c.knopf1.ziel ? c.knopf2 : c.knopf1).href[l];

  return `<!DOCTYPE html>
<html lang="${l}">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
${seoBlock(seite, l)}
<link rel="icon" href="/Img/Logo.png" type="image/png">
<link rel="stylesheet" href="/fonts/roboto-condensed.css?v=20261208b">
<link rel="stylesheet" href="/styles/Kopzeile.css?v=20261208b">
<link rel="stylesheet" href="/styles/footer.css?v=20261208b">
<link rel="stylesheet" href="/styles/regionen.css?v=20261209a">
</head>
<body>

<!-- Diese Seite wird von werkzeuge/seiten-bauen.cjs erzeugt. Texte ändern in werkzeuge/regionen-inhalt.cjs -->
<div class="Kopfzeile">
  <div class="left-logo">
    <a href="${link(NACH_ID.start.datei[l])}"><img src="/Img/Logo2.png" alt="Studies"></a>
  </div>
  <div class="center-logo">
    <a href="${link(NACH_ID.start.datei[l])}"><img src="/Img/Logo.png" alt="Studies Logo"></a>
  </div>
  <div class="right-menu">
    <div class="menu-button" id="menuButton"><div></div><div></div><div></div></div>
  </div>
  <div class="nav-links" id="navLinks">
${nav}
  </div>
</div>

<section class="r-hero">
  <div class="r-hero-box">
    <div>
      <span class="r-badge">${c.badge[l]}</span>
      <h1>${c.h1[l]}</h1>
      <p class="lead">${c.lead[l]}</p>
      <div class="r-buttons">
        ${k1}
        ${k2}
      </div>
    </div>
    <div><img src="${c.bild}" alt="${esc(c.bildAlt[l])}" width="1014" height="510"></div>
  </div>
</section>

<section class="r-abschnitt">
  <h2>${c.text.titel[l]}</h2>
  <div class="r-text">
${c.text.absaetze[l].map(p => `    <p>${p}</p>`).join('\n')}
  </div>
</section>

<section class="r-abschnitt">
  <h2>${c.karten.titel[l]}</h2>
  <div class="r-karten">
${c.karten.liste.map(k => `    <div class="r-karte"><span class="r-icon" aria-hidden="true">${k.icon}</span><h3>${k.t[l]}</h3><p>${k.p[l]}</p></div>`).join('\n')}
  </div>
</section>

<section class="r-abschnitt">
  <h2>${c.orte.titel[l]}</h2>
  <p class="r-unter">${c.orte.unter[l]}</p>
  <ul class="r-orte">
${c.orte.liste[l].map(o => `    <li>${o}</li>`).join('\n')}
  </ul>
</section>

<section class="r-abschnitt">
  <h2>${c.schritte.titel[l]}</h2>
  <div class="r-schritte">
${c.schritte.liste.map(s => `    <div class="r-schritt"><h3>${s.t[l]}</h3><p>${s.p[l]}</p></div>`).join('\n')}
  </div>
</section>

<section class="r-abschnitt r-faq">
  <h2>${c.faq.titel[l]}</h2>
${c.faq.liste.map(q => `  <details><summary>${q.f[l]}</summary><p>${q.a[l]}</p></details>`).join('\n')}
</section>

<section class="r-abschnitt">
  <div class="r-cta">
    <div>
      <h2>${c.cta.titel[l]}</h2>
      <p>${c.cta.text[l]}</p>
    </div>
    <div class="r-buttons">
      ${k1cta}
      ${k2cta}
    </div>
  </div>
  <p class="r-links">
      ${weiter}
  </p>
</section>

<div class="r-mobil">
  <a href="${esc(mobilZiel)}">${c.knopf1.ziel ? FUSS.mobilAngebot[l] : '✉️ E-Mail'}</a>
  <a class="wa" href="${esc(waHref)}" target="_blank" rel="noopener">💬 WhatsApp</a>
</div>

<footer class="footer">
  <div class="footer-container">
    <div class="footer-section">
      <a href="/Unterseiten/Impressum.html">${FUSS.impressum[l]}</a>
    </div>
    <div class="footer-section">
      <h3>${FUSS.kontakt[l]}</h3>
      <p><a href="mailto:studies.kontakt@gmail.com">studies.kontakt@gmail.com</a></p>
      <p><a href="https://wa.me/491782550568" target="_blank" rel="noopener">💬 WhatsApp: +49 178 2550 568</a></p>
    </div>
    <div class="footer-section footer-regionen">
      <a href="${link(NACH_ID.lux.datei[l])}">${NACH_ID.lux.linkText[l]}</a>
      <a href="${link(NACH_ID.entr.datei[l])}">${NACH_ID.entr.linkText[l]}</a>
      <a href="${link(NACH_ID.senior.datei[l])}">${NACH_ID.senior.linkText[l]}</a>
      <a href="/Unterseiten/Datenschutz.html">${FUSS.datenschutz[l]}</a>
    </div>
  </div>
</footer>

<script>
  document.getElementById('menuButton').addEventListener('click', () => {
    document.getElementById('navLinks').classList.toggle('active');
    document.getElementById('menuButton').classList.toggle('open');
  });
</script>
<script src="/sprache.js?v=20261209b"></script>
</body>
</html>
`;
}

// ---------------------------------------------------------------------------
function sitemap() {
  const z = ['<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">'];
  for (const s of SEITEN) for (const l of SPRACHEN) {
    z.push('  <url>');
    z.push(`    <loc>${adresse(s.datei[l])}</loc>`);
    for (const a of SPRACHEN) z.push(`    <xhtml:link rel="alternate" hreflang="${a}" href="${adresse(s.datei[a])}"/>`);
    z.push(`    <xhtml:link rel="alternate" hreflang="x-default" href="${adresse(s.datei.de)}"/>`);
    z.push(`    <lastmod>${HEUTE}</lastmod>`);
    z.push(`    <priority>${l === 'de' ? s.prio : (Math.max(0.5, +s.prio - 0.1)).toFixed(1)}</priority>`);
    z.push('  </url>');
  }
  for (const [p, prio] of [['Unterseiten/Impressum.html', '0.3'], ['Unterseiten/Datenschutz.html', '0.3']]) {
    z.push(`  <url>\n    <loc>${adresse(p)}</loc>\n    <lastmod>${HEUTE}</lastmod>\n    <priority>${prio}</priority>\n  </url>`);
  }
  z.push('</urlset>', '');
  return z.join('\n');
}

const SPRACHE_VERSION = 'v=20261209a';

async function main() {
  const schreiben = (datei, inhalt) => {
    const ziel = path.join(ROOT, datei);
    fs.mkdirSync(path.dirname(ziel), { recursive: true });
    fs.writeFileSync(ziel, inhalt);
    console.log('✓', datei);
  };
  // 1) Deutsche Vorlagen: SEO-Block + neue sprache.js-Version
  for (const s of SEITEN.filter(s => !s.region)) {
    const f = path.join(ROOT, s.datei.de);
    let html = fs.readFileSync(f, 'utf8');
    const crlf = html.includes('\r\n');
    html = html.replace(/\r\n/g, '\n');
    html = seoEinsetzen(html, seoBlock(s, 'de'));
    html = html.replace(/sprache\.js\?v=[\w]+/g, 'sprache.js?' + SPRACHE_VERSION);
    schreiben(s.datei.de, crlf ? html.replace(/\n/g, '\r\n') : html);
  }
  // 2) Französisch / Englisch
  const spracheJs = fs.readFileSync(path.join(ROOT, 'sprache.js'), 'utf8');
  const browser = await chromium.launch();
  const fehlend = new Set();
  for (const s of SEITEN.filter(s => !s.region)) {
    for (const l of ['fr', 'en']) {
      const r = await uebersetzen(browser, s, l, spracheJs);
      r.fehlend.forEach(t => fehlend.add(`[${s.id}] ${t}`));
      schreiben(s.datei[l], r.html);
    }
  }
  await browser.close();
  // 3) Regionen-Seiten
  for (const s of SEITEN.filter(s => s.region)) for (const l of SPRACHEN) schreiben(s.datei[l], regionSeite(s, l));
  // 4) Sitemap
  schreiben('sitemap.xml', sitemap());
  if (fehlend.size) {
    console.log('\n⚠ Nicht übersetzte Texte (in sprache.js ergänzen):');
    for (const t of fehlend) console.log('  ', t);
  }
}

main().catch(e => { console.error(e); process.exit(1); });
