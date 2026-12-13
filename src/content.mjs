// All page copy for the three site languages (en, de, nl).
// Sources: docs/marketing/landingspaginas.md, faq.md, store/{nl,en,de}.md and
// store/paginas/{nl,en,de}.md in the app repository. Where the English or German
// wording comes from the store files it is marked "store"; where it was translated
// for this site it is marked "tr" (the build prints the list of "tr" keys for review).
//
// Inline markup: **bold** only. Blocks flagged `flag: 'two_iphone_test'` are left
// out unless that flag is true in site.config.json.

export const LANGS = ['en', 'de', 'nl'];

export const langNames = {
  en: 'English', es: 'Español', fr: 'Français', de: 'Deutsch', pt: 'Português',
  it: 'Italiano', nl: 'Nederlands', ja: '日本語', zh: '中文', ar: 'العربية',
};

export const ui = {
  en: {
    skip: 'Skip to content',
    home: 'Anansi home',
    navFamily: 'For families',
    navTraveller: 'For travellers',
    support: 'Support',
    privacy: 'Privacy',
    language: 'Language',
    preorder: 'Pre-order on the App Store',
    iphoneOnly: 'For iPhone.',
    privacyLink: 'Read the privacy policy',
    allQuestions: 'All questions and answers',
    footerNote: 'Anansi is an app for iPhone.',
    contactBlock: 'Contact',
    choose: 'Choose your page',
    screens: 'Screenshots',
    notFoundTitle: 'Page not found',
    notFoundBody: 'This page does not exist (any more). Go to the home page:',
  },
  de: {
    skip: 'Zum Inhalt springen',
    home: 'Anansi Startseite',
    navFamily: 'Für Familien',
    navTraveller: 'Für Reisende',
    support: 'Support',
    privacy: 'Datenschutz',
    language: 'Sprache',
    preorder: 'Im App Store vorbestellen',
    iphoneOnly: 'Für iPhone.',
    privacyLink: 'Datenschutzerklärung lesen',
    allQuestions: 'Alle Fragen und Antworten',
    footerNote: 'Anansi ist eine App für das iPhone.',
    contactBlock: 'Kontakt',
    choose: 'Wähle deine Seite',
    screens: 'Bildschirmfotos',
  },
  nl: {
    skip: 'Naar de inhoud',
    home: 'Anansi startpagina',
    navFamily: 'Voor gezinnen',
    navTraveller: 'Voor reizigers',
    support: 'Support',
    privacy: 'Privacy',
    language: 'Taal',
    preorder: 'Bestel vooruit in de App Store',
    iphoneOnly: 'Voor iPhone.',
    privacyLink: 'Lees de privacyverklaring',
    allQuestions: 'Alle vragen en antwoorden',
    footerNote: 'Anansi is een app voor iPhone.',
    contactBlock: 'Contact',
    choose: 'Kies je pagina',
    screens: 'Schermafbeeldingen',
  },
};

// ---------------------------------------------------------------- home
export const home = {
  en: {
    title: 'Anansi: passport and tickets offline',
    description: 'Anansi keeps the travel documents of you and your family only on your own phone, encrypted, even without internet.',
    h1: 'Anansi',
    kicker: 'Passport & tickets offline', // store subtitle
    lede: 'Anansi keeps the travel documents of you and your family only on your own phone, encrypted, even without internet.', // tr (one-liner from product-marketing.md, Dutch)
    intro: 'All the travel documents for you and your family on your own phone, ready to show at the desk, even without internet. No account, no subscription: you buy once.', // store
    featuresTitle: 'What Anansi does',
    features: [
      { h: 'On your phone only', p: 'No account and no email address. Documents are stored encrypted and open with Face ID or your passcode.' },
      { h: 'Scan, and the fields fill in', p: 'Photograph a passport, add a PDF or share a Wallet pass. The text is read on your phone: expiry date, document number, departure time.' },
      { h: 'Warned in time', p: 'A notification 180, 30 and 7 days before your passport or ID card expires. That is free.' },
      { h: 'Ready to leave', p: 'A checklist per destination, a packing list, and your documents together for the border.' },
      { h: 'Lost your phone?', p: 'An encrypted backup and your 24-word recovery phrase bring everything back on a new phone. Also free.' },
      { h: 'For the family', p: 'Everything of one family member sits together under their name.' },
      { h: 'For the family', p: 'Share chosen documents with up to six phones, encrypted and without a server.', flag: 'two_iphone_test' },
      { h: 'Free, and buy once', p: 'One trip with up to four countries, unlimited documents, backup, and reminders for identity documents. Beyond that you buy once, no subscription.' },
    ],
    chooseTitle: 'Choose your page',
    familyCard: { h: 'Anansi for families', p: 'All your family\'s passports, ready at the desk.' },
    travellerCard: { h: 'Anansi for travellers', p: 'Lost your phone? Not your documents.' },
  },
  de: {
    title: 'Anansi: Reisepass und Tickets offline',
    description: 'Anansi bewahrt die Reisedokumente von dir und deiner Familie nur auf deinem eigenen Handy auf, verschlüsselt, auch ohne Internet.',
    h1: 'Anansi',
    kicker: 'Reisepass & Tickets offline', // store
    lede: 'Anansi bewahrt die Reisedokumente von dir und deiner Familie nur auf deinem eigenen Handy auf, verschlüsselt, auch ohne Internet.', // tr
    intro: 'Alle Reisedokumente von dir und deiner Familie auf deinem eigenen Handy, bereit zum Vorzeigen am Schalter, auch ohne Internet. Kein Konto, kein Abo: du kaufst einmal.', // store
    featuresTitle: 'Was Anansi kann',
    features: [
      { h: 'Nur auf deinem Handy', p: 'Kein Konto, keine E-Mail-Adresse. Dokumente werden verschlüsselt gespeichert und öffnen sich mit Face ID oder deinem Code.' },
      { h: 'Scannen, und die Felder füllen sich', p: 'Fotografiere einen Reisepass, füge ein PDF hinzu oder teile eine Wallet-Karte. Der Text wird auf deinem Handy gelesen: Ablaufdatum, Dokumentnummer, Abflugzeit.' },
      { h: 'Rechtzeitig gewarnt', p: 'Eine Mitteilung 180, 30 und 7 Tage, bevor Reisepass oder Ausweis abläuft. Das ist kostenlos.' },
      { h: 'Bereit zur Abreise', p: 'Eine Checkliste pro Reiseziel, eine Packliste und deine Dokumente beisammen für die Grenze.' },
      { h: 'Handy verloren?', p: 'Mit einem verschlüsselten Backup und deinen 24 Wörtern stellst du alles auf einem neuen Handy wieder her. Auch das ist kostenlos.' },
      { h: 'Für die Familie', p: 'Alles von einem Familienmitglied steht unter seinem Namen beisammen.' },
      { h: 'Für die Familie', p: 'Teile ausgewählte Dokumente mit bis zu sechs Handys, verschlüsselt und ohne Server.', flag: 'two_iphone_test' },
      { h: 'Kostenlos, und einmal kaufen', p: 'Eine Reise mit bis zu vier Ländern, unbegrenzt Dokumente, Backup und Erinnerungen für Ausweisdokumente. Darüber hinaus kaufst du einmal, kein Abo.' }, // tr (combines store FREE + BUY ONCE)
    ],
    chooseTitle: 'Wähle deine Seite',
    familyCard: { h: 'Anansi für Familien', p: 'Alle Pässe deiner Familie, bereit am Schalter.' },
    travellerCard: { h: 'Anansi für Reisende', p: 'Handy weg? Deine Dokumente nicht.' },
  },
  nl: {
    title: 'Anansi: paspoort en ticket offline',
    description: 'Anansi bewaart de reisdocumenten van jou en je gezin alleen op je eigen telefoon, versleuteld, ook zonder internet.',
    h1: 'Anansi',
    kicker: 'Paspoort en ticket offline',
    lede: 'Anansi bewaart de reisdocumenten van jou en je gezin alleen op je eigen telefoon, versleuteld, ook zonder internet.',
    intro: 'Alle reisdocumenten van jou en je gezin op je eigen telefoon, klaar om te laten zien aan de balie, ook zonder internet. Geen account, geen abonnement: je koopt één keer.',
    featuresTitle: 'Wat Anansi doet',
    features: [
      { h: 'Alleen op jouw telefoon', p: 'Geen account en geen e-mailadres. Documenten worden versleuteld opgeslagen en openen met Face ID of je toegangscode.' },
      { h: 'Scan, en de velden vullen zich', p: 'Fotografeer een paspoort, voeg een pdf toe of deel een Wallet-pas. De tekst wordt op je telefoon gelezen: vervaldatum, documentnummer, vertrektijd.' },
      { h: 'Op tijd gewaarschuwd', p: 'Een melding 180, 30 en 7 dagen voordat je paspoort of identiteitskaart verloopt. Dat is gratis.' },
      { h: 'Klaar voor vertrek', p: 'Een checklist per bestemming, een paklijst en je documenten bij elkaar voor aan de grens.' },
      { h: 'Telefoon kwijt?', p: 'Met een versleutelde back-up en je herstelzin van 24 woorden zet je alles terug op een nieuwe telefoon. Ook dat is gratis.' },
      { h: 'Voor het gezin', p: 'Alles van één gezinslid staat bij elkaar onder zijn of haar naam.' },
      { h: 'Voor het gezin', p: 'Deel gekozen documenten met maximaal zes telefoons, versleuteld en zonder server.', flag: 'two_iphone_test' },
      { h: 'Gratis, en eenmalig kopen', p: 'Eén reis met maximaal vier landen, onbeperkt documenten, back-up en herinneringen voor identiteitsdocumenten. Daarna koop je eenmalig, geen abonnement.' },
    ],
    chooseTitle: 'Kies je pagina',
    familyCard: { h: 'Anansi voor gezinnen', p: 'Alle paspoorten van je gezin, klaar aan de balie.' },
    travellerCard: { h: 'Anansi voor reizigers', p: 'Telefoon kwijt? Je documenten niet.' },
  },
};

// ---------------------------------------------------------------- landing pages
// Shared form copy per language (concept: "Wachtlijstformulier").
export const form = {
  en: {
    title: 'Let me know when Anansi is here.',
    sub: 'I will send an email as soon as the app is in the App Store. If you like, you test first.',
    email: 'Email address',
    iphone: 'Do you have an iPhone?',
    yes: 'Yes',
    no: 'No',
    noNote: 'Anansi is for iPhone only for now.',
    fit: 'What suits you?',
    family: 'Family',
    traveller: 'Traveller',
    beta: 'I would like to be a beta tester',
    submit: 'Put me on the list',
    privacy: 'I use your email address only to email you about Anansi: a message when the app is here and, if you tick the box, a question whether you want to test. I share it with nobody and do not sell it. You unsubscribe with one click at the bottom of every email and I delete your data on request.',
    responsible: 'Responsible:',
    privacyPage: 'Privacy policy',
  },
  de: {
    title: 'Sag mir Bescheid, wenn Anansi da ist.',
    sub: 'Ich schicke eine E-Mail, sobald die App im App Store ist. Wer möchte, testet vorher mit.',
    email: 'E-Mail-Adresse',
    iphone: 'Hast du ein iPhone?',
    yes: 'Ja',
    no: 'Nein',
    noNote: 'Anansi gibt es vorerst nur für das iPhone.',
    fit: 'Was passt zu dir?',
    family: 'Familie',
    traveller: 'Reisende',
    beta: 'Ich möchte Betatester sein',
    submit: 'Auf die Liste setzen',
    privacy: 'Ich verwende deine E-Mail-Adresse nur, um dir über Anansi zu schreiben: eine Nachricht, wenn die App da ist, und, wenn du das Feld ankreuzt, eine Frage, ob du testen möchtest. Ich gebe sie an niemanden weiter und verkaufe sie nicht. Du meldest dich mit einem Klick am Ende jeder E-Mail ab, und ich lösche deine Daten auf Wunsch.',
    responsible: 'Verantwortlich:',
    privacyPage: 'Datenschutzerklärung',
  },
  nl: {
    title: 'Laat het me weten als Anansi er is.',
    sub: 'Ik stuur een mail zodra de app in de App Store staat. Wie wil, test eerst mee.',
    email: 'E-mailadres',
    iphone: 'Heb je een iPhone?',
    yes: 'Ja',
    no: 'Nee',
    noNote: 'Anansi is voorlopig alleen voor iPhone.',
    fit: 'Wat past bij jou?',
    family: 'Gezin',
    traveller: 'Reiziger',
    beta: 'Ik wil bètatester zijn',
    submit: 'Zet me op de lijst',
    privacy: 'Je e-mailadres gebruik ik alleen om je over Anansi te mailen: een bericht als de app er is en, als je dat aanvinkt, een vraag of je wilt testen. Ik deel het met niemand en verkoop het niet. Je meldt je met één klik af onderaan elke mail en ik verwijder je gegevens op verzoek.',
    responsible: 'Verantwoordelijke:',
    privacyPage: 'Privacyverklaring',
  },
};

export const landing = {
  family: {
    en: {
      title: 'Anansi for families: all your family\'s passports, ready at the desk',
      h1: 'All your family\'s passports, ready at the desk.', // tr (concept NL; store EN screenshot headline differs)
      sub: 'Anansi keeps the travel documents of all of you on your iPhone. Encrypted, only on your phone, and available without internet.', // tr
      blocks: [
        { h: 'Everything of one family member together', p: 'Give a document to a family member, for example "Noor", and her name appears by itself under People. After that everything of Noor sits together, while each document simply stays in its own folder. Anansi warns you 180, 30 and 7 days before a passport or ID card expires, in the free version too.' },
        { h: 'Share with your partner, without a server', p: 'With Anansi Family you link up to six phones. You choose per document, folder or trip what is shared. What you do not choose stays yours. Updates travel as an encrypted file from phone to phone, without a server of ours in between.', flag: 'two_iphone_test' },
        { h: 'At the desk, even without internet', p: 'One screen with the documents of the trip. At the check-in desk or the border you do not have to search your camera roll or your mail.' },
        { h: 'Lost your phone?', p: 'An encrypted backup and your 24-word recovery phrase bring everything back on a new phone. Also free.', flagOff: 'two_iphone_test' }, // store text, used only to fill the page while sharing is switched off
      ],
      note: 'One trip with up to four countries is free. More trips or countries you buy once, without a subscription.',
      copyNote: 'A copy in Anansi does not replace your passport or other original documents.',
      faqTitle: 'Questions',
      faq: ['lost', 'consent', { id: 'shared', flag: 'two_iphone_test' }, { id: 'data', flagOff: 'two_iphone_test' }],
      shots: [['family-1', 'All the family\'s passports in one place'], ['family-3', 'Know in time when an ID card expires'], ['family-4', 'At the desk: everything on one screen']], // store alts
    },
    de: {
      title: 'Anansi für Familien: alle Pässe der Familie, bereit am Schalter',
      h1: 'Alle Pässe deiner Familie, bereit am Schalter.', // tr
      sub: 'Anansi bewahrt die Reisedokumente von euch allen auf deinem iPhone auf. Verschlüsselt, nur auf deinem Handy und auch ohne Internet zu öffnen.', // tr
      blocks: [
        { h: 'Alles von einem Familienmitglied beisammen', p: 'Gib ein Dokument einem Familienmitglied, zum Beispiel "Noor", und ihr Name erscheint von selbst unter Personen. Danach steht alles von Noor beisammen, während jedes Dokument ganz normal in seinem eigenen Ordner bleibt. Anansi warnt dich 180, 30 und 7 Tage, bevor ein Reisepass oder Ausweis abläuft, auch in der kostenlosen Version.' },
        { h: 'Mit deinem Partner teilen, ohne Server', p: 'Mit Anansi Familie verbindest du bis zu sechs Handys. Du wählst pro Dokument, Ordner oder Reise, was geteilt wird. Was du nicht wählst, bleibt bei dir. Die Updates reisen als verschlüsselte Datei von Handy zu Handy, ohne einen Server von uns dazwischen.', flag: 'two_iphone_test' },
        { h: 'Am Schalter, auch ohne Internet', p: 'Ein Bildschirm mit den Dokumenten der Reise. Am Check-in-Schalter oder an der Grenze musst du nicht in deiner Fotomediathek oder deinen E-Mails suchen.' },
        { h: 'Handy verloren?', p: 'Mit einem verschlüsselten Backup und deinen 24 Wörtern stellst du alles auf einem neuen Handy wieder her. Auch das ist kostenlos.', flagOff: 'two_iphone_test' },
      ],
      note: 'Eine Reise mit bis zu vier Ländern ist kostenlos. Mehr Reisen oder Länder kaufst du einmal, ohne Abo.',
      copyNote: 'Eine Kopie in Anansi ersetzt nicht deinen Reisepass oder andere Originaldokumente.',
      faqTitle: 'Fragen',
      faq: ['lost', 'consent', { id: 'shared', flag: 'two_iphone_test' }, { id: 'data', flagOff: 'two_iphone_test' }],
      shots: [['family-1', 'Alle Pässe der Familie an einem Ort'], ['family-3', 'Ausweis läuft ab? Du weißt es vorher'], ['family-4', 'Am Schalter: alles auf einem Bildschirm']],
    },
    nl: {
      title: 'Anansi voor gezinnen: alle paspoorten van je gezin, klaar aan de balie',
      h1: 'Alle paspoorten van je gezin, klaar aan de balie.',
      sub: 'Anansi bewaart de reisdocumenten van jullie allemaal op je iPhone. Versleuteld, alleen op je telefoon en ook te openen zonder internet.',
      blocks: [
        { h: 'Alles van een gezinslid bij elkaar', p: 'Geef een document aan een gezinslid, bijvoorbeeld "Noor", en onder Mensen verschijnt haar naam vanzelf. Daarna staat alles van Noor bij elkaar, terwijl elk document gewoon in zijn eigen map blijft. Anansi waarschuwt 180, 30 en 7 dagen voordat een paspoort of identiteitskaart verloopt, ook in de gratis versie.' },
        { h: 'Delen met je partner, zonder server', p: 'Met Anansi Gezin koppel je tot zes telefoons. Jij kiest per document, map of reis wat gedeeld wordt. Wat je niet kiest blijft van jou. De updates reizen als versleuteld bestand van telefoon naar telefoon, zonder tussenkomst van een server van ons.', flag: 'two_iphone_test' },
        { h: 'Aan de balie, ook zonder internet', p: 'Eén scherm met de documenten van de reis. Bij de incheckbalie of de grens hoef je niet te zoeken in je fotorol of je mail.' },
        { h: 'Telefoon kwijt?', p: 'Met een versleutelde back-up en je herstelzin van 24 woorden zet je alles terug op een nieuwe telefoon. Ook dat is gratis.', flagOff: 'two_iphone_test' },
      ],
      note: 'Eén reis met maximaal vier landen is gratis. Meer reizen of landen koop je eenmalig, zonder abonnement.',
      copyNote: 'Een kopie in Anansi vervangt je paspoort of andere originele documenten niet.',
      faqTitle: 'Vragen',
      faq: ['lost', 'consent', { id: 'shared', flag: 'two_iphone_test' }, { id: 'data', flagOff: 'two_iphone_test' }],
      shots: [['family-1', 'Alle paspoorten van je gezin op één plek'], ['family-3', 'Weet op tijd dat een ID-kaart verloopt'], ['family-4', 'Aan de balie: alles op één scherm']],
    },
  },
  traveller: {
    en: {
      title: 'Anansi for travellers: lost your phone? Not your documents',
      h1: 'Lost your phone? Not your documents.', // store
      sub: 'Passport, visa, tickets and insurance, encrypted on your iPhone. You restore everything with 24 words on a new phone.', // tr
      blocks: [
        { h: 'A safety net you set up yourself', p: 'You make an encrypted backup and write down a recovery phrase of 24 words. With those two you put the vault back on a new phone. If you like, you can split the recovery phrase among a few people you trust: with two cards out of three (or three out of five), recovery also works when you cannot do it yourself.' },
        { h: 'It just works without wifi', p: 'The documents of your trip are on your phone and open without internet. "At the desk" puts everything on one screen for the desk or the border. A countdown shows how many days are left until you leave.' },
        { h: 'Your documents stay yours', p: 'No account, and no email address needed to use the app. What you store is encrypted on your own phone and opens with Face ID or your passcode.' },
      ],
      note: 'One trip with up to four countries is free. If you travel through more countries or want to keep more trips, you buy Anansi once, without a subscription.',
      copyNote: 'A copy in Anansi does not replace your passport or other original documents.',
      faqTitle: 'Questions',
      faq: ['lost', 'free', 'data'],
      shots: [['self-1', 'Lost your phone? Not your documents.'], ['self-2', 'Works on the plane, without wifi'], ['self-3', 'Restore it all with your recovery phrase'], ['self-4', 'At the desk, with your trip countdown']],
    },
    de: {
      title: 'Anansi für Reisende: Handy weg? Deine Dokumente nicht',
      h1: 'Handy weg? Deine Dokumente nicht.', // store
      sub: 'Reisepass, Visum, Tickets und Versicherung, verschlüsselt auf deinem iPhone. Mit 24 Wörtern stellst du alles auf einem neuen Handy wieder her.', // tr
      blocks: [
        { h: 'Ein Sicherheitsnetz, das du selbst einrichtest', p: 'Du erstellst ein verschlüsseltes Backup und schreibst eine Wiederherstellungsphrase aus 24 Wörtern auf. Mit diesen beiden stellst du den Tresor auf einem neuen Handy wieder her. Wer möchte, verteilt die Wiederherstellungsphrase auf ein paar Menschen, denen du vertraust: Mit zwei von drei Karten (oder drei von fünf) gelingt die Wiederherstellung auch dann, wenn du es selbst nicht kannst.' },
        { h: 'Ohne WLAN funktioniert es einfach', p: 'Die Dokumente deiner Reise liegen auf deinem Handy und öffnen sich ohne Internet. "Am Schalter" zeigt alles auf einem Bildschirm, für den Schalter oder die Grenze. Ein Countdown zeigt, wie viele Tage es noch bis zur Abreise sind.' },
        { h: 'Deine Dokumente bleiben deine', p: 'Kein Konto, und du brauchst keine E-Mail-Adresse, um die App zu nutzen. Was du speicherst, liegt verschlüsselt auf deinem eigenen Handy und öffnet sich mit Face ID oder deinem Code.' },
      ],
      note: 'Eine Reise mit bis zu vier Ländern ist kostenlos. Reist du durch mehr Länder oder willst du mehr Reisen aufbewahren, kaufst du Anansi einmal, ohne Abo.',
      copyNote: 'Eine Kopie in Anansi ersetzt nicht deinen Reisepass oder andere Originaldokumente.',
      faqTitle: 'Fragen',
      faq: ['lost', 'free', 'data'],
      shots: [['self-1', 'Handy weg? Deine Dokumente nicht.'], ['self-2', 'Funktioniert im Flugzeug, ohne WLAN'], ['self-3', 'Alles zurück mit deinen 24 Wörtern'], ['self-4', 'Am Schalter, mit Countdown zur Reise']],
    },
    nl: {
      title: 'Anansi voor reizigers: telefoon kwijt? Je documenten niet',
      h1: 'Telefoon kwijt? Je documenten niet.',
      sub: 'Paspoort, visum, tickets en verzekering, versleuteld op je iPhone. Je herstelt alles met 24 woorden op een nieuwe telefoon.',
      blocks: [
        { h: 'Een vangnet dat je zelf instelt', p: 'Je maakt een versleutelde back-up en schrijft een herstelzin van 24 woorden op. Met die twee zet je de kluis terug op een nieuwe telefoon. Wie wil, verdeelt de herstelzin over een paar mensen die jij vertrouwt: met twee kaarten van drie (of drie van vijf) lukt herstel ook als jij het zelf niet kunt.' },
        { h: 'Zonder wifi werkt het gewoon', p: 'De documenten van je reis staan op je telefoon en openen zonder internet. "Aan de balie" zet alles op één scherm voor de balie of de grens. Een aftelling laat zien hoeveel dagen het nog duurt tot je vertrek.' },
        { h: 'Jouw documenten blijven van jou', p: 'Geen account, geen e-mailadres nodig om de app te gebruiken. Wat je bewaart staat versleuteld op je eigen telefoon en opent met Face ID of je toegangscode.' },
      ],
      note: 'Eén reis met maximaal vier landen is gratis. Reis je langs meer landen of wil je meer reizen bewaren, dan koop je Anansi eenmalig, zonder abonnement.',
      copyNote: 'Een kopie in Anansi vervangt je paspoort of andere originele documenten niet.',
      faqTitle: 'Vragen',
      faq: ['lost', 'free', 'data'],
      shots: [['self-1', 'Telefoon kwijt? Je documenten niet.'], ['self-2', 'Werkt in het vliegtuig, zonder wifi'], ['self-3', 'Herstel alles met je herstelzin'], ['self-4', 'Aan de balie, met je reisaftelling']],
    },
  },
};

// ---------------------------------------------------------------- support
// Answers follow faq.md. Sentences marked [NM] (network traffic) and prices are left out.
// Block types: ['p', text] | ['ol', [text...]] | ['ul', [text...]] | items with flag are optional.
export const support = {
  en: {
    title: 'Support',
    h1: 'Support',
    sub: 'Answers to common questions.',
    contactIntro: 'For anything else, write to us:',
    faq: {
      lost: {
        q: 'What if I lose my phone?',
        a: [
          ['p', 'Then you put everything back on a new iPhone, if you did two things beforehand. Both are free.'],
          ['ol', [
            '**You made a backup.** That is an encrypted file that you keep yourself in a place outside your phone, for example in Files or in an email to yourself. Anansi makes no copy outside your phone itself.',
            '**You kept your recovery phrase.** That is 24 words that you write down and keep on paper. Without the recovery phrase (or enough cards from trusted people, see below) the backup file cannot be opened.',
          ]],
          ['p', 'On the new phone you install Anansi, choose "I already have a backup", select the file and type the 24 words. Then everything is back.'],
          ['p', '**Trusted people.** You can also split your recovery phrase among people you trust. You make three cards of which two are enough, or five cards of which three are enough. A card itself also consists of 24 words. No single card opens the vault alone. This way someone else can help you if you lose your recovery phrase.'],
          ['p', '**What is not possible.** There is no back door. Anansi has no account and we store nothing of yours. Without a backup and without recovery phrase or cards nobody can bring your documents back, we cannot either. A backup contains the documents from the moment you made it. Make a new one after big changes, especially before a trip.'],
          ['p', 'Your original documents, like your passport, you always replace with the issuer. Anansi is a copy.'],
        ],
      },
      data: {
        q: 'What does Anansi do with my data?',
        a: [
          ['p', 'Your documents are stored encrypted on your own phone (AES-256). They open with Face ID or your passcode. There is no account and you do not give an email address to use the app. Anansi contains no analytics and no advertising components.'],
          ['privacy'],
        ],
      },
      free: {
        q: 'What is free and what is not?',
        a: [
          ['p', '**Free**'],
          ['ul', [
            'One trip in total, with up to four countries. An archived trip counts too.',
            'Unlimited documents.',
            'Reminders for your passport and ID card (180, 30 and 7 days ahead).',
            'Backup, restore and the recovery phrase, also for trusted people.',
          ]],
          ['p', '**Paid, one time, no subscription.** Anansi Unlimited gives as many trips and countries as you like, reminders for all kinds of documents and PDF export.'],
          ['p', 'If you add a fifth country to your free trip, or want to make a second trip, the purchase opens. A free trip that you do not change for six months can still be viewed but no longer added to. Whoever buys a plan can add to such a trip again.'],
          ['p', 'You see the price in the App Store before you buy. Buying works through Apple: you pay once and can restore an earlier purchase in the app ("Restore purchase").'],
        ],
      },
      desk: {
        q: 'What is "At the desk"?',
        a: [['p', 'One screen with the documents of your trip, for the check-in desk or the border. You open it without internet, after you have unlocked the vault with Face ID or your passcode.']],
      },
      consent: {
        q: 'What about the consent form for travelling with children?',
        a: [
          ['p', 'A parent who travels alone with a child, or a child who travels with someone else, can be asked at the border for written permission from the parent or parents with authority. In the Netherlands there is an official form, one per child. It is not legally required, but it is recommended. The rules differ per country: look at the entry requirements of your destination.'],
          ['p', 'The official form and the explanation are on rijksoverheid.nl (the Dutch government), under travelling with children. Anansi has no form of its own. The help section in the app points to this form. You can keep the completed form as a document in your child\'s folder.'],
          ['p', 'A copy on your phone does not replace the original. Print or keep what the destination or the carrier requires, and check that before you leave.'],
        ],
      },
      valid: {
        q: 'Are my documents in Anansi valid as a travel document?',
        a: [['p', 'No. A photo or copy is an aid. For travelling you need your original passport, visa or other requirements of the destination and the carrier. Anansi helps you find them and show them.']],
      },
      tickets: {
        q: 'Do all my tickets work in Anansi?',
        a: [['p', 'A ticket is kept as a file (PDF). Tickets with a fixed QR code or barcode you can show from Anansi just like from paper: most PDF tickets, boarding passes and train tickets. Some sellers use a code that changes every few seconds in their own app. A saved copy of such a ticket is refused at the entrance. Keep that ticket in the seller\'s app. A ticket in Anansi does not change along if the carrier changes the gate or the time.']],
      },
      faceid: {
        q: 'Do I need Face ID?',
        a: [['p', 'No. If your iPhone has no Face ID, the app opens with Touch ID or your passcode. Without a passcode on your phone the vault does not open.']],
      },
      shared: {
        q: 'What can I not get back after sharing?',
        a: [['p', 'A screenshot or photo of a shared document cannot be taken back, and neither can a document someone forwarded.']],
      },
    },
    order: ['lost', 'data', 'free', 'consent', { id: 'shared', flag: 'two_iphone_test' }, 'valid', 'tickets', 'faceid'],
  },
  de: {
    title: 'Support',
    h1: 'Support',
    sub: 'Antworten auf häufige Fragen.',
    contactIntro: 'Für alles andere schreib uns:',
    faq: {
      lost: {
        q: 'Was ist, wenn ich mein Handy verliere?',
        a: [
          ['p', 'Dann stellst du alles auf einem neuen iPhone wieder her, wenn du vorher zwei Dinge getan hast. Beides ist kostenlos.'],
          ['ol', [
            '**Du hast ein Backup erstellt.** Das ist eine verschlüsselte Datei, die du selbst an einem Ort außerhalb deines Handys aufbewahrst, zum Beispiel in Dateien oder in einer E-Mail an dich selbst. Anansi legt selbst keine Kopie außerhalb deines Handys an.',
            '**Du hast deine Wiederherstellungsphrase aufbewahrt.** Das sind 24 Wörter, die du aufschreibst und auf Papier aufbewahrst. Ohne die Wiederherstellungsphrase (oder genug Karten von vertrauten Personen, siehe unten) lässt sich die Backup-Datei nicht öffnen.',
          ]],
          ['p', 'Auf dem neuen Handy installierst du Anansi, wählst "Ich habe schon ein Backup", wählst die Datei aus und tippst die 24 Wörter ein. Danach ist alles wieder da.'],
          ['p', '**Vertraute Personen.** Du kannst deine Wiederherstellungsphrase auch auf Menschen verteilen, denen du vertraust. Du erstellst drei Karten, von denen zwei genügen, oder fünf Karten, von denen drei genügen. Eine Karte besteht ebenfalls aus 24 Wörtern. Keine einzelne Karte öffnet den Tresor allein. So kann dir jemand anderes helfen, wenn du deine Wiederherstellungsphrase verloren hast.'],
          ['p', '**Was nicht geht.** Es gibt keine Hintertür. Anansi hat kein Konto, und wir speichern nichts von dir. Ohne Backup und ohne Wiederherstellungsphrase oder Karten kann niemand deine Dokumente zurückholen, auch wir nicht. Ein Backup enthält die Dokumente von dem Moment, in dem du es erstellt hast. Erstelle nach größeren Änderungen ein neues, vor allem vor einer Reise.'],
          ['p', 'Deine Originaldokumente, zum Beispiel deinen Reisepass, ersetzt du immer bei der ausstellenden Stelle. Anansi ist eine Kopie.'],
        ],
      },
      data: {
        q: 'Was macht Anansi mit meinen Daten?',
        a: [
          ['p', 'Deine Dokumente liegen verschlüsselt (AES-256) auf deinem eigenen Handy. Sie öffnen sich mit Face ID oder deinem Code. Es gibt kein Konto, und du gibst keine E-Mail-Adresse an, um die App zu nutzen. Anansi enthält keine Analyse- und keine Werbebausteine.'],
          ['privacy'],
        ],
      },
      free: {
        q: 'Was ist kostenlos und was nicht?',
        a: [
          ['p', '**Kostenlos**'],
          ['ul', [
            'Eine Reise insgesamt, mit bis zu vier Ländern. Eine archivierte Reise zählt mit.',
            'Unbegrenzt Dokumente.',
            'Erinnerungen für deinen Reisepass und Personalausweis (180, 30 und 7 Tage vorher).',
            'Backup, Wiederherstellung und die Wiederherstellungsphrase, auch für vertraute Personen.',
          ]],
          ['p', '**Bezahlt, einmalig, ohne Abo.** Anansi Unbegrenzt bietet so viele Reisen und Länder, wie du willst, Erinnerungen für alle Arten von Dokumenten und PDF-Export.'],
          ['p', 'Fügst du deiner kostenlosen Reise ein fünftes Land hinzu oder willst du eine zweite Reise anlegen, öffnet sich der Kauf. Eine kostenlose Reise, die du sechs Monate nicht änderst, kannst du weiter ansehen, aber nicht mehr ergänzen. Wer einen Plan kauft, kann eine solche Reise wieder ergänzen.'],
          ['p', 'Den Preis siehst du im App Store, bevor du kaufst. Der Kauf läuft über Apple: Du zahlst einmal und kannst einen früheren Kauf in der App wiederherstellen ("Kauf wiederherstellen").'],
        ],
      },
      desk: {
        q: 'Was ist "Am Schalter"?',
        a: [['p', 'Ein Bildschirm mit den Dokumenten deiner Reise, für den Check-in-Schalter oder die Grenze. Du öffnest ihn ohne Internet, nachdem du den Tresor mit Face ID oder deinem Code entsperrt hast.']],
      },
      consent: {
        q: 'Wie ist das mit der Einverständniserklärung für Reisen mit Kindern?',
        a: [
          ['p', 'Ein Elternteil, das allein mit einem Kind reist, oder ein Kind, das mit jemand anderem reist, kann an der Grenze nach einer schriftlichen Erlaubnis des Elternteils oder der Eltern mit Sorgerecht gefragt werden. In den Niederlanden gibt es ein offizielles Formular, eines pro Kind. Es ist gesetzlich nicht vorgeschrieben, wird aber empfohlen. Die Regeln unterscheiden sich je nach Land: Schau in die Einreisebestimmungen deines Reiseziels.'],
          ['p', 'Das offizielle Formular und die Erklärung findest du auf rijksoverheid.nl (der niederländischen Regierung), unter Reisen mit Kindern. Anansi hat kein eigenes Formular. Der Hilfebereich in der App weist auf dieses Formular hin. Das ausgefüllte Formular kannst du als Dokument im Ordner deines Kindes aufbewahren.'],
          ['p', 'Eine Kopie auf deinem Handy ersetzt das Original nicht. Drucke aus oder bewahre auf, was das Reiseziel oder die Fluggesellschaft verlangt, und prüfe das vor der Abreise.'],
        ],
      },
      valid: {
        q: 'Sind meine Dokumente in Anansi als Reisedokument gültig?',
        a: [['p', 'Nein. Ein Foto oder eine Kopie ist ein Hilfsmittel. Zum Reisen brauchst du deinen originalen Reisepass, dein Visum oder andere Anforderungen des Reiseziels und der Fluggesellschaft. Anansi hilft dir, sie zu finden und vorzuzeigen.']],
      },
      tickets: {
        q: 'Funktionieren alle meine Tickets in Anansi?',
        a: [['p', 'Ein Ticket wird als Datei (PDF) aufbewahrt. Tickets mit einem festen QR-Code oder Strichcode kannst du aus Anansi genauso vorzeigen wie von Papier: die meisten PDF-Tickets, Bordkarten und Bahntickets. Manche Verkäufer verwenden in ihrer eigenen App einen Code, der sich alle paar Sekunden ändert. Eine gespeicherte Kopie eines solchen Tickets wird am Eingang abgelehnt. Behalte dieses Ticket in der App des Verkäufers. Ein Ticket in Anansi ändert sich nicht mit, wenn die Fluggesellschaft das Gate oder die Zeit ändert.']],
      },
      faceid: {
        q: 'Brauche ich Face ID?',
        a: [['p', 'Nein. Hat dein iPhone kein Face ID, öffnet sich die App mit Touch ID oder deinem Code. Ohne Code auf deinem Handy öffnet sich der Tresor nicht.']],
      },
      shared: {
        q: 'Was kann ich nach dem Teilen nicht mehr zurückholen?',
        a: [['p', 'Einen Screenshot oder ein Foto eines geteilten Dokuments kann niemand zurückholen, ebenso wenig ein Dokument, das jemand weitergeleitet hat.']],
      },
    },
    order: ['lost', 'data', 'free', 'consent', { id: 'shared', flag: 'two_iphone_test' }, 'valid', 'tickets', 'faceid'],
  },
  nl: {
    title: 'Support',
    h1: 'Support',
    sub: 'Antwoorden op veelgestelde vragen.',
    contactIntro: 'Voor al het andere kun je ons mailen:',
    faq: {
      lost: {
        q: 'Wat als ik mijn telefoon verlies?',
        a: [
          ['p', 'Dan zet je alles terug op een nieuwe iPhone, als je vooraf twee dingen hebt gedaan. Beide zijn gratis.'],
          ['ol', [
            '**Je hebt een back-up gemaakt.** Dat is een versleuteld bestand dat je zelf bewaart op een plek buiten je telefoon, bijvoorbeeld in Bestanden of in een mail aan jezelf. Anansi maakt zelf geen kopie buiten je telefoon.',
            '**Je hebt je herstelzin bewaard.** Dat zijn 24 woorden die je opschrijft en op papier bewaart. Zonder de herstelzin (of genoeg kaarten van vertrouwde personen, zie hieronder) is het back-upbestand niet te openen.',
          ]],
          ['p', 'Op de nieuwe telefoon installeer je Anansi, kies je "Ik heb al een back-up", selecteer je het bestand en typ je de 24 woorden. Daarna staat alles er weer.'],
          ['p', '**Vertrouwde personen.** Je kunt je herstelzin ook verdelen over mensen die je vertrouwt. Je maakt drie kaarten waarvan er twee genoeg zijn, of vijf kaarten waarvan er drie genoeg zijn. Een kaart bestaat zelf ook uit 24 woorden. Geen enkele kaart opent de kluis alleen. Zo kan iemand anders je helpen als jij je herstelzin kwijt bent.'],
          ['p', '**Wat niet kan.** Er is geen achterdeur. Anansi heeft geen account en wij bewaren niets van je. Zonder back-up en zonder herstelzin of kaarten kan niemand je documenten terughalen, wij ook niet. Een back-up bevat de documenten van het moment waarop je hem maakte. Maak er na grote wijzigingen een nieuwe, vooral vóór een reis.'],
          ['p', 'Je originele documenten, zoals je paspoort, vervang je altijd bij de uitgever. Anansi is een kopie.'],
        ],
      },
      data: {
        q: 'Wat doet Anansi met mijn gegevens?',
        a: [
          ['p', 'Je documenten staan versleuteld op je eigen telefoon (AES-256). Ze openen met Face ID of je toegangscode. Er is geen account en je geeft geen e-mailadres op om de app te gebruiken. Anansi bevat geen analytics en geen advertentie-onderdelen.'],
          ['privacy'],
        ],
      },
      free: {
        q: 'Wat is gratis en wat niet?',
        a: [
          ['p', '**Gratis**'],
          ['ul', [
            'Eén reis in totaal, met maximaal vier landen. Een gearchiveerde reis telt mee.',
            'Onbeperkt documenten.',
            'Herinneringen voor je paspoort en identiteitskaart (180, 30 en 7 dagen vooraf).',
            'Back-up, herstellen en de herstelzin, ook voor vertrouwde personen.',
          ]],
          ['p', '**Betaald, eenmalig, zonder abonnement.** Anansi Onbeperkt: zoveel reizen en landen als je wilt, herinneringen voor alle soorten documenten, pdf-export.'],
          ['p', 'Voeg je een vijfde land toe aan je gratis reis, of wil je een tweede reis maken, dan opent de aankoop. Een gratis reis die je zes maanden niet aanpast, kun je blijven bekijken maar niet meer aanvullen. Wie een plan koopt, kan zo\'n reis weer aanvullen.'],
          ['p', 'De prijs zie je in de App Store voordat je koopt. Kopen werkt via Apple: je betaalt één keer en kunt een eerdere aankoop herstellen in de app ("Aankoop herstellen").'],
        ],
      },
      desk: {
        q: 'Wat is "Aan de balie"?',
        a: [['p', 'Eén scherm met de documenten van je reis, voor de incheckbalie of de grens. Je opent het zonder internet, nadat je de kluis hebt ontgrendeld met Face ID of je toegangscode.']],
      },
      consent: {
        q: 'Hoe zit het met het toestemmingsformulier voor reizen met kinderen?',
        a: [
          ['p', 'Een ouder die alleen met een kind reist, of een kind dat met iemand anders reist, kan bij de grens gevraagd worden om schriftelijke toestemming van de ouder of ouders met gezag. In Nederland is er een officieel formulier, één per kind. Het is niet wettelijk verplicht, maar wordt aanbevolen. De regels verschillen per land: kijk bij de toelatingseisen van je bestemming.'],
          ['p', 'Het officiële formulier en de uitleg staan op rijksoverheid.nl, onder reizen met kinderen. Anansi heeft zelf geen formulier. De helpsectie in de app wijst naar dit formulier. Je kunt het ingevulde formulier als document bewaren in de map van je kind.'],
          ['p', 'Een kopie op je telefoon vervangt het origineel niet. Print of bewaar wat de bestemming of de maatschappij eist, en controleer dat voor vertrek.'],
        ],
      },
      valid: {
        q: 'Zijn mijn documenten in Anansi geldig als reisdocument?',
        a: [['p', 'Nee. Een foto of kopie is een hulpmiddel. Voor reizen heb je je originele paspoort, visum of andere eisen van de bestemming en de maatschappij nodig. Anansi helpt je ze te vinden en te laten zien.']],
      },
      tickets: {
        q: 'Werken al mijn tickets in Anansi?',
        a: [['p', 'Een ticket bewaar je als bestand (pdf). Tickets met een vaste QR-code of streepjescode laat je vanuit Anansi zien net als van papier: de meeste pdf-tickets, instapkaarten en treinkaartjes. Sommige verkopers gebruiken een code die elke paar seconden verandert in hun eigen app. Een bewaarde kopie van zo\'n ticket wordt bij de ingang geweigerd. Houd dat ticket in de app van de verkoper. Een ticket in Anansi verandert niet mee als de vervoerder de gate of de tijd wijzigt.']],
      },
      faceid: {
        q: 'Heb ik Face ID nodig?',
        a: [['p', 'Nee. Heeft je iPhone geen Face ID, dan opent de app met Touch ID of je toegangscode. Zonder toegangscode op je telefoon opent de kluis niet.']],
      },
      shared: {
        q: 'Wat kan ik na het delen niet meer terughalen?',
        a: [['p', 'Een schermafbeelding of foto van een gedeeld document kunnen we niet terughalen, en een document dat iemand heeft doorgestuurd ook niet.']],
      },
    },
    order: ['lost', 'data', 'free', 'consent', { id: 'shared', flag: 'two_iphone_test' }, 'valid', 'tickets', 'faceid'],
  },
};

// Keys whose English/German text was translated for the site (printed for review).
export const translatedForReview = [
  'home.en.lede', 'home.de.lede', 'home.de.features (free and buy once)',
  'landing.family.en.h1', 'landing.family.en.sub', 'landing.family.de.h1', 'landing.family.de.sub', 'landing.family.de.blocks',
  'landing.traveller.en.sub', 'landing.traveller.en.blocks', 'landing.traveller.de.sub', 'landing.traveller.de.blocks',
  'landing.family.en.blocks', 'landing.*.note / copyNote', 'form.en, form.de (waitlist)',
  'support.en and support.de (all answers, translated from faq.md)',
];
