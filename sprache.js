// Sprachwahl Deutsch / Français / English – übersetzt Texte direkt auf der Seite
(function () {
  'use strict';

  // [Deutsch, Français, English]
  const T = [
    // Navigation & Footer
    ['Home', 'Accueil', 'Home'],
    ['Umzug', 'Déménagement', 'Moving'],
    ['Möbel Ab-/Aufbau', 'Montage / démontage de meubles', 'Furniture assembly'],
    ['Transport', 'Transport', 'Transport'],
    ['Über uns', 'À propos', 'About us'],
    ['Über Uns', 'À propos', 'About us'],
    ['Impressum', 'Mentions légales', 'Legal notice'],
    ['Kontakt', 'Contact', 'Contact'],
    ['Datenschutz', 'Confidentialité', 'Privacy policy'],
    ['Logo Mitte', 'Logo', 'Logo'],
    ['Umzug Luxemburg', 'Déménagement Luxembourg', 'Removals Luxembourg'],
    ['Entrümpelung', 'Débarras', 'House clearance'],
    ['Entrümpelung Trier', 'Débarras Trèves & Luxembourg', 'House clearance Trier & Luxembourg'],
    ['Mehr zur Entrümpelung →', 'En savoir plus sur le débarras →', 'More about house clearance →'],
    ['Umzüge in Trier, Luxemburg & Umgebung', 'Déménagements à Trèves, au Luxembourg & environs', 'Removals in Trier, Luxembourg & the surrounding area'],
    ['Von Trier aus sind wir in der ganzen Region für Sie unterwegs – auch über die Grenze.',
      'Depuis Trèves, nous intervenons dans toute la région – aussi de l’autre côté de la frontière.',
      'From Trier we cover the whole region – across the border too.'],
    ['Umzüge nach, von und innerhalb Luxemburg – z. B. Luxemburg-Stadt, Esch-sur-Alzette, Grevenmacher, Remich und Echternach.',
      'Déménagements vers, depuis et à l’intérieur du Luxembourg – par ex. Luxembourg-Ville, Esch-sur-Alzette, Grevenmacher, Remich et Echternach.',
      'Moves to, from and within Luxembourg – e.g. Luxembourg City, Esch-sur-Alzette, Grevenmacher, Remich and Echternach.'],
    ['Mehr erfahren →', 'En savoir plus →', 'Learn more →'],
    ['Umzug Trier & Rheinland-Pfalz', 'Déménagement Trèves & Rhénanie-Palatinat', 'Removals Trier & Rhineland-Palatinate'],
    ['Umzüge in Trier und Umgebung – z. B. Konz, Schweich, Saarburg, Hermeskeil, Bitburg, Wittlich und ganz Rheinland-Pfalz.',
      'Déménagements à Trèves et environs – par ex. Konz, Schweich, Saarburg, Hermeskeil, Bitburg, Wittlich et toute la Rhénanie-Palatinat.',
      'Moves in and around Trier – e.g. Konz, Schweich, Saarburg, Hermeskeil, Bitburg, Wittlich and all of Rhineland-Palatinate.'],
    ['Preis berechnen →', 'Calculer le prix →', 'Calculate price →'],
    ['Entrümpelung Trier & Luxemburg', 'Débarras Trèves & Luxembourg', 'House clearance Trier & Luxembourg'],
    ['Wohnung, Haus, Keller, Dachboden oder Garage: Wir räumen aus, transportieren ab und entsorgen fachgerecht.',
      'Appartement, maison, cave, grenier ou garage : nous vidons, évacuons et éliminons dans les règles.',
      'Flat, house, cellar, attic or garage: we clear it out, haul it away and dispose of it properly.'],

    // Startseite – Hero
    ['📍 Trier · Rheinland-Pfalz · Luxemburg ·', '📍 Trèves · Rhénanie-Palatinat · Luxembourg ·', '📍 Trier · Rhineland-Palatinate · Luxembourg ·'],
    ['EU-weit', 'Toute l’UE', 'EU-wide'],
    ['📍 Trier · Rheinland-Pfalz · Luxemburg · 🇪🇺 EU-weit', '📍 Trèves · Rhénanie-Palatinat · Luxembourg · 🇪🇺 Toute l’UE', '📍 Trier · Rhineland-Palatinate · Luxembourg · 🇪🇺 EU-wide'],
    ['Ihr Umzug – stressfrei, sicher & fair', 'Votre déménagement – serein, sûr & équitable', 'Your move – stress-free, safe & fair'],
    ['Umzüge und Transporte von Trier aus in ganz Rheinland-Pfalz und Luxemburg sowie EU-weit. Für Privat- und Gewerbekunden: zuverlässig, sorgfältig und zu fairen Preisen.',
      'Déménagements et transports depuis Trèves dans toute la Rhénanie-Palatinat et au Luxembourg ainsi que dans toute l’UE. Pour particuliers et entreprises : fiables, soigneux et à prix justes.',
      'Moves and transports from Trier across Rhineland-Palatinate and Luxembourg as well as throughout the EU. For private and business customers: reliable, careful and fairly priced.'],
    ['Jetzt Preis berechnen', 'Calculer le prix', 'Calculate price now'],
    ['Studies Transporter auf fliegendem Teppich', 'Camionnette Studies sur un tapis volant', 'Studies van on a flying carpet'],
    ['Privat & Gewerbe', 'Particuliers & entreprises', 'Private & business'],
    ['Transporter bis 3,5 t', 'Utilitaire jusqu’à 3,5 t', 'Van up to 3.5 t'],
    ['Werkzeug inklusive', 'Outillage inclus', 'Tools included'],
    ['RLP, Luxemburg & EU', 'RLP, Luxembourg & UE', 'RLP, Luxembourg & EU'],

    // Leistungen
    ['Unsere Leistungen', 'Nos services', 'Our services'],
    ['Wählen Sie Ihren Service und berechnen Sie Ihren Preis direkt online.', 'Choisissez votre service et calculez votre prix directement en ligne.', 'Choose your service and calculate your price directly online.'],
    ['Privat- oder Gewerbeumzug: Vom ersten Karton bis zur letzten Fahrt.', 'Déménagement privé ou professionnel : du premier carton au dernier trajet.', 'Private or business move: from the first box to the last trip.'],
    ['Preis berechnen', 'Calculer le prix', 'Calculate price'],
    ['Sie bringen die Möbel, wir bringen das Werkzeug. Schnell, sauber, fertig.', 'Vous avez les meubles, nous apportons les outils. Rapide, propre, terminé.', 'You have the furniture, we bring the tools. Fast, clean, done.'],
    ['Transportservice mit Sprinter und Fahrer – auch für einzelne Möbelstücke.', 'Service de transport avec utilitaire et chauffeur – même pour un seul meuble.', 'Transport service with van and driver – even for single pieces of furniture.'],
    ['Entsorgung & Entrümpelung', 'Évacuation & débarras', 'Disposal & clearance'],
    ['Wir räumen aus, transportieren ab und entsorgen fachgerecht.', 'Nous vidons, transportons et éliminons dans les règles.', 'We clear out, haul away and dispose of everything properly.'],
    ['Preis nach Anfrage – je nach Menge & Auftrag', 'Prix sur demande – selon la quantité et la mission', 'Price on request – depending on volume & job'],
    ['💬 Per WhatsApp anfragen', '💬 Demander via WhatsApp', '💬 Ask via WhatsApp'],
    ['Umzug Symbol', 'Icône déménagement', 'Moving icon'],
    ['Möbelmontage Symbol', 'Icône montage de meubles', 'Furniture assembly icon'],
    ['Transport Symbol', 'Icône transport', 'Transport icon'],

    ['Preis sofort online', 'Prix immédiat en ligne', 'Instant price online'],
    ['Auch Einzelstücke', 'Même pour un seul objet', 'Single items too'],
    ['Ausräumen & Abtransport', 'Vidage & enlèvement', 'Clearing & removal'],
    ['Fachgerechte Entsorgung', 'Élimination conforme', 'Proper disposal'],
    // Galerie
    ['Einblicke in unsere Arbeit', 'Aperçu de notre travail', 'A look at our work'],
    ['Ob Privatumzug oder Gewerbe – sicher verladen, sauber erledigt.', 'Particulier ou entreprise – chargé en sécurité, travail soigné.', 'Private or business – safely loaded, neatly done.'],
    ['Auch für Gewerbekunden', 'Aussi pour les entreprises', 'For business customers too'],
    ['Ordentlich verladen', 'Chargement soigné', 'Neatly loaded'],
    ['Professionelle Ladungssicherung', 'Arrimage professionnel', 'Professional load securing'],
    ['Gewerbeumzug: Geräte gesichert im LKW', 'Déménagement d’entreprise : équipements arrimés dans le camion', 'Business move: equipment secured in the truck'],
    ['Ordentlich verladene Möbel im Umzugs-LKW', 'Meubles chargés avec soin dans le camion', 'Neatly loaded furniture in the moving truck'],
    ['Spanngurte zur Ladungssicherung', 'Sangles d’arrimage', 'Straps for load securing'],

    // Ansprechpartner
    ['Ihr Ansprechpartner', 'Votre interlocuteur', 'Your contact'],
    ['Geschäftsführer · Persönlich für Sie da', 'Gérant · Personnellement à votre service', 'Managing director · Personally here for you'],
    ['Als Geschäftsführer von Studies kümmere ich mich selbst um Ihre Anfrage – von der ersten Nachricht bis zum letzten Karton.',
      'En tant que gérant de Studies, je m’occupe personnellement de votre demande – du premier message au dernier carton.',
      'As managing director of Studies, I take care of your request personally – from the first message to the last box.'],
    ['„Ein Umzug ist Vertrauenssache. Wir behandeln Ihre Möbel so, als wären es unsere eigenen.“',
      '« Un déménagement est une question de confiance. Nous traitons vos meubles comme s’ils étaient les nôtres. »',
      '“Moving is a matter of trust. We treat your furniture as if it were our own.”'],
    ['Obaida Al Khatib, Geschäftsführer von Studies', 'Obaida Al Khatib, gérant de Studies', 'Obaida Al Khatib, managing director of Studies'],

    // Ablauf
    ["So einfach geht's", 'C’est aussi simple que ça', 'It’s that easy'],
    ['In drei Schritten zu Ihrem Auftrag.', 'Votre mission en trois étapes.', 'Your booking in three steps.'],
    ['Preis online berechnen', 'Calculer le prix en ligne', 'Calculate the price online'],
    ['Service wählen, Daten eingeben – unser Online-Rechner zeigt Ihnen sofort Ihren Preis.', 'Choisissez le service, saisissez vos données – notre calculateur affiche immédiatement votre prix.', 'Choose a service, enter your details – our online calculator shows your price instantly.'],
    ['Anfrage senden', 'Envoyer la demande', 'Send request'],
    ['Sie senden uns Ihre Anfrage. Wir prüfen alle Angaben und melden uns zeitnah mit der Auftragsbestätigung bei Ihnen.', 'Vous nous envoyez votre demande. Nous vérifions toutes les informations et revenons rapidement vers vous avec la confirmation.', 'You send us your request. We check all details and get back to you promptly with the order confirmation.'],
    ['Wir packen an', 'Nous nous en chargeons', 'We get to work'],
    ['Am vereinbarten Termin sind wir pünktlich da – Sie lehnen sich zurück.', 'Le jour convenu, nous sommes là à l’heure – vous vous détendez.', 'On the agreed date we arrive on time – you sit back and relax.'],
    ['Illustration: Umzugshelfer tragen Möbel zum Transporter', 'Illustration : déménageurs portant des meubles vers l’utilitaire', 'Illustration: movers carrying furniture to the van'],
    ['Fragen? Wir sind für Sie da.', 'Des questions ? Nous sommes là pour vous.', 'Questions? We are here for you.'],
    ['Schreiben Sie uns auf WhatsApp oder per E-Mail – wir antworten schnell.', 'Écrivez-nous sur WhatsApp ou par e-mail – nous répondons rapidement.', 'Message us on WhatsApp or by email – we reply quickly.'],
    ['📝 Angebot', '📝 Devis', '📝 Quote'],

    // Seitentitel
    ['Umzüge & Transporte Trier, Rheinland-Pfalz, Luxemburg & EU-weit | Studies', 'Déménagements & transports Trèves, Rhénanie-Palatinat, Luxembourg & UE | Studies', 'Moving & transport Trier, Rhineland-Palatinate, Luxembourg & EU-wide | Studies'],
    ['Umzugshilfe & Umzüge in Trier | Studies', 'Déménagement – calculer le prix | Studies', 'Moving – calculate your price | Studies'],
    ['Möbelaufbau & Montage in Trier | Studies', 'Montage de meubles | Studies', 'Furniture assembly | Studies'],
    ['Transportservice & Kleintransporte Trier | Studies', 'Service de transport | Studies', 'Transport service | Studies'],
    ['Kontakt - Studies', 'Contact - Studies', 'Contact - Studies'],

    // Rechner: Umzug
    ['VON-Adresse:', 'Adresse de DÉPART :', 'FROM address:'],
    ['NACH-Adresse:', 'Adresse d’ARRIVÉE :', 'TO address:'],
    ['Datum des Umzugs:', 'Date du déménagement :', 'Moving date:'],
    ['Auszug', 'Départ', 'Moving out'],
    ['Einzug', 'Arrivée', 'Moving in'],
    ['Wohnart:', 'Type de logement :', 'Type of home:'],
    ['Haus', 'Maison', 'House'],
    ['Wohnung', 'Appartement', 'Apartment'],
    ['Zimmer', 'Chambre', 'Room'],
    ['Etage:', 'Étage :', 'Floor:'],
    ['Anzahl der Zimmer:', 'Nombre de pièces :', 'Number of rooms:'],
    ['Größe (ca. m²):', 'Surface (env. m²) :', 'Size (approx. m²):'],
    ['Aufzug vorhanden?', 'Ascenseur disponible ?', 'Elevator available?'],
    ['Ja', 'Oui', 'Yes'],
    ['Nein', 'Non', 'No'],
    ['Möbel zum Auf-/Abbau (Optional)', 'Meubles à monter / démonter (facultatif)', 'Furniture to assemble / disassemble (optional)'],
    ['🗑️ Alle löschen', '🗑️ Tout supprimer', '🗑️ Delete all'],
    ['Geben Sie hier an, welche Möbel auf- oder abgebaut werden sollen.', 'Indiquez ici les meubles à monter ou démonter.', 'Specify here which furniture should be assembled or disassembled.'],
    ['Geben Sie an, welche Möbel auf- oder abgebaut werden sollen.', 'Indiquez les meubles à monter ou démonter.', 'Specify which furniture should be assembled or disassembled.'],
    ['Aufbau', 'Montage', 'Assembly'],
    ['Abbau', 'Démontage', 'Disassembly'],
    ['Beides', 'Les deux', 'Both'],
    ['+ Weiteres Möbelstück hinzufügen', '+ Ajouter un autre meuble', '+ Add another piece of furniture'],
    ['Zahlung durch:', 'Paiement par :', 'Payment by:'],
    ['Bar', 'Espèces', 'Cash'],
    ['Überweisung', 'Virement', 'Bank transfer'],
    ['Transporter bis max. 3,5t nötig?', 'Utilitaire jusqu’à 3,5 t nécessaire ?', 'Van up to 3.5 t needed?'],
    ['Umzug Bild', 'Image déménagement', 'Moving image'],
    ['Straße', 'Rue', 'Street'],
    ['Nr.', 'N°', 'No.'],
    ['PLZ', 'Code postal', 'Postcode'],
    ['Stadt', 'Ville', 'City'],
    ['z.B. EG, 1, 2', 'ex. RDC, 1, 2', 'e.g. ground, 1, 2'],
    ['Anzahl', 'Quantité', 'Quantity'],
    ['Möbelart (z.B. Schrank, Bett)', 'Type de meuble (ex. armoire, lit)', 'Type of furniture (e.g. wardrobe, bed)'],
    ['Foto hinzufügen', 'Ajouter une photo', 'Add photo'],

    // Rechner: Möbel
    ['Benötigen Sie Auf- oder Abbau?', 'Avez-vous besoin d’un montage ou d’un démontage ?', 'Do you need assembly or disassembly?'],
    ['Adresse:', 'Adresse :', 'Address:'],
    ['Adresse für Abbau:', 'Adresse du démontage :', 'Address for disassembly:'],
    ['Adresse für Aufbau:', 'Adresse du montage :', 'Address for assembly:'],
    ['Auf-/Abbau Aufwand:', 'Ampleur du montage / démontage :', 'Assembly effort:'],
    ['Gering', 'Faible', 'Low'],
    ['Mittel', 'Moyenne', 'Medium'],
    ['Hoch', 'Élevée', 'High'],
    ['📦 Möbel Liste', '📦 Liste des meubles', '📦 Furniture list'],
    ['⚠️ Hinweis:', '⚠️ Remarque :', '⚠️ Note:'],
    ['Falls es sich bei dem Aufbau um eine', 'S’il s’agit du montage d’une', 'If the assembly concerns a'],
    ['Küche', 'cuisine', 'kitchen'],
    ['handelt, geben Sie dies bitte im Textfeld unten an.', ', veuillez l’indiquer dans le champ de texte ci-dessous.', ', please mention it in the text field below.'],
    ['So können wir Ihnen eine genauere Preisberechnung erstellen.', 'Nous pourrons ainsi calculer un prix plus précis.', 'This allows us to calculate a more accurate price.'],
    ['Wir werden Sie anschließend schnellstmöglich kontaktieren.', 'Nous vous contacterons ensuite dans les plus brefs délais.', 'We will then contact you as soon as possible.'],
    ['Wunschtermin:', 'Date souhaitée :', 'Preferred date:'],
    ['Wollen Sie uns noch etwas mitteilen?', 'Souhaitez-vous nous dire autre chose ?', 'Anything else you would like to tell us?'],
    ['Aufbau Bild', 'Image montage', 'Assembly image'],
    ['Hier können Sie zusätzliche Informationen oder Wünsche eintragen (z.B. Küche, besondere Anforderungen...)', 'Vous pouvez indiquer ici des informations ou souhaits supplémentaires (ex. cuisine, exigences particulières...)', 'Enter any additional information or wishes here (e.g. kitchen, special requirements...)'],

    // Rechner: Transport
    ['Sie möchten einen Transport buchen?', 'Vous souhaitez réserver un transport ?', 'Would you like to book a transport?'],
    ['Bitte geben Sie die Abhol- und Zieladresse sowie Datum und Uhrzeit an.', 'Veuillez indiquer l’adresse d’enlèvement et de livraison ainsi que la date et l’heure.', 'Please enter the pick-up and destination address as well as date and time.'],
    ['ℹ️ Wichtiger Hinweis:', 'ℹ️ Remarque importante :', 'ℹ️ Important note:'],
    ['Der Fahrer transportiert Ihre Sachen von A nach B und ist', 'Le chauffeur transporte vos affaires de A à B et', 'The driver transports your belongings from A to B and is'],
    ['nicht verpflichtet', 'n’est pas tenu', 'not obliged'],
    [', beim Be- oder Entladen mitzuhelfen. Für zusätzliche Unterstützung beim Tragen können Sie weitere Helfer buchen.', ' d’aider au chargement ou au déchargement. Pour une aide supplémentaire au portage, vous pouvez réserver des aides.', ' to help with loading or unloading. For extra help with carrying, you can book additional helpers.'],
    ['⚠️ Fehler:', '⚠️ Erreur :', '⚠️ Error:'],
    ['Die End-Zeit muss nach der Start-Zeit liegen!', 'L’heure de fin doit être après l’heure de début !', 'The end time must be after the start time!'],
    ['Zeitangaben', 'Horaires', 'Time details'],
    ['Datum:', 'Date :', 'Date:'],
    ['Uhrzeit (von – bis):', 'Heure (de – à) :', 'Time (from – to):'],
    ['Fahrten & Buchung', 'Trajets & réservation', 'Trips & booking'],
    ['Wie viele Fahrten benötigen Sie?', 'Combien de trajets vous faut-il ?', 'How many trips do you need?'],
    ['Transport Bild', 'Image transport', 'Transport image'],
    ['Von', 'De', 'From'],
    ['Bis', 'À', 'To'],
    ['Anzahl der Fahrten', 'Nombre de trajets', 'Number of trips'],

    // Über uns
    ['Willkommen bei Studies!', 'Bienvenue chez Studies !', 'Welcome to Studies!'],
    ['Studies steht für unkomplizierte Umzüge und Transporte – von Trier aus in ganz Rheinland-Pfalz und Luxemburg sowie EU-weit. Ob kompletter Umzug, Möbelmontage oder ein einzelner Transport – Sie haben einen festen Ansprechpartner, der Ihre Anfrage persönlich betreut und den Ablauf von Anfang bis Ende plant.',
      'Studies, ce sont des déménagements et transports simples – depuis Trèves dans toute la Rhénanie-Palatinat et au Luxembourg ainsi que dans toute l’UE. Déménagement complet, montage de meubles ou simple transport : vous avez un interlocuteur unique qui suit personnellement votre demande et planifie tout du début à la fin.',
      'Studies stands for hassle-free moves and transports – from Trier across Rhineland-Palatinate and Luxembourg as well as throughout the EU. Whether a complete move, furniture assembly or a single transport – you have one fixed contact who personally handles your request and plans everything from start to finish.'],
    ['Für jeden Auftrag stellen wir die passende Unterstützung zusammen – so sind immer genug kräftige Hände vor Ort, egal ob Einzimmerwohnung oder ganzes Haus.', 'Pour chaque mission, nous réunissons l’équipe adaptée – il y a toujours assez de bras sur place, du studio à la maison entière.', 'For every job we put together the right support – so there are always enough strong hands on site, whether a studio flat or a whole house.'],
    ['Wir wissen, wie stressig ein Umzug sein kann. Deshalb arbeiten wir zuverlässig, pünktlich und mit Blick fürs Detail, damit Sie sich gut aufgehoben fühlen.', 'Nous savons à quel point un déménagement peut être stressant. C’est pourquoi nous travaillons de manière fiable, ponctuelle et attentive aux détails, pour que vous vous sentiez entre de bonnes mains.', 'We know how stressful a move can be. That’s why we work reliably, punctually and with an eye for detail, so you feel in good hands.'],
    ['Darauf können Sie sich verlassen:', 'Vous pouvez compter sur :', 'You can rely on:'],
    ['Ein persönlicher Ansprechpartner für Ihre Anfrage', 'Un interlocuteur personnel pour votre demande', 'A personal contact for your request'],
    ['Schnelle, unkomplizierte Hilfe', 'Une aide rapide et simple', 'Fast, uncomplicated help'],
    ['Sorgfalt beim Umgang mit Ihren Möbeln', 'Le soin apporté à vos meubles', 'Care when handling your furniture'],
    ['Eigener Transporter bis 3,5 t', 'Notre propre utilitaire jusqu’à 3,5 t', 'Our own van up to 3.5 t'],
    ['Faire Preise', 'Des prix justes', 'Fair prices'],
    ['Wir freuen uns darauf, Ihren Umzug leichter zu machen – damit Sie sich auf das Wesentliche konzentrieren können:', 'Nous nous réjouissons de faciliter votre déménagement – pour que vous puissiez vous concentrer sur l’essentiel :', 'We look forward to making your move easier – so you can focus on what really matters:'],
    ['das Ankommen.', 'arriver chez vous.', 'arriving.'],

    // Übersicht / Prüfen
    ['Bitte überprüfen Sie alle Angaben', 'Veuillez vérifier toutes les informations', 'Please check all details'],
    ['Von / Nach', 'De / À', 'From / To'],
    ['Von:', 'De :', 'From:'],
    ['Nach:', 'À :', 'To:'],
    ['Entfernung Auszug↔Einzug:', 'Distance départ↔arrivée :', 'Distance move-out↔move-in:'],
    ['🚚 Anzahl Fahrten:', '🚚 Nombre de trajets :', '🚚 Number of trips:'],
    ['📍 Gesamt-KM:', '📍 Total km :', '📍 Total km:'],
    ['🚚 Anzahl Ladungen:', '🚚 Nombre de chargements :', '🚚 Number of loads:'],
    ['👷 Helfer:', '👷 Déménageurs :', '👷 Helpers:'],
    ['⏱️ Geschätzte Dauer:', '⏱️ Durée estimée :', '⏱️ Estimated duration:'],
    ['Helfer:', 'Déménageurs :', 'Helpers:'],
    ['Umzugsvolumen in m³ (optional):', 'Volume du déménagement en m³ (facultatif) :', 'Moving volume in m³ (optional):'],
    ['Eine Ladung (Transporter) fasst ca. 14–16 m³. Wenn Sie Ihr Volumen kennen, reicht diese Angabe: Zimmer und Größe müssen Sie dann nicht ausfüllen.',
      'Un chargement (utilitaire) contient env. 14–16 m³. Si vous connaissez votre volume, cette indication suffit : vous n’avez pas besoin de remplir les pièces et la surface.',
      'One load (van) holds approx. 14–16 m³. If you know your volume, that is enough: you don’t need to fill in rooms and size.'],
    ['Umzugsvolumen:', 'Volume :', 'Moving volume:'],
    ['Schwere Gegenstände über 100 kg vorhanden?', 'Objets lourds de plus de 100 kg ?', 'Heavy items over 100 kg?'],
    ['Bitte geben Sie an, welche schweren Gegenstände vorhanden sind und wie viel sie ungefähr wiegen.',
      'Veuillez indiquer quels objets lourds sont présents et leur poids approximatif.',
      'Please state which heavy items there are and roughly how much they weigh.'],
    ['+ Weiteren Gegenstand hinzufügen', '+ Ajouter un autre objet', '+ Add another item'],
    ['Schwere Gegenstände (über 100 kg)', 'Objets lourds (plus de 100 kg)', 'Heavy items (over 100 kg)'],
    ['🏋️ Schwere Gegenstände:', '🏋️ Objets lourds :', '🏋️ Heavy items:'],
    ['Keine', 'Aucun', 'None'],
    ['Gegenstand (z.B. Klavier, Tresor)', 'Objet (ex. piano, coffre-fort)', 'Item (e.g. piano, safe)'],
    ['Gewicht in kg', 'Poids en kg', 'Weight in kg'],
    ['Straße und Hausnummer', 'Rue et numéro', 'Street and house number'],
    ['Vielen Dank für Ihre Anfrage!', 'Merci pour votre demande !', 'Thank you for your request!'],
    ['Ihre Anfrage wurde erfolgreich versendet. Wir prüfen alle Angaben und melden uns schnellstmöglich bei Ihnen.',
      'Votre demande a bien été envoyée. Nous vérifions toutes les informations et vous recontactons dans les plus brefs délais.',
      'Your request has been sent successfully. We will check all details and get back to you as soon as possible.'],
    ['Weiter', 'Continuer', 'Continue'],
    ['Senden fehlgeschlagen', 'Échec de l’envoi', 'Sending failed'],
    ['Ihre Anfrage konnte leider nicht versendet werden. Bitte versuchen Sie es später erneut oder schreiben Sie uns direkt per WhatsApp.',
      'Votre demande n’a malheureusement pas pu être envoyée. Veuillez réessayer plus tard ou écrivez-nous directement sur WhatsApp.',
      'Unfortunately your request could not be sent. Please try again later or message us directly on WhatsApp.'],
    ['m³ (optional)', 'm³ (facultatif)', 'm³ (optional)'],
    ['Mindestbuchung: 3 Stunden', 'Réservation minimum : 3 heures', 'Minimum booking: 3 hours'],
    ['Zimmer:', 'Pièces :', 'Rooms:'],
    ['Größe:', 'Surface :', 'Size:'],
    ['Aufzug:', 'Ascenseur :', 'Elevator:'],
    ['Möbel zum Auf-/Abbau', 'Meubles à monter / démonter', 'Furniture to assemble / disassemble'],
    ['Keine Möbel angegeben', 'Aucun meuble indiqué', 'No furniture specified'],
    ['Zusatzoptionen', 'Options supplémentaires', 'Additional options'],
    ['Transporter nötig:', 'Utilitaire nécessaire :', 'Van needed:'],
    ['💰 Gesamtpreis:', '💰 Prix total :', '💰 Total price:'],
    ['💰 Gesamtpreis', '💰 Prix total', '💰 Total price'],
    ['💰 Gesamtkosten:', '💰 Coût total :', '💰 Total cost:'],
    ['GESAMTPREIS:', 'PRIX TOTAL :', 'TOTAL PRICE:'],
    ['Zurück', 'Retour', 'Back'],
    ['Weiter zur Kontaktseite', 'Continuer vers le contact', 'Continue to contact page'],
    ['Eingaben überprüfen', 'Vérifier les données', 'Check your entries'],
    ['Bitte überprüfen Sie Ihre Angaben', 'Veuillez vérifier vos informations', 'Please check your details'],
    ['Bitte überprüfen Sie Ihre Angaben!', 'Veuillez vérifier vos informations !', 'Please check your details!'],
    ['Überprüfen Sie Ihre Angaben', 'Vérifiez vos informations', 'Check your details'],
    ['Adresse(n)', 'Adresse(s)', 'Address(es)'],
    ['Auf-/Abbau', 'Montage / démontage', 'Assembly / disassembly'],
    ['Auf-/Abbau:', 'Montage / démontage :', 'Assembly / disassembly:'],
    ['Art:', 'Type :', 'Type:'],
    ['Aufwand:', 'Ampleur :', 'Effort:'],
    ['Möbel', 'Meubles', 'Furniture'],
    ['Möbel:', 'Meubles :', 'Furniture:'],
    ['Gesamt-Anzahl:', 'Quantité totale :', 'Total quantity:'],
    ['Arbeitsstunden:', 'Heures de travail :', 'Working hours:'],
    ['⚠️ Preis auf Anfrage (Adresse konnte nicht berechnet werden)', '⚠️ Prix sur demande (l’adresse n’a pas pu être calculée)', '⚠️ Price on request (address could not be calculated)'],
    ['Transport-Anfrage prüfen', 'Vérifier la demande de transport', 'Check transport request'],
    ['Die Entfernung konnte nicht automatisch berechnet werden. Bitte überprüfen Sie die eingegebenen Adressen.', 'La distance n’a pas pu être calculée automatiquement. Veuillez vérifier les adresses saisies.', 'The distance could not be calculated automatically. Please check the addresses entered.'],
    ['📅 Datum:', '📅 Date :', '📅 Date:'],
    ['📆 Tag-Typ:', '📆 Type de jour :', '📆 Day type:'],
    ['🕐 Uhrzeit:', '🕐 Heure :', '🕐 Time:'],
    ['⏱️ Gebuchte Arbeitsstunden:', '⏱️ Heures réservées :', '⏱️ Booked working hours:'],
    ['Tag-Typ:', 'Type de jour :', 'Day type:'],
    ['Uhrzeit:', 'Heure :', 'Time:'],
    ['Anzahl Fahrten:', 'Nombre de trajets :', 'Number of trips:'],
    ['Gebuchte Arbeitsstunden:', 'Heures réservées :', 'Booked working hours:'],
    ['Gesamt-KM:', 'Total km :', 'Total km:'],
    ['Entfernung:', 'Distance :', 'Distance:'],
    ['Entfernung gesamt:', 'Distance totale :', 'Total distance:'],
    ['Auszug:', 'Départ :', 'Moving out:'],
    ['Einzug:', 'Arrivée :', 'Moving in:'],
    ['Möbel zum Auf-/Abbau:', 'Meubles à monter / démonter :', 'Furniture to assemble / disassemble:'],
    ['Werktag', 'Jour ouvré', 'Weekday'],
    ['Wochenende', 'Week-end', 'Weekend'],
    ['Samstag', 'Samedi', 'Saturday'],
    ['Sonntag', 'Dimanche', 'Sunday'],
    ['Feiertag', 'Jour férié', 'Public holiday'],

    // Kontakt
    ['Kontaktdaten für Ihre Anfrage', 'Coordonnées pour votre demande', 'Contact details for your request'],
    ['Kontaktdaten für Transport', 'Coordonnées pour le transport', 'Contact details for transport'],
    ['Bitte überprüfen Sie Ihre Angaben und tragen Sie Ihre Kontaktdaten ein, um eine unverbindliche Angebotsanfrage für Ihren Umzug zu senden', 'Veuillez vérifier vos informations et saisir vos coordonnées pour envoyer une demande de devis sans engagement', 'Please check your details and enter your contact information to send a non-binding quote request'],
    ['Bitte überprüfen Sie ihre Angaben und tragen Sie Ihre Kontaktdaten ein, um ein unverbindliche Angebotsanfrage für ihren Umzug zu senden', 'Veuillez vérifier vos informations et saisir vos coordonnées pour envoyer une demande de devis sans engagement', 'Please check your details and enter your contact information to send a non-binding quote request'],
    ['Name:', 'Nom :', 'Name:'],
    ['E-Mail:', 'E-mail :', 'Email:'],
    ['Telefonnummer:', 'Téléphone :', 'Phone number:'],
    ['Bitte geben Sie Ihren Namen ein.', 'Veuillez saisir votre nom.', 'Please enter your name.'],
    ['Bitte geben Sie eine gültige E-Mail-Adresse ein.', 'Veuillez saisir une adresse e-mail valide.', 'Please enter a valid email address.'],
    ['Bitte geben Sie eine gültige Telefonnummer ein.', 'Veuillez saisir un numéro de téléphone valide.', 'Please enter a valid phone number.'],
    ['Sende...', 'Envoi...', 'Sending...'],
    ['Jetzt Anfrage senden', 'Envoyer la demande', 'Send request now'],
    ['Ihr Name', 'Votre nom', 'Your name'],
    ['Ihre E-Mail', 'Votre e-mail', 'Your email'],
    ['Ihre Telefonnummer', 'Votre numéro de téléphone', 'Your phone number'],

    // Danke
    ['Vielen Dank!', 'Merci beaucoup !', 'Thank you very much!'],
    ['Danke für Ihre Anfrage!', 'Merci pour votre demande !', 'Thank you for your request!'],
    ['Wir haben Ihre Anfrage erhalten,', 'Nous avons bien reçu votre demande,', 'We have received your request,'],
    ['prüfen alle Angaben und melden uns schnellstmöglich bei Ihnen. Wir bitten Sie noch um ein wenig Geduld.', 'nous vérifions toutes les informations et revenons vers vous au plus vite. Merci de votre patience.', 'we will check all details and get back to you as soon as possible. Thank you for your patience.'],
    ['Zurück zur Startseite', 'Retour à l’accueil', 'Back to home page'],

    // Meldungen
    ['Bitte füllen Sie alle Felder aus.', 'Veuillez remplir tous les champs.', 'Please fill in all fields.'],
    ['Ihre Anfrage wurde erfolgreich versendet. Wir prüfen alle Angaben und melden uns schnellstmöglich bei Ihnen.', 'Votre demande a bien été envoyée. Nous vérifions toutes les informations et revenons vers vous au plus vite.', 'Your request has been sent successfully. We will check all details and get back to you as soon as possible.'],
    ['Mindestens ein Möbelstück muss vorhanden sein.', 'Il faut au moins un meuble.', 'At least one piece of furniture is required.'],
    ['Möchten Sie wirklich alle Möbel aus der Liste entfernen?', 'Voulez-vous vraiment supprimer tous les meubles de la liste ?', 'Do you really want to remove all furniture from the list?'],
    ['❌ Bitte geben Sie mindestens ein Möbelstück an.', '❌ Veuillez indiquer au moins un meuble.', '❌ Please enter at least one piece of furniture.'],
    ['❌ Bitte geben Sie die Anzahl der Fahrten an (mindestens 1).', '❌ Veuillez indiquer le nombre de trajets (au moins 1).', '❌ Please enter the number of trips (at least 1).'],
    ['❌ Bitte geben Sie die Uhrzeit (von - bis) an.', '❌ Veuillez indiquer l’heure (de - à).', '❌ Please enter the time (from - to).'],
    ['❌ Bitte wählen Sie aus, ob Sie Auf- oder Abbau benötigen.', '❌ Veuillez indiquer si vous avez besoin d’un montage ou d’un démontage.', '❌ Please select whether you need assembly or disassembly.'],
    ['❌ Bitte wählen Sie aus, ob beim Auszug ein Aufzug vorhanden ist.', '❌ Veuillez indiquer s’il y a un ascenseur au départ.', '❌ Please select whether there is an elevator at the move-out address.'],
    ['❌ Bitte wählen Sie aus, ob beim Einzug ein Aufzug vorhanden ist.', '❌ Veuillez indiquer s’il y a un ascenseur à l’arrivée.', '❌ Please select whether there is an elevator at the move-in address.'],
    ['❌ Bitte wählen Sie aus, ob ein Transporter nötig ist.', '❌ Veuillez indiquer si un utilitaire est nécessaire.', '❌ Please select whether a van is needed.'],
    ['❌ Bitte wählen Sie den Aufwand aus.', '❌ Veuillez choisir l’ampleur.', '❌ Please select the effort.'],
    ['❌ Bitte wählen Sie die Wohnart beim Auszug aus.', '❌ Veuillez choisir le type de logement au départ.', '❌ Please select the type of home at move-out.'],
    ['❌ Bitte wählen Sie die Wohnart beim Einzug aus.', '❌ Veuillez choisir le type de logement à l’arrivée.', '❌ Please select the type of home at move-in.'],
    ['❌ Bitte wählen Sie ein Datum aus.', '❌ Veuillez choisir une date.', '❌ Please select a date.'],
    ['❌ Bitte wählen Sie ein Umzugsdatum aus.', '❌ Veuillez choisir une date de déménagement.', '❌ Please select a moving date.'],
    ['❌ Bitte wählen Sie eine Zahlungsart aus.', '❌ Veuillez choisir un mode de paiement.', '❌ Please select a payment method.'],
    ['❌ Die End-Zeit muss nach der Start-Zeit liegen.', '❌ L’heure de fin doit être après l’heure de début.', '❌ The end time must be after the start time.'],
    ['❌ Fehler beim Versenden. Bitte später erneut versuchen.', '❌ Erreur lors de l’envoi. Veuillez réessayer plus tard.', '❌ Error while sending. Please try again later.'],
    ['❌ Fehler beim Versenden. Bitte versuchen Sie es später erneut.', '❌ Erreur lors de l’envoi. Veuillez réessayer plus tard.', '❌ Error while sending. Please try again later.']
  ];

  // Feldnamen für Meldungen wie „❌ Bitte geben Sie die VON-Straße ein.“
  const FELD = {
    'Straße': ['la rue', 'the street'], 'Hausnummer': ['le numéro', 'the house number'],
    'PLZ': ['le code postal', 'the postcode'], 'Stadt': ['la ville', 'the city'],
    'Etage': ['l’étage', 'the floor'], 'Größe': ['la surface', 'the size'],
    'Anzahl der Zimmer': ['le nombre de pièces', 'the number of rooms']
  };
  const ORT = {
    'VON': ['de départ', 'for the FROM address'], 'NACH': ['d’arrivée', 'for the TO address'],
    'Abbau': ['du démontage', 'for disassembly'], 'Aufbau': ['du montage', 'for assembly'],
    'Auszug': ['au départ', 'at move-out'], 'Einzug': ['à l’arrivée', 'at move-in']
  };

  const SPRACHEN = ['de', 'fr', 'en'];
  const IDX = { de: 0, fr: 1, en: 2 };
  const norm = s => s.replace(/\s+/g, ' ').trim();
  const map = new Map(T.map(z => [norm(z[0]), z]));
  let sprache = 'de';

  function feldMeldung(s, i) {
    let m = s.match(/^❌ Bitte geben Sie die (VON|NACH|Abbau|Aufbau)-(Straße|Hausnummer|PLZ|Stadt) ein\.$/);
    if (m) return i === 1 ? `❌ Veuillez saisir ${FELD[m[2]][0]} ${ORT[m[1]][0]}.` : `❌ Please enter ${FELD[m[2]][1]} ${ORT[m[1]][1]}.`;
    m = s.match(/^❌ Bitte geben Sie die (Straße|Hausnummer|PLZ|Stadt) ein\.$/);
    if (m) return i === 1 ? `❌ Veuillez saisir ${FELD[m[1]][0]}.` : `❌ Please enter ${FELD[m[1]][1]}.`;
    m = s.match(/^❌ Bitte geben Sie die (Etage|Größe|Anzahl der Zimmer) beim (Auszug|Einzug) an\.$/);
    if (m) return i === 1 ? `❌ Veuillez indiquer ${FELD[m[1]][0]} ${ORT[m[2]][0]}.` : `❌ Please enter ${FELD[m[1]][1]} ${ORT[m[2]][1]}.`;
    return null;
  }

  // Text übersetzen (exakt, sonst „Label: Wert“, sonst Einheiten)
  function tr(s) {
    if (sprache === 'de' || !s) return s;
    const i = IDX[sprache];
    const n = norm(s);
    if (!n) return s;
    const z = map.get(n);
    if (z) return wrap(s, z[i]);
    const f = feldMeldung(n, i);
    if (f) return wrap(s, f);
    // „• Wohnart: Haus“ / „💰 Gesamtpreis: 80 €“
    const m = n.match(/^((?:•\s*)?)(.+?:)\s*(.*)$/);
    if (m) {
      const label = map.get(m[2]);
      if (label) {
        const wert = map.get(m[3]);
        return wrap(s, m[1] + label[i] + (m[3] ? ' ' + (wert ? wert[i] : einheit(m[3], i)) : ''));
      }
    }
    const e = einheit(n, i);
    if (e !== n) return wrap(s, e);
    return s;
  }
  function einheit(n, i) {
    return n
      .replace(/(\d)\s*Std\.$/, (_, d) => d + (i === 1 ? ' h' : ' h'))
      .replace(/(\d)\s*Möbelstücke$/, (_, d) => d + (i === 1 ? ' meubles' : ' pieces of furniture'))
      .replace(/^(Ja|Nein|Haus|Wohnung|Bar|Überweisung|Gering|Mittel|Hoch|Aufbau|Abbau|Beides)$/, w => (map.get(w) || [w, w, w])[i]);
  }
  // Leerzeichen am Anfang/Ende behalten
  function wrap(orig, neu) {
    const a = orig.match(/^\s*/)[0], b = orig.match(/\s*$/)[0];
    return a + neu + b;
  }

  const textOrig = new WeakMap();
  const ATTR = ['placeholder', 'alt', 'title', 'aria-label'];

  function knoten(root) {
    if (root.nodeType === 3) { textKnoten(root); return; }
    if (root.nodeType !== 1) return;
    if (root.closest && root.closest('script,style,noscript,.sprachwahl,[data-keine-uebersetzung]')) return;
    attribute(root);
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
    let n;
    while ((n = w.nextNode())) {
      if (n.nodeType === 1) {
        if (/^(SCRIPT|STYLE|NOSCRIPT)$/.test(n.tagName) || n.classList.contains('sprachwahl')) { continue; }
        attribute(n);
      } else textKnoten(n);
    }
  }
  function textKnoten(n) {
    const p = n.parentElement;
    if (!p || /^(SCRIPT|STYLE|NOSCRIPT|TEXTAREA)$/.test(p.tagName) || p.closest('.sprachwahl')) return;
    let o = textOrig.get(n);
    if (o === undefined || (n.nodeValue !== o.zuletzt)) { o = { de: n.nodeValue }; textOrig.set(n, o); }
    const neu = tr(o.de);
    o.zuletzt = neu;
    if (n.nodeValue !== neu) n.nodeValue = neu;
  }
  function attribute(el) {
    if (el.tagName === 'OPTION' && !el.hasAttribute('value')) el.setAttribute('value', el.textContent);
    for (const a of ATTR) {
      if (!el.hasAttribute(a)) continue;
      const k = 'data-de-' + a;
      if (!el.hasAttribute(k) || el.getAttribute(a) !== el.getAttribute('data-tr-' + a)) el.setAttribute(k, el.getAttribute(a));
      const neu = tr(el.getAttribute(k));
      el.setAttribute('data-tr-' + a, neu);
      if (el.getAttribute(a) !== neu) el.setAttribute(a, neu);
    }
    if (el.tagName === 'INPUT' && /^(button|submit)$/i.test(el.type) && el.value) {
      if (!el.dataset.deValue || el.value !== el.dataset.trValue) el.dataset.deValue = el.value;
      el.dataset.trValue = tr(el.dataset.deValue);
      el.value = el.dataset.trValue;
    }
  }

  let titelDe = null;
  function anwenden() {
    document.documentElement.lang = sprache;
    if (titelDe === null) titelDe = document.title;
    document.title = tr(titelDe);
    beobachter.disconnect();
    knoten(document.body);
    beobachter.observe(document.body, { childList: true, subtree: true, characterData: true });
    document.querySelectorAll('.sprachwahl button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === sprache)));
  }

  const beobachter = new MutationObserver(liste => {
    beobachter.disconnect();
    for (const m of liste) {
      if (m.type === 'characterData') textKnoten(m.target);
      else m.addedNodes.forEach(knoten);
    }
    beobachter.observe(document.body, { childList: true, subtree: true, characterData: true });
  });

  // Meldungen übersetzen
  const altAlert = window.alert.bind(window), altConfirm = window.confirm.bind(window);
  window.alert = m => altAlert(typeof m === 'string' ? tr(m) : m);
  window.confirm = m => altConfirm(typeof m === 'string' ? tr(m) : m);

  // Seiten mit eigener Adresse je Sprache (für Google): <link rel="alternate" hreflang="..">
  const ALT = {};
  document.querySelectorAll('link[rel="alternate"][hreflang]').forEach(l => {
    if (SPRACHEN.includes(l.hreflang)) {
      try { ALT[l.hreflang] = new URL(l.getAttribute('href'), location.href).pathname; } catch (e) {}
    }
  });
  const RENDER = window.__SPRACHE_RENDER || null; // nur für das Bau-Skript (werkzeuge/seiten-bauen.mjs)
  const FEST = !RENDER && Object.keys(ALT).length > 0;
  const SEITE = (document.documentElement.lang || 'de').slice(0, 2).toLowerCase();

  function setzen(l) {
    if (!SPRACHEN.includes(l)) return;
    try { localStorage.setItem('sprache', l); } catch (e) {}
    if (FEST) {
      if (l !== SEITE && ALT[l]) location.href = ALT[l] + location.hash;
      return;
    }
    sprache = l;
    anwenden();
  }

  // Für Formulare: Text auf Deutsch auslesen (Anfrage an Studies bleibt deutsch)
  window.mitDeutsch = function (fn) {
    const alt = sprache;
    if (alt === 'de') return fn();
    sprache = 'de'; anwenden();
    try { return fn(); } finally { sprache = alt; anwenden(); }
  };

  function schalter() {
    if (document.querySelector('.sprachwahl')) return;
    const ziel = document.querySelector('.Kopfzeile .right-menu') || document.querySelector('.Kopfzeile');
    if (!ziel) return;
    const box = document.createElement('div');
    box.className = 'sprachwahl';
    box.setAttribute('role', 'group');
    box.setAttribute('aria-label', 'Sprache / Langue / Language');
    for (const [l, txt, titel] of [['de', 'DE', 'Deutsch'], ['fr', 'FR', 'Français'], ['en', 'EN', 'English']]) {
      const b = document.createElement('button');
      b.type = 'button'; b.dataset.lang = l; b.textContent = txt; b.title = titel;
      b.addEventListener('click', () => setzen(l));
      box.appendChild(b);
    }
    ziel.insertBefore(box, ziel.firstChild);
    const css = document.createElement('style');
    css.setAttribute('data-sprache-js', '');
    css.textContent = `
      .right-menu{display:flex;align-items:center;justify-content:flex-end;gap:14px;}
      .sprachwahl{display:inline-flex;background:#eef6f6;border:1px solid #cfe3e5;border-radius:999px;padding:3px;gap:2px;}
      .sprachwahl button{border:0;background:transparent;color:#0d5c69;font:700 14px/1 'Roboto Condensed',Arial,sans-serif;
        padding:7px 10px;border-radius:999px;cursor:pointer;letter-spacing:.5px;transition:background .2s,color .2s;}
      .sprachwahl button:hover{background:#dceeee;}
      .sprachwahl button[aria-pressed="true"]{background:#0d5c69;color:#fff;box-shadow:0 2px 6px rgba(13,92,105,.35);}
      @media(max-width:768px){.right-menu{gap:8px;}.sprachwahl button{padding:6px 7px;font-size:12px;}}
      @media(max-width:360px){.sprachwahl button{padding:5px 5px;font-size:11px;}}`;
    document.head.appendChild(css);
  }

  function start() {
    if (FEST) {
      // Seite hat feste Sprache. Wer intern (z. B. vom Rechner zurück) kommt und eine andere
      // Sprache gewählt hat, landet auf der passenden Sprachversion.
      let w = null;
      try { w = localStorage.getItem('sprache'); } catch (e) {}
      let intern = false;
      try { intern = !!document.referrer && new URL(document.referrer).origin === location.origin; } catch (e) {}
      if (w && w !== SEITE && ALT[w] && intern) { location.replace(ALT[w] + location.hash); return; }
      try { localStorage.setItem('sprache', SEITE); } catch (e) {}
    }
    schalter();
    let l = null;
    if (RENDER) l = RENDER;
    else if (FEST) l = SEITE;
    else try { l = localStorage.getItem('sprache'); } catch (e) {}
    if (!l) {
      const nav = (navigator.language || 'de').slice(0, 2).toLowerCase();
      l = nav === 'fr' ? 'fr' : nav === 'en' ? 'en' : 'de';
    }
    sprache = SPRACHEN.includes(l) ? l : 'de';
    if (sprache !== 'de') anwenden();
    else {
      document.querySelectorAll('.sprachwahl button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === 'de')));
      beobachter.observe(document.body, { childList: true, subtree: true, characterData: true });
    }
  }
  // Kopfzeile: beim Runterscrollen einklappen, beim Hochscrollen wieder zeigen
  function kopfzeile() {
    const k = document.querySelector('.Kopfzeile');
    if (!k) return;
    const css = document.createElement('style');
    css.setAttribute('data-sprache-js', '');
    css.textContent = '.Kopfzeile{transition:transform .35s ease,box-shadow .35s ease!important;will-change:transform}' +
      '.Kopfzeile.eingeklappt{transform:translateY(-115%)!important;box-shadow:none!important}';
    document.head.appendChild(css);
    const pos = e => {
      const t = e && e.target && e.target.nodeType === 1 ? e.target.scrollTop : 0;
      return Math.max(window.pageYOffset || 0, document.documentElement.scrollTop || 0, document.body.scrollTop || 0, t || 0);
    };
    let letzte = pos(), tick = false;
    const pruefen = e => {
      if (tick) return;
      tick = true;
      requestAnimationFrame(() => {
        const y = pos(e), d = y - letzte;
        const menu = document.querySelector('.nav-links.active');
        if (y < 80) k.classList.remove('eingeklappt');
        else if (d > 5 && !menu) k.classList.add('eingeklappt');
        else if (d < -5) k.classList.remove('eingeklappt');
        if (Math.abs(d) > 5 || y < 80) letzte = y;
        tick = false;
      });
    };
    window.addEventListener('scroll', pruefen, { passive: true });
    document.addEventListener('scroll', pruefen, { passive: true, capture: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', kopfzeile);
  else kopfzeile();

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
