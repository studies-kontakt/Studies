#!/usr/bin/env python3
"""Erzeugt Google-Seiten (eigener Titel, Beschreibung, Sprache) aus index.html.

Nach jedem neuen Replit-Export erneut ausfuehren:  python3 werkzeuge/seo-seiten.py
(Die Kopien verweisen auf dieselben /assets/index-*.js Dateien wie index.html.)

Art der Seiten:
  "route"   – echte Seite der App (z. B. /rechner/umzug). Nur Kopf wird angepasst.
  "landing" – Seite nur fuer Google (nicht im Menue). Besucher sehen die Startseite
              in der passenden Sprache und koennen dort die Sprache wechseln.
"""
import json, re, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
BASE = "https://studies-service.de"
MARK_START, MARK_END = "<!-- seo:start -->", "<!-- seo:end -->"

FIRMA = {
    "@context": "https://schema.org",
    "@type": "MovingCompany",
    "@id": BASE + "/#firma",
    "name": "Studies",
    "url": BASE + "/",
    "logo": BASE + "/Img/Logo.png",
    "image": [BASE + "/Img/fotos/transporter-teppich.webp", BASE + "/Img/fotos/ladung-lkw.webp",
              BASE + "/Img/fotos/gewerbeumzug.webp"],
    "telephone": "+491782550568",
    "email": "studies.kontakt@gmail.com",
    "address": {"@type": "PostalAddress", "streetAddress": "Herzogenbuschersstraße 1 d",
                "addressLocality": "Trier", "postalCode": "54292",
                "addressRegion": "Rheinland-Pfalz", "addressCountry": "DE"},
    "areaServed": [{"@type": "City", "name": "Trier"}, {"@type": "State", "name": "Rheinland-Pfalz"},
                   {"@type": "Country", "name": "Luxemburg"},
                   {"@type": "AdministrativeArea", "name": "Europäische Union"}],
    "contactPoint": {"@type": "ContactPoint", "contactType": "customer service",
                     "telephone": "+491782550568", "url": "https://wa.me/491782550568"},
    "priceRange": "€€",
    "sameAs": ["https://www.google.com/maps?cid=10020825899995727038"],
}

SPRACHEN = {"de": "/", "fr": "/fr/", "en": "/en/"}

# (Datei, URL, Art, Sprache, Titel, Beschreibung)
SEITEN = [
    ("index.html", "/", "start", "de",
     "Umzugsunternehmen Trier & Luxemburg – Preis online | Studies",
     "Umzugsfirma aus Trier: Umzüge, Entrümpelung, Möbelmontage und Transporte in Trier, Rheinland-Pfalz und Luxemburg. Umzugskosten sofort online berechnen – faire Preise."),
    ("rechner/umzug.html", "/rechner/umzug", "route", "de",
     "Umzug Trier – Umzugskosten sofort online berechnen | Studies",
     "Umzugsunternehmen in Trier: Umzugshelfer, Transporter und Möbel Ab- und Aufbau. Adressen eingeben und Umzugskosten sofort online berechnen – privat, Gewerbe & Praxis."),
    ("rechner/transport.html", "/rechner/transport", "route", "de",
     "Transportunternehmen Trier – Transporter mit Fahrer | Studies",
     "Transportservice mit Transporter bis 3,5 t und Fahrer – auch für einzelne Möbelstücke. Trier, Rheinland-Pfalz, Luxemburg und EU-weit. Preis online berechnen."),
    ("rechner/moebel.html", "/rechner/moebel", "route", "de",
     "Möbelmontage Trier & Luxemburg – Ab- und Aufbau | Studies",
     "Möbel Ab- und Aufbau in Trier und Luxemburg: Schränke, Betten, Küchenmöbel. Werkzeug inklusive – Preis sofort online berechnen."),
    ("ueber-uns.html", "/ueber-uns", "route", "de",
     "Über Studies – Umzüge & Transporte aus Trier",
     "Studies: Umzüge, Möbelmontage, Transporte und Entrümpelung von Trier aus – in Rheinland-Pfalz, Luxemburg und EU-weit. Ein persönlicher Ansprechpartner für Ihre Anfrage."),
    ("fr/index.html", "/fr/", "landing", "fr",
     "Déménageur Luxembourg & Trèves – débarras, transport | Studies",
     "Déménageur pour le Luxembourg et la Grande Région : déménagement, petit déménagement, débarras, montage de meubles et transport. Prix en ligne immédiat ou devis sur WhatsApp."),
    ("en/index.html", "/en/", "landing", "en",
     "Removal Company Luxembourg & Trier – House Clearance | Studies",
     "Moving company based in Trier: removals, house clearance, furniture assembly and van transport in Luxembourg, Trier and across the EU. Get your price online."),
    ("umzug-luxemburg.html", "/umzug-luxemburg", "landing", "de",
     "Umzugsfirma Luxemburg – Umzug in & nach Luxemburg | Studies",
     "Umzugsunternehmen für Luxemburg – Umzug in oder nach Luxemburg: Privat- und Gewerbeumzüge mit Möbel Ab- und Aufbau, von Trier aus. Preis sofort online berechnen oder per WhatsApp anfragen."),
    ("entruempelung-trier.html", "/entruempelung-trier", "landing", "de",
     "Entrümpelung Trier & Luxemburg – Haushaltsauflösung | Studies",
     "Entrümpelung, Wohnungsauflösung, Haushaltsauflösung und Sperrmüll in Trier, Rheinland-Pfalz und Luxemburg: Ausräumen, Abtransport und fachgerechte Entsorgung. Jetzt per WhatsApp anfragen."),
    ("fr/demenagement-luxembourg.html", "/fr/demenagement-luxembourg", "landing", "fr",
     "Déménageur Luxembourg – déménagement au & vers le Luxembourg | Studies",
     "Déménageur au Luxembourg : déménagement au Luxembourg ou vers le Luxembourg, petit déménagement, bureaux – particuliers et entreprises, démontage et montage des meubles. Prix en ligne immédiat ou demande sur WhatsApp."),
    ("fr/debarras-luxembourg-treves.html", "/fr/debarras-luxembourg-treves", "landing", "fr",
     "Débarras & vide maison Luxembourg – Trèves | Studies",
     "Débarras de maison, vide maison, désencombrement de cave et grenier au Luxembourg et à Trèves : nous vidons, évacuons et éliminons dans les règles. Demandez votre prix sur WhatsApp."),
    ("en/removals-luxembourg.html", "/en/removals-luxembourg", "landing", "en",
     "Removal Company Luxembourg – Moving in & to Luxembourg | Studies",
     "Removal company for Luxembourg – man with a van, moving within or to Luxembourg: home and office removals with furniture assembly, based near Trier. Get your price online or ask on WhatsApp."),
    ("en/house-clearance-trier-luxembourg.html", "/en/house-clearance-trier-luxembourg", "landing", "en",
     "House Clearance & Junk Removal Luxembourg – Trier | Studies",
     "House and flat clearance in Trier, Rhineland-Palatinate and Luxembourg: clearing, removal and proper disposal. Ask for your price on WhatsApp."),
]


def esc(s):
    return s.replace("&", "&amp;").replace('"', "&quot;").replace("<", "&lt;")


def kopf(url, art, lang, titel, text):
    z = [MARK_START,
         f"<title>{esc(titel)}</title>",
         f'<meta name="description" content="{esc(text)}" />',
         f'<meta property="og:title" content="{esc(titel)}" />',
         f'<meta property="og:description" content="{esc(text)}" />',
         f'<meta property="og:url" content="{BASE}{url}" />',
         f'<meta name="twitter:title" content="{esc(titel)}" />',
         f'<meta name="twitter:description" content="{esc(text)}" />']
    if art != "start":  # index.html wird fuer alle App-Seiten ausgeliefert -> dort kein canonical
        z.append(f'<link rel="canonical" href="{BASE}{url}" />')
    if art in ("start", "landing") and url in SPRACHEN.values():
        for l, u in SPRACHEN.items():
            z.append(f'<link rel="alternate" hreflang="{l}" href="{BASE}{u}" />')
        z.append(f'<link rel="alternate" hreflang="x-default" href="{BASE}/" />')
    firma = dict(FIRMA, description=text)
    z.append('<script type="application/ld+json">' + json.dumps(firma, ensure_ascii=False) + "</script>")
    if art == "landing":
        # Sprache vorwaehlen und Besucher auf der Startseite zeigen (vor dem Laden der App)
        z.append("<script>try{localStorage.setItem('studies-language','%s')}catch(e){}"
                 "history.replaceState(null,'','/'+location.hash)</script>" % lang)
    z.append(MARK_END)
    return "\n    ".join(z)


def main():
    vorlage = (ROOT / "index.html").read_text(encoding="utf-8")
    # alten generierten Block bzw. Original-Kopfzeilen entfernen
    vorlage = re.sub(re.escape(MARK_START) + r".*?" + re.escape(MARK_END) + r"\n?\s*", "", vorlage, flags=re.S)
    for muster in [r'<title>.*?</title>', r'<meta name="description"[^>]*>', r'<meta property="og:(title|description|url)"[^>]*>',
                   r'<meta name="twitter:(title|description)"[^>]*>', r'<link rel="(canonical|alternate)"[^>]*>']:
        vorlage = re.sub(r"\n\s*" + muster, "", vorlage)
    assert "/assets/index-" in vorlage
    for datei, url, art, lang, titel, text in SEITEN:
        html = vorlage.replace('<html lang="de">', f'<html lang="{lang}">')
        html = html.replace("<meta charset=\"UTF-8\" />", "<meta charset=\"UTF-8\" />\n    " + kopf(url, art, lang, titel, text), 1)
        ziel = ROOT / datei
        ziel.parent.mkdir(parents=True, exist_ok=True)
        ziel.write_text(html, encoding="utf-8")
        print("geschrieben:", datei)


if __name__ == "__main__":
    main()
