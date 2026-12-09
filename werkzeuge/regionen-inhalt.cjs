// Texte der Regionen-Seiten in Deutsch, Französisch und Englisch.
// Nach einer Änderung: node werkzeuge/seiten-bauen.cjs
'use strict';

const WA = 'https://wa.me/491782550568';
const wa = text => WA + '?text=' + encodeURIComponent(text);

module.exports = {
  lux: {
    bild: '/Img/fotos/transporter-teppich.webp',
    bildAlt: { de: 'Studies Transporter für Umzüge in und nach Luxemburg', fr: 'Camionnette Studies pour les déménagements au Luxembourg et vers le Luxembourg', en: 'Studies van for removals in and to Luxembourg' },
    badge: { de: '📍 Trier ⇄ Luxemburg', fr: '📍 Trèves ⇄ Luxembourg', en: '📍 Trier ⇄ Luxembourg' },
    h1: {
      de: 'Umzug <span>in &amp; nach Luxemburg</span>',
      fr: 'Déménagement <span>au &amp; vers le Luxembourg</span>',
      en: 'Removals <span>in &amp; to Luxembourg</span>',
    },
    lead: {
      de: 'Ihre Umzugsfirma für Luxemburg – auch für Grenzgänger. Ob innerhalb Luxemburgs, nach Luxemburg oder aus Luxemburg nach Deutschland: Studies übernimmt Ihren kompletten Umzug – für Privat- und Gewerbekunden. Preis sofort online berechnen.',
      fr: 'Votre déménageur pour le Luxembourg – idéal aussi pour les frontaliers. À l’intérieur du Luxembourg, vers le Luxembourg ou du Luxembourg vers l’Allemagne : Studies prend en charge votre déménagement complet – pour particuliers et entreprises. Calculez votre prix en ligne immédiatement.',
      en: 'Your removal company for Luxembourg – also for cross-border commuters. Moving within Luxembourg, to Luxembourg or from Luxembourg to Germany: Studies handles your complete move – for private and business customers. Calculate your price online instantly.',
    },
    knopf1: { ziel: 'umzug', text: { de: 'Jetzt Preis berechnen', fr: 'Calculer mon prix', en: 'Calculate my price' } },
    knopf2: { href: { de: wa('Hallo, ich plane einen Umzug in/nach Luxemburg.'), fr: wa('Bonjour, je prévois un déménagement au Luxembourg.'), en: wa('Hello, I am planning a move in/to Luxembourg.') }, text: { de: '💬 WhatsApp', fr: '💬 WhatsApp', en: '💬 WhatsApp' } },
    text: {
      titel: { de: 'Ihr Umzug in und nach Luxemburg', fr: 'Votre déménagement au Luxembourg et vers le Luxembourg', en: 'Your move in and to Luxembourg' },
      absaetze: {
        de: [
          'Trier liegt direkt an der Grenze – deshalb gehören Umzüge in und nach Luxemburg für uns zum Alltag. Wir kennen die Strecken über Wasserbillig, Grevenmacher und Remich genauso wie die Straßen in Luxemburg-Stadt.',
          'Sie bekommen alles aus einer Hand: Möbel Ab- und Aufbau, Verladen mit Ladungssicherung, Transport im eigenen Transporter bis 3,5 t und auf Wunsch die Entsorgung von Dingen, die nicht mehr mitsollen.',
        ],
        fr: [
          'Trèves se trouve juste à la frontière – les déménagements au Luxembourg et vers le Luxembourg font donc partie de notre quotidien. Nous connaissons les trajets par Wasserbillig, Grevenmacher et Remich aussi bien que les rues de Luxembourg-Ville.',
          'Tout est pris en charge par un seul interlocuteur : démontage et remontage des meubles, chargement avec arrimage, transport dans notre propre utilitaire jusqu’à 3,5 t et, si vous le souhaitez, l’évacuation de ce qui ne doit pas déménager.',
        ],
        en: [
          'Trier sits right on the border – so moves in and to Luxembourg are part of our everyday work. We know the routes via Wasserbillig, Grevenmacher and Remich just as well as the streets of Luxembourg City.',
          'You get everything from one provider: furniture disassembly and reassembly, loading with proper load securing, transport in our own van up to 3.5 t and, if you like, disposal of anything you don’t want to take with you.',
        ],
      },
    },
    karten: {
      titel: { de: 'Das übernehmen wir für Sie', fr: 'Ce que nous faisons pour vous', en: 'What we do for you' },
      liste: [
        { icon: '🏠', t: { de: 'Privatumzug', fr: 'Déménagement privé', en: 'Home removals' }, p: { de: 'Wohnung oder Haus – vom ersten Karton bis zur letzten Fahrt.', fr: 'Appartement ou maison – du premier carton au dernier trajet.', en: 'Flat or house – from the first box to the last trip.' } },
        { icon: '🏢', t: { de: 'Gewerbeumzug', fr: 'Déménagement d’entreprise', en: 'Office & business moves' }, p: { de: 'Büro, Praxis oder Laden – Geräte und Möbel sicher verladen.', fr: 'Bureau, cabinet ou commerce – équipements et meubles chargés en toute sécurité.', en: 'Office, practice or shop – equipment and furniture safely loaded.' } },
        { icon: '🔧', t: { de: 'Möbel Ab- & Aufbau', fr: 'Démontage & montage de meubles', en: 'Furniture disassembly & assembly' }, p: { de: 'Wir bauen Schränke, Betten und Küchenmöbel ab und wieder auf – das Werkzeug haben wir dabei.', fr: 'Nous démontons et remontons armoires, lits et meubles de cuisine – avec nos propres outils.', en: 'We take apart and reassemble wardrobes, beds and kitchen units – using our own tools.' } },
        { icon: '🚚', t: { de: 'Kleinumzüge & Transporte', fr: 'Petits déménagements & transports', en: 'Small moves & man with a van' }, p: { de: 'Auch einzelne Möbelstücke oder Geräte – mit Transporter und Fahrer.', fr: 'Même un seul meuble ou appareil – avec camionnette et chauffeur.', en: 'Even a single piece of furniture or appliance – van with driver.' } },
      ],
    },
    orte: {
      titel: { de: 'Unser Einsatzgebiet', fr: 'Notre zone d’intervention', en: 'Where we work' },
      unter: { de: 'Ganz Luxemburg, Trier und Umgebung sowie ganz Rheinland-Pfalz – auf Wunsch auch EU-weit.', fr: 'Tout le Luxembourg, Trèves et ses environs ainsi que toute la Rhénanie-Palatinat – et sur demande dans toute l’UE.', en: 'All of Luxembourg, Trier and the surrounding area and all of Rhineland-Palatinate – EU-wide on request.' },
      liste: {
        de: ['Ganz Luxemburg', 'Trier & Umgebung', 'Rheinland-Pfalz', 'EU-weit'],
        fr: ['Tout le Luxembourg', 'Trèves & environs', 'Rhénanie-Palatinat', 'Toute l’UE'],
        en: ['All of Luxembourg', 'Trier & surrounding area', 'Rhineland-Palatinate', 'EU-wide'],
      },
    },
    schritte: {
      titel: { de: 'So einfach geht’s', fr: 'Comment ça marche', en: 'How it works' },
      liste: [
        { t: { de: 'Preis online berechnen', fr: 'Calculez votre prix en ligne', en: 'Calculate your price online' }, p: { de: 'Adressen und Wohnungsgröße eingeben – der Rechner zeigt sofort Ihren Preis.', fr: 'Saisissez les adresses et la surface – le calculateur affiche votre prix immédiatement.', en: 'Enter the addresses and flat size – the calculator shows your price instantly.' } },
        { t: { de: 'Anfrage senden', fr: 'Envoyez votre demande', en: 'Send your request' }, p: { de: 'Wir prüfen alle Angaben und melden uns zeitnah mit der Auftragsbestätigung.', fr: 'Nous vérifions toutes les informations et revenons vers vous rapidement avec la confirmation.', en: 'We check all details and get back to you quickly with the confirmation.' } },
        { t: { de: 'Wir packen an', fr: 'On s’occupe de tout', en: 'We get it done' }, p: { de: 'Pünktlich am vereinbarten Termin – Sie lehnen sich zurück.', fr: 'Ponctuels au rendez-vous convenu – vous n’avez plus qu’à vous détendre.', en: 'On time on the agreed day – you can sit back and relax.' } },
      ],
    },
    faq: {
      titel: { de: 'Häufige Fragen zum Umzug in & nach Luxemburg', fr: 'Questions fréquentes sur le déménagement au Luxembourg', en: 'FAQ: moving in & to Luxembourg' },
      liste: [
        { f: { de: 'Macht ihr Umzüge innerhalb Luxemburgs und nach Luxemburg?', fr: 'Faites-vous des déménagements au Luxembourg et vers le Luxembourg ?', en: 'Do you do moves within Luxembourg and to Luxembourg?' },
          a: { de: 'Ja. Wir machen Umzüge innerhalb Luxemburgs, von Trier und ganz Rheinland-Pfalz nach Luxemburg und von Luxemburg nach Deutschland – auf Wunsch auch EU-weit.', fr: 'Oui. Nous déménageons de Trèves et de toute la Rhénanie-Palatinat vers le Luxembourg, du Luxembourg vers l’Allemagne et à l’intérieur du Luxembourg – et sur demande dans toute l’UE.', en: 'Yes. We move people from Trier and all of Rhineland-Palatinate to Luxembourg, from Luxembourg to Germany and within Luxembourg – and EU-wide on request.' } },
        { f: { de: 'Was kostet ein Umzug nach Luxemburg?', fr: 'Combien coûte un déménagement au Luxembourg ?', en: 'How much does a move to Luxembourg cost?' },
          a: { de: 'Die Umzugskosten hängen von der Wohnungsgröße, der Strecke, den Etagen und dem Möbelaufbau ab. Mit unserem Online-Rechner sehen Sie Ihren Preis sofort – ohne Wartezeit auf ein Angebot.', fr: 'Le prix d’un déménagement dépend de la surface, de la distance, des étages et du montage des meubles. Notre calculateur en ligne vous donne votre prix immédiatement – sans attendre de devis.', en: 'The cost depends on the size of your home, the distance, the floors and furniture assembly. Our online calculator shows your price instantly – no waiting for a quote.' } },
        { f: { de: 'Wie bekomme ich einen Preis?', fr: 'Comment obtenir un prix ?', en: 'How do I get a price?' },
          a: { de: 'Mit unserem Online-Rechner sehen Sie Ihren Preis sofort. Danach senden Sie die Anfrage ab, wir prüfen alles und melden uns mit der Auftragsbestätigung. Fragen beantworten wir gern per WhatsApp.', fr: 'Notre calculateur en ligne affiche votre prix immédiatement. Ensuite, vous envoyez la demande, nous vérifions tout et revenons vers vous avec la confirmation. Pour toute question, écrivez-nous sur WhatsApp.', en: 'Our online calculator shows your price instantly. Then you send the request, we check everything and get back to you with the confirmation. Questions? Message us on WhatsApp.' } },
        { f: { de: 'Baut ihr Möbel auch ab und wieder auf?', fr: 'Démontez-vous et remontez-vous aussi les meubles ?', en: 'Do you take furniture apart and reassemble it?' },
          a: { de: 'Ja. Schränke, Betten, Regale und Küchenmöbel bauen wir ab und am neuen Ort wieder auf – das Werkzeug haben wir dabei.', fr: 'Oui. Armoires, lits, étagères et meubles de cuisine : nous les démontons et les remontons dans votre nouveau logement. Nous apportons les outils.', en: 'Yes. Wardrobes, beds, shelves and kitchen units are taken apart and reassembled at your new home. We bring the tools.' } },
      ],
    },
    cta: {
      titel: { de: 'Umzug in oder nach Luxemburg geplant?', fr: 'Un déménagement au Luxembourg en vue ?', en: 'Planning a move in or to Luxembourg?' },
      text: { de: 'Berechnen Sie Ihren Preis online oder schreiben Sie uns auf WhatsApp.', fr: 'Calculez votre prix en ligne ou écrivez-nous sur WhatsApp.', en: 'Calculate your price online or message us on WhatsApp.' },
    },
    links: ['entr', 'umzug', 'start'],
  },

  entr: {
    bild: '/Img/entruempelung.svg',
    bildAlt: { de: 'Illustration: Entrümpelung – Möbel und Kartons kommen in den Container', fr: 'Illustration : débarras – meubles et cartons dans la benne', en: 'Illustration: house clearance – furniture and boxes going into a skip' },
    badge: { de: '♻️ Trier · Luxemburg · Rheinland-Pfalz', fr: '♻️ Trèves · Luxembourg · Rhénanie-Palatinat', en: '♻️ Trier · Luxembourg · Rhineland-Palatinate' },
    h1: {
      de: '<span>Entrümpelung</span> in Trier &amp; Luxemburg',
      fr: '<span>Débarras</span> au Luxembourg &amp; à Trèves',
      en: '<span>House clearance</span> in Trier &amp; Luxembourg',
    },
    lead: {
      de: 'Wohnungsauflösung, Haushaltsauflösung, Keller, Dachboden oder Garage: Wir räumen aus, transportieren ab und entsorgen fachgerecht – für Privat- und Gewerbekunden.',
      fr: 'Vide-maison, vidage d’appartement, cave, grenier ou garage : nous vidons, évacuons et éliminons dans les règles – pour particuliers et entreprises.',
      en: 'Flat and house clearances, cellars, attics or garages: we clear it out, haul it away and dispose of it properly – for private and business customers.',
    },
    knopf1: { href: { de: wa('Hallo, ich interessiere mich für eine Entrümpelung.'), fr: wa('Bonjour, je suis intéressé(e) par un débarras.'), en: wa('Hello, I am interested in a house clearance.') }, text: { de: '💬 Per WhatsApp anfragen', fr: '💬 Demander sur WhatsApp', en: '💬 Ask on WhatsApp' }, gruen: true },
    knopf2: { href: { de: 'mailto:studies.kontakt@gmail.com', fr: 'mailto:studies.kontakt@gmail.com', en: 'mailto:studies.kontakt@gmail.com' }, text: { de: '✉️ E-Mail', fr: '✉️ E-mail', en: '✉️ E-mail' } },
    text: {
      titel: { de: 'Entrümpeln ohne Stress', fr: 'Un débarras sans stress', en: 'Clearance without the stress' },
      absaetze: {
        de: [
          'Ob nach einem Umzug, bei einer Haushaltsauflösung oder einfach, weil Keller und Dachboden voll sind: Wir übernehmen das Ausräumen, das Tragen und den Abtransport.',
          'Den Preis nennen wir Ihnen nach Ihrer Anfrage – je nach Menge und Auftrag. Am schnellsten geht es, wenn Sie uns ein paar Fotos per WhatsApp schicken.',
        ],
        fr: [
          'Après un déménagement, lors d’une succession ou simplement parce que la cave et le grenier sont pleins : nous nous chargeons de vider, de porter et d’évacuer.',
          'Nous vous indiquons le prix après votre demande – selon la quantité et le travail. Le plus rapide : envoyez-nous quelques photos sur WhatsApp.',
        ],
        en: [
          'After a move, when clearing a late relative’s home or simply because the cellar and attic are full: we take care of clearing, carrying and hauling away.',
          'We give you the price after your request – depending on the amount and the job. The quickest way: send us a few photos on WhatsApp.',
        ],
      },
    },
    karten: {
      titel: { de: 'Was wir räumen', fr: 'Ce que nous débarrassons', en: 'What we clear' },
      liste: [
        { icon: '🏠', t: { de: 'Wohnung & Haus', fr: 'Appartement & maison', en: 'Flats & houses' }, p: { de: 'Wohnungsauflösung und Haushaltsauflösung – komplett oder teilweise.', fr: 'Vide-maison et vidage d’appartement – complet ou partiel.', en: 'Complete or partial flat and house clearances.' } },
        { icon: '📦', t: { de: 'Keller, Dachboden & Garage', fr: 'Cave, grenier & garage', en: 'Cellars, attics & garages' }, p: { de: 'Wir tragen alles raus – auch aus engen Treppenhäusern.', fr: 'Nous sortons tout – même par des escaliers étroits.', en: 'We carry everything out – even down narrow stairs.' } },
        { icon: '🏢', t: { de: 'Büro & Gewerbe', fr: 'Bureaux & locaux commerciaux', en: 'Offices & business premises' }, p: { de: 'Alte Büromöbel, Regale und Geräte zuverlässig abtransportiert.', fr: 'Anciens meubles de bureau, étagères et appareils évacués.', en: 'Old office furniture, shelving and equipment removed.' } },
        { icon: '🛋️', t: { de: 'Sperrmüll & alte Möbel', fr: 'Encombrants & vieux meubles', en: 'Bulky waste & old furniture' }, p: { de: 'Einzelne Möbelstücke oder ganze Ladungen – fachgerecht entsorgt.', fr: 'Un seul meuble ou un chargement complet – éliminé dans les règles.', en: 'Single items or whole loads – disposed of properly.' } },
      ],
    },
    orte: {
      titel: { de: 'Unser Einsatzgebiet', fr: 'Notre zone d’intervention', en: 'Where we work' },
      unter: { de: 'Ganz Luxemburg, Trier und Umgebung sowie ganz Rheinland-Pfalz – auf Wunsch auch EU-weit.', fr: 'Tout le Luxembourg, Trèves et ses environs ainsi que toute la Rhénanie-Palatinat – et sur demande dans toute l’UE.', en: 'All of Luxembourg, Trier and the surrounding area and all of Rhineland-Palatinate – EU-wide on request.' },
      liste: {
        de: ['Ganz Luxemburg', 'Trier & Umgebung', 'Rheinland-Pfalz', 'EU-weit'],
        fr: ['Tout le Luxembourg', 'Trèves & environs', 'Rhénanie-Palatinat', 'Toute l’UE'],
        en: ['All of Luxembourg', 'Trier & surrounding area', 'Rhineland-Palatinate', 'EU-wide'],
      },
    },
    schritte: {
      titel: { de: 'So läuft’s ab', fr: 'Comment ça se passe', en: 'How it works' },
      liste: [
        { t: { de: 'Fotos schicken', fr: 'Envoyez des photos', en: 'Send photos' }, p: { de: 'Schicken Sie uns per WhatsApp ein paar Fotos und den Ort.', fr: 'Envoyez-nous quelques photos et l’adresse sur WhatsApp.', en: 'Send us a few photos and the location on WhatsApp.' } },
        { t: { de: 'Preis erhalten', fr: 'Recevez le prix', en: 'Get your price' }, p: { de: 'Wir nennen Ihnen den Preis – je nach Menge und Auftrag.', fr: 'Nous vous indiquons le prix – selon la quantité et le travail.', en: 'We tell you the price – depending on the amount and the job.' } },
        { t: { de: 'Wir räumen aus', fr: 'Nous vidons', en: 'We clear it' }, p: { de: 'Am vereinbarten Termin räumen wir aus und entsorgen fachgerecht.', fr: 'Au rendez-vous convenu, nous vidons et éliminons dans les règles.', en: 'On the agreed day we clear everything and dispose of it properly.' } },
      ],
    },
    faq: {
      titel: { de: 'Häufige Fragen zur Entrümpelung', fr: 'Questions fréquentes sur le débarras', en: 'House clearance FAQ' },
      liste: [
        { f: { de: 'Was kostet eine Entrümpelung?', fr: 'Combien coûte un débarras ?', en: 'How much does a house clearance cost?' },
          a: { de: 'Das hängt von der Menge, dem Zugang (Etage, Aufzug) und der Art der Gegenstände ab. Schicken Sie uns Fotos per WhatsApp – dann nennen wir Ihnen den Preis.', fr: 'Cela dépend de la quantité, de l’accès (étage, ascenseur) et du type d’objets. Envoyez-nous des photos sur WhatsApp et nous vous indiquons le prix.', en: 'It depends on the amount, access (floor, lift) and the type of items. Send us photos on WhatsApp and we will give you the price.' } },
        { f: { de: 'Entrümpelt ihr auch in Luxemburg?', fr: 'Faites-vous aussi des débarras au Luxembourg ?', en: 'Do you also do clearances in Luxembourg?' },
          a: { de: 'Ja. Von Trier aus sind wir in ganz Luxemburg und ganz Rheinland-Pfalz im Einsatz.', fr: 'Oui. Depuis Trèves, nous intervenons dans tout le Luxembourg et toute la Rhénanie-Palatinat.', en: 'Yes. From Trier we work throughout Luxembourg and Rhineland-Palatinate.' } },
        { f: { de: 'Kann ich Entrümpelung und Umzug kombinieren?', fr: 'Puis-je combiner débarras et déménagement ?', en: 'Can I combine a clearance with a move?' },
          a: { de: 'Ja. Was mit umzieht, bringen wir an den neuen Ort – den Rest räumen wir aus und entsorgen ihn.', fr: 'Oui. Ce qui déménage, nous l’emmenons dans votre nouveau logement – le reste, nous le débarrassons et l’éliminons.', en: 'Yes. What’s moving goes to your new home – the rest we clear out and dispose of.' } },
      ],
    },
    cta: {
      titel: { de: 'Jetzt Entrümpelung anfragen', fr: 'Demandez votre débarras', en: 'Ask for a clearance now' },
      text: { de: 'Fotos per WhatsApp schicken – wir melden uns schnell mit dem Preis.', fr: 'Envoyez des photos sur WhatsApp – nous revenons vite vers vous avec le prix.', en: 'Send photos on WhatsApp – we’ll get back to you quickly with the price.' },
    },
    links: ['lux', 'umzug', 'start'],
  },
  senior: {
    bild: '/Img/seniorenumzug.svg',
    bildAlt: { de: 'Illustration: Seniorenumzug – Sessel, Lampe und Kartons im neuen Zuhause', fr: 'Illustration : déménagement senior – fauteuil, lampe et cartons dans le nouveau logement', en: 'Illustration: senior move – armchair, lamp and boxes in the new home' },
    badge: { de: '🤝 Trier · Luxemburg · Rheinland-Pfalz', fr: '🤝 Trèves · Luxembourg · Rhénanie-Palatinat', en: '🤝 Trier · Luxembourg · Rhineland-Palatinate' },
    h1: {
      de: '<span>Seniorenumzug</span> in Trier &amp; Luxemburg',
      fr: '<span>Déménagement senior</span> au Luxembourg &amp; à Trèves',
      en: '<span>Senior moving</span> in Trier &amp; Luxembourg',
    },
    lead: {
      de: 'Umzug ins betreute Wohnen, ins Pflegeheim oder in eine kleinere Wohnung: Wir übernehmen alles mit Ruhe und Geduld – vom Möbelabbau bis zur Entrümpelung der alten Wohnung. Preis sofort online berechnen.',
      fr: 'Déménagement en résidence seniors, en maison de retraite ou dans un logement plus petit : nous nous occupons de tout, avec calme et patience – du démontage des meubles au débarras de l’ancien logement. Calculez votre prix en ligne.',
      en: 'Moving into assisted living, a care home or a smaller flat: we take care of everything calmly and patiently – from taking furniture apart to clearing the old home. Calculate your price online instantly.',
    },
    knopf1: { ziel: 'umzug', text: { de: 'Jetzt Preis berechnen', fr: 'Calculer mon prix', en: 'Calculate my price' } },
    knopf2: { href: { de: wa('Hallo, ich plane einen Seniorenumzug.'), fr: wa('Bonjour, je prévois un déménagement senior.'), en: wa('Hello, I am planning a senior move.') }, text: { de: '💬 WhatsApp', fr: '💬 WhatsApp', en: '💬 WhatsApp' } },
    text: {
      titel: { de: 'Ein Umzug, der Rücksicht nimmt', fr: 'Un déménagement qui prend son temps', en: 'A move that takes its time' },
      absaetze: {
        de: [
          'Ein Umzug im Alter ist oft mehr als ein Ortswechsel. Viele Möbel und Erinnerungen haben in der neuen, meist kleineren Wohnung keinen Platz. Wir besprechen vorher in Ruhe, was mitkommt – und kümmern uns um den Rest.',
          'Kinder und Angehörige, die nicht vor Ort sein können, koordinieren alles bequem per WhatsApp. Auf Wunsch räumen wir die alte Wohnung danach komplett leer, damit sie besenrein übergeben werden kann.',
        ],
        fr: [
          'Déménager à un âge avancé, c’est souvent plus qu’un changement d’adresse. Beaucoup de meubles et de souvenirs ne trouvent pas leur place dans le nouveau logement, souvent plus petit. Nous définissons ensemble, tranquillement, ce qui déménage – et nous nous occupons du reste.',
          'Les enfants et proches qui ne peuvent pas être sur place coordonnent tout facilement via WhatsApp. Si vous le souhaitez, nous vidons ensuite entièrement l’ancien logement pour qu’il puisse être rendu propre.',
        ],
        en: [
          'Moving later in life is often more than a change of address. Many pieces of furniture and keepsakes won’t fit into the new, usually smaller home. We calmly agree beforehand what comes along – and take care of the rest.',
          'Children and relatives who can’t be there in person can coordinate everything easily via WhatsApp. If you like, we clear the old home completely afterwards so it can be handed back broom-clean.',
        ],
      },
    },
    karten: {
      titel: { de: 'Das übernehmen wir für Sie', fr: 'Ce que nous faisons pour vous', en: 'What we do for you' },
      liste: [
        { icon: '🏡', t: { de: 'Betreutes Wohnen & Pflegeheim', fr: 'Résidence seniors & maison de retraite', en: 'Assisted living & care homes' }, p: { de: 'Umzug ins Seniorenheim, Pflegeheim oder betreute Wohnen – auch mit nur wenigen Möbeln.', fr: 'Déménagement en résidence seniors ou en maison de retraite – même avec peu de meubles.', en: 'Moves into a retirement or care home or assisted living – even with just a few pieces.' } },
        { icon: '🔧', t: { de: 'Möbel Ab- & Aufbau', fr: 'Démontage & montage de meubles', en: 'Furniture disassembly & assembly' }, p: { de: 'Schränke, Betten und Regale werden abgebaut und im neuen Zuhause wieder aufgestellt.', fr: 'Armoires, lits et étagères démontés puis remontés dans le nouveau logement.', en: 'Wardrobes, beds and shelves taken apart and set up again in the new home.' } },
        { icon: '♻️', t: { de: 'Wohnungsauflösung', fr: 'Débarras de l’ancien logement', en: 'Clearing the old home' }, p: { de: 'Was nicht mitkommt, räumen wir aus und entsorgen es fachgerecht.', fr: 'Ce qui ne déménage pas, nous le débarrassons et l’éliminons dans les règles.', en: 'What isn’t coming along, we clear out and dispose of properly.' } },
        { icon: '📱', t: { de: 'Für Angehörige', fr: 'Pour les proches', en: 'For relatives' }, p: { de: 'Ein fester Ansprechpartner – Absprachen und Fotos einfach per WhatsApp.', fr: 'Un interlocuteur unique – échanges et photos simplement via WhatsApp.', en: 'One contact person – arrangements and photos simply via WhatsApp.' } },
      ],
    },
    orte: {
      titel: { de: 'Unser Einsatzgebiet', fr: 'Notre zone d’intervention', en: 'Where we work' },
      unter: { de: 'Trier und Umgebung, ganz Rheinland-Pfalz und ganz Luxemburg – auf Wunsch auch EU-weit.', fr: 'Trèves et ses environs, toute la Rhénanie-Palatinat et tout le Luxembourg – et sur demande dans toute l’UE.', en: 'Trier and the surrounding area, all of Rhineland-Palatinate and all of Luxembourg – EU-wide on request.' },
      liste: {
        de: ['Trier & Umgebung', 'Rheinland-Pfalz', 'Ganz Luxemburg', 'EU-weit'],
        fr: ['Trèves & environs', 'Rhénanie-Palatinat', 'Tout le Luxembourg', 'Toute l’UE'],
        en: ['Trier & surrounding area', 'Rhineland-Palatinate', 'All of Luxembourg', 'EU-wide'],
      },
    },
    schritte: {
      titel: { de: 'So einfach geht’s', fr: 'Comment ça marche', en: 'How it works' },
      liste: [
        { t: { de: 'Preis berechnen oder schreiben', fr: 'Calculez ou écrivez-nous', en: 'Calculate or message us' }, p: { de: 'Preis online berechnen – oder uns per WhatsApp kurz erzählen, was geplant ist.', fr: 'Calculez votre prix en ligne – ou expliquez-nous brièvement votre projet sur WhatsApp.', en: 'Calculate your price online – or tell us briefly on WhatsApp what you have in mind.' } },
        { t: { de: 'In Ruhe absprechen', fr: 'On en parle tranquillement', en: 'Plan it calmly' }, p: { de: 'Wir klären, was mitkommt, was entsorgt wird und welcher Termin passt.', fr: 'Nous définissons ce qui déménage, ce qui est débarrassé et la date qui convient.', en: 'We agree what comes along, what gets cleared and which date suits you.' } },
        { t: { de: 'Wir packen an', fr: 'On s’occupe de tout', en: 'We get it done' }, p: { de: 'Am vereinbarten Tag erledigen wir alles – zuverlässig und ohne Hektik.', fr: 'Le jour convenu, nous faisons tout – de manière fiable et sans précipitation.', en: 'On the agreed day we do it all – reliably and without rush.' } },
      ],
    },
    faq: {
      titel: { de: 'Häufige Fragen zum Seniorenumzug', fr: 'Questions fréquentes sur le déménagement senior', en: 'Senior moving FAQ' },
      liste: [
        { f: { de: 'Was kostet ein Seniorenumzug in Trier?', fr: 'Combien coûte un déménagement senior ?', en: 'How much does a senior move cost?' },
          a: { de: 'Das hängt von der Wohnungsgröße, der Strecke, den Etagen und dem Möbelaufbau ab. Mit unserem Online-Rechner sehen Sie Ihren Preis sofort. Kommt eine Entrümpelung dazu, nennen wir Ihnen den Preis dafür nach ein paar Fotos per WhatsApp.', fr: 'Cela dépend de la surface, de la distance, des étages et du montage des meubles. Notre calculateur en ligne vous donne votre prix immédiatement. Pour un débarras en plus, nous vous indiquons le prix après quelques photos sur WhatsApp.', en: 'It depends on the size of the home, the distance, the floors and furniture assembly. Our online calculator shows your price instantly. If a clearance is needed too, we give you that price after a few photos on WhatsApp.' } },
        { f: { de: 'Helft ihr auch beim Umzug ins Pflegeheim?', fr: 'Aidez-vous aussi pour un déménagement en maison de retraite ?', en: 'Do you help with moves into a care home?' },
          a: { de: 'Ja. Auch wenn nur ein Bett, ein Schrank und ein paar Kartons mitkommen – wir bringen alles hin und stellen es auf.', fr: 'Oui. Même s’il n’y a qu’un lit, une armoire et quelques cartons – nous apportons tout et l’installons.', en: 'Yes. Even if it’s just a bed, a wardrobe and a few boxes – we bring everything and set it up.' } },
        { f: { de: 'Könnt ihr die alte Wohnung auch auflösen?', fr: 'Pouvez-vous aussi vider l’ancien logement ?', en: 'Can you also clear the old home?' },
          a: { de: 'Ja. Was nicht mitkommt, räumen wir aus und entsorgen es fachgerecht – Umzug und Wohnungsauflösung aus einer Hand.', fr: 'Oui. Ce qui ne déménage pas, nous le débarrassons et l’éliminons dans les règles – déménagement et débarras par un seul interlocuteur.', en: 'Yes. What isn’t coming along, we clear out and dispose of properly – move and clearance from one provider.' } },
        { f: { de: 'Können Angehörige den Umzug aus der Ferne organisieren?', fr: 'Les proches peuvent-ils organiser le déménagement à distance ?', en: 'Can relatives organise the move remotely?' },
          a: { de: 'Ja. Die meisten Absprachen laufen einfach per WhatsApp – mit Fotos, Terminen und allen Details.', fr: 'Oui. La plupart des échanges se font simplement via WhatsApp – photos, dates et tous les détails.', en: 'Yes. Most arrangements are made simply via WhatsApp – with photos, dates and all the details.' } },
      ],
    },
    cta: {
      titel: { de: 'Seniorenumzug geplant?', fr: 'Un déménagement senior en vue ?', en: 'Planning a senior move?' },
      text: { de: 'Berechnen Sie den Preis online oder schreiben Sie uns auf WhatsApp – wir nehmen uns Zeit.', fr: 'Calculez le prix en ligne ou écrivez-nous sur WhatsApp – nous prenons le temps.', en: 'Calculate the price online or message us on WhatsApp – we take our time.' },
    },
    links: ['entr', 'umzug', 'start'],
  },
};
