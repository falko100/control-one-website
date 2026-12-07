// Inhoud per normpagina. Eén sjabloon (zelfde klantreis als de homepage), per norm
// alleen de teksten en voorbeelden. Nieuwe norm = hier een blok erbij.
//
// Feiten uit de portal (admin-MCP, 4 december 2026):
// coachstappen 9001 = 38, 27001 = 33, 14001 = 32, NEN 7510 = 36, NIS2 = 33, 42001 = 33,
// 45001 = 4 voorlopige stappen. Templates per norm staan in normTemplates.json
// (9001 = 37, 27001 = 126, 14001 = 26, NEN 7510 = 132, NIS2 = 96, 42001 = 40, 45001 = 0).
// Tijden bij coachstappen alleen waar de coach ze noemt (9001 en 27001).
// Gecorrigeerd na de feitencheck: geen "geen creditcard", ISO-expert = 5 uur chat,
// jaarlijkse taken = interne audit, directiebeoordeling en leveranciers.

const expert = { titel: 'ISO-expert in de chat', tekst: 'Vastgelopen? Je krijgt 5 uur chat met een ISO-expert. Een mens, geen chatbot.', chip: '5 uur inbegrepen' };
const takenItem = { titel: 'Taken en deadlines', tekst: 'Interne audit, directiebeoordeling en leveranciersbeoordeling staan elk jaar klaar als taak.', chip: 'Bewaakt' };
const verbeterItem = { titel: 'Verbeteracties', tekst: 'Klachten, fouten en verbeteringen op één plek, met een verantwoordelijke.', chip: 'Met opvolging' };
const jaarlijks = { tekst: 'Interne audit, directiebeoordeling en leveranciersbeoordeling komen elk jaar terug. Het platform zet ze voor je klaar.' };
const faqKosten = (naam: string) => [`Wat kost ${naam} met Control One?`, 'Abonnementen starten bij € 149 per maand, of € 134 per maand bij jaarbetaling, exclusief btw. De coach, alle templates en 5 uur chat met een ISO-expert zijn inbegrepen. Een audit betaal je apart aan de certificerende instelling.'];
const faqAdviseur = ['Heb ik een adviseur nodig?', 'Meestal niet. De coach, de vooringevulde templates en de ISO-expert in de chat zijn bedoeld om het zelf te kunnen. Wil je het toch samen doen, dan helpen onze eigen consultants je verder.'];
const faqDocumenten = ['Kan ik mijn bestaande documenten meenemen?', 'Ja. Heb je al beleid of procedures, dan upload je die en gebruik je de coach om te zien wat er nog ontbreekt.'];
const portalBasis = ['Nulmeting: zie direct waar je staat', 'Interne audits plannen en vastleggen', 'Directiebeoordeling voorbereiden', 'Verbeteracties met een verantwoordelijke', 'Leveranciers beoordelen en volgen', 'Documenten met versies en een herzieningsmoment', 'Taken en deadlines', 'Dashboard met je voortgang', 'Kennisbank', '5 uur chat met een ISO-expert'];
const certificeerder = ['Wie geeft het certificaat af?', 'Een onafhankelijke, geaccrediteerde certificerende instelling. De coach helpt je er een te kiezen, en zorgt dat je goed voorbereid de audit in gaat.'];
const herkenningKop = (naam: string, wie = 'bedrijven') => ({ kicker: 'Herkenbaar?', kop1: `${naam} hoeft niet`, kop2: 'ingewikkeld te zijn.', intro: `Met deze vragen beginnen de meeste ${wie}. Zo lost Control One ze op.` });
const pakketKop = (naam: string) => ({ kop1: `Speciaal voor ${naam}.`, kop2: 'Dit zit erin.', intro: `Geen losse tools of sjablonen bij elkaar zoeken. Alles wat je voor ${naam} nodig hebt, zit in één abonnement.` });
const auditMetHandleiding = { titel: 'Interne audit', tekst: 'Plan je interne audit en leg bevindingen vast. Met een handleiding voor de auditor.', chip: 'Met handleiding' };

export const normpaginas: Record<string, any> = {
  '9001': {
    slug: 'iso-9001', naam: 'ISO 9001', quickscanKey: '9001',
    tijdlijnSysteem: 'Kwaliteitssysteem opzetten',
    bento: {"stappen": 38, "doel": "certificaat", "tplKop": "37 templates, vooringevuld", "tplSub": "Handboek, beleid en procedures, klaar om aan te passen.", "tplHead": "Templates &middot; 37 documenten", "docs": [["ISO 9001 Handboek", "Handboek", "Het kwaliteitshandboek, gebaseerd op ISO 9001:2026.", "Vooringevuld"], ["Kwaliteitsbeleid", "Beleid", "Met plekken om je eigen doelen in te vullen.", "Vooringevuld"], ["Procesbeschrijving", "Sjabloon", "Maak per proces een kopie en vul hem in.", "Sjabloon"]], "val2": ["Vooringevuld", "Jij vult alleen aan wat uniek is voor jouw organisatie.", "Het handboek, het beleid en de procedures zijn al geschreven. Jij past alleen je eigen situatie aan."], "val4": ["Je weet waar je staat", "Met een nulmeting aan het begin.", "Met de checklist meet je aan het begin waar je staat, en vlak voor de audit nog een keer."], "valfoot": "Ook te combineren met andere normen", "risicoKop": "Risicomatrix &middot; 13 risico's", "risicos": ["Belangrijke klant valt weg", "Levering te laat &middot; Fouten in de offerte", "Kennis zit bij één persoon", "Klachten niet opgevolgd &middot; Onduidelijke werkinstructies", "Wisselende kwaliteit van een leverancier", "Uitval van een kritieke leverancier", "Verouderde procesbeschrijving", "Meetmiddel niet gekalibreerd &middot; Onvolledige vrijgave", "Wijzigingen niet afgestemd", "Late klantmeting", "Onvolledig verslag", "Kleine procesafwijking", "Training niet vastgelegd"], "coach": [["Het toepassingsgebied bepalen", "Bepaal wat onder je ISO 9001 valt."], ["De nulmeting uitvoeren", "Meet met de checklist waar je nu staat."], ["Je processen in kaart brengen", "Leg je belangrijkste processen vast."], ["Risico's en kansen", "Leg vast wat mis kan gaan en waar je kunt verbeteren."], ["Het kwaliteitshandboek schrijven", "Bundel je afspraken in één handboek."], ["Interne audit uitvoeren", "Toets zelf of alles werkt, vóór de externe audit."]]},
    hero: {
      kicker: 'ISO 9001 · kwaliteitsmanagement', kop1: 'Je ISO 9001', kop2: 'staat voor je klaar.',
      ondertitel: 'Jij hoeft alleen te starten. Met coach, templates, processen en audits voor ISO 9001 in één platform.',
      intro: 'Geen kennis van ISO nodig, geen dure kwaliteitsadviseur en geen losse Excel-lijsten. Je werkt stap voor stap naar je certificaat, en daarna blijft je kwaliteitssysteem vanzelf op orde.',
    },
    herkenning: {
      ...herkenningKop('ISO 9001'),
      paren: [
        { vraag: 'Waar begin ik?', context: 'Een klant of aanbesteding vraagt om ISO 9001. Maar welke eisen pak je eerst op, en wat hoort er allemaal bij?' },
        { vraag: 'Alles zelf schrijven?', context: 'Een kwaliteitshandboek, kwaliteitsbeleid en procesbeschrijvingen. Dat kost weken als je bij nul begint.' },
        { vraag: 'Waar staat wat?', context: 'Klachten in de mail, verbeteracties in Excel en afspraken in iemands hoofd. Zo raak je het overzicht kwijt.' },
        { vraag: 'Een adviseur inhuren?', context: 'Een kwaliteitsadviseur is duur, en na de audit sta je er alsnog alleen voor.' },
      ],
    },
    route: {
      kicker: 'Jouw route naar ISO 9001', kop1: 'Van de eerste stap', kop2: 'tot je certificaat.',
      stappen: [{}, { tekst: 'Het kwaliteitshandboek en het kwaliteitsbeleid zijn al geschreven, en er is een sjabloon voor je procesbeschrijvingen. Jij past alleen aan wat bij jouw bedrijf anders gaat.' }, {}, { tekst: 'Met de vragenlijsten voor de interne audit check je zelf of alles klopt. Alles wat de auditor wil zien, staat op één plek.' }, jaarlijks],
      mini: {
        naam: 'ISO 9001', aantalStappen: 38,
        stappen: [['21', 'Je processen in kaart brengen', '8 tot 12 uur', 'Template'], ['27', 'Het kwaliteitshandboek schrijven', '8 tot 12 uur', 'Vooringevuld'], ['29', 'Klanttevredenheid meten', '4 tot 6 uur', 'Uitleg per stap']],
        doc: { titel: 'Kwaliteitsbeleid', sub: 'ISO 9001 &middot; versie 1.0', doel: 'Dit beleid beschrijft hoe [organisatie] de kwaliteit van haar producten en diensten bewaakt en steeds verbetert.', scope: 'Het beleid geldt voor alle medewerkers en processen binnen [scope].' },
        coach: { nr: 5, titel: 'Wat valt onder je ISO 9001?', tijd: '2 tot 4 uur', vraag: 'Moet onze webshop er ook onder vallen?', antwoord: 'Als je via de webshop aan klanten levert, wel. Neem hem op in je scope.' },
        audit: { regels: [['Interne audit', 'Afgerond'], ['Directiebeoordeling', 'Vastgesteld'], ['Klanttevredenheid', 'Gemeten'], ['Verbeteracties', '6 van 6']], stats: [['0', 'Open bevindingen'], ['38', 'Stappen afgerond'], ['1', 'Dossier']] },
        taak: 'Leveranciers beoordelen',
      },
    },
    pakket: {
      ...pakketKop('ISO 9001'),
      items: [
        { titel: 'Coach', tekst: 'Stap voor stap van eerste kennismaking tot certificaat, met uitleg en bij de meeste stappen een tijdsinschatting.', chip: '38 stappen' },
        { titel: 'Templates', tekst: 'Kwaliteitshandboek, kwaliteitsbeleid en procedures per onderdeel van de norm. Vooringevuld, jij vult aan.', chip: '37 documenten' },
        { titel: "Risico's en kansen", tekst: 'Leg vast wat er mis kan gaan en waar je kunt verbeteren, in twee overzichtelijke lijsten.', chip: 'Volgens 2026' },
        { titel: 'Interne audit', tekst: 'Vragenlijsten per hoofdstuk van de norm. Je ziet direct waar je staat.', chip: 'Vragenlijsten' },
        { titel: 'Klachten en klanttevredenheid', tekst: 'Klachten, fouten en klantmetingen op één plek, met een verantwoordelijke.', chip: 'Met opvolging' },
        { titel: 'Directiebeoordeling', tekst: 'De jaarlijkse bespreking met de directie, voorbereid met de cijfers uit je systeem.', chip: 'Elk jaar' },
        takenItem, expert,
      ],
    },
    templates: {
      intro: 'Het kwaliteitshandboek, het kwaliteitsbeleid en de procedures zijn al geschreven door ISO-experts. Jij past alleen aan wat bij jouw organisatie hoort.',
      docs: [['ISO 9001 Handboek', 'Handboek', 'bg-primary-100 text-primary-700'], ['Kwaliteitsbeleid', 'Beleid', 'bg-emerald-50 text-emerald-700'], ['Procesbeschrijving', 'Sjabloon', 'bg-amber-50 text-amber-700']],
      voorbeeld: { titel: 'Kwaliteitsbeleid', tekst: 'Wij leveren [producten en diensten] die doen wat we afspreken. De directie stelt dit beleid jaarlijks vast en wijst [functie] aan als verantwoordelijke voor het kwaliteitssysteem.', plekken: 2 },
    },
    uitleg: {
      kicker: 'ISO 9001 in het kort', kop1: 'Wat ISO 9001', kop2: 'je oplevert.',
      intro: 'ISO 9001 is de internationale norm voor kwaliteit. Met het certificaat laat je zien dat je afspraken nakomt, fouten voorkomt en blijft verbeteren.',
      voordelen: [
        { titel: 'Meer opdrachten', tekst: 'Veel klanten en aanbestedingen vragen om ISO 9001. Met het certificaat doe je mee.' },
        { titel: 'Minder fouten en klachten', tekst: 'Iedereen werkt volgens dezelfde afspraken. Wat misgaat, los je één keer goed op.' },
        { titel: 'Grip op je bedrijf', tekst: 'Je weet hoe je ervoor staat, wat je klanten vinden en waar je beter kunt worden.' },
      ],
      auditorKop: 'Wat de auditor wil zien', auditorIntro: 'Kort gezegd: dat je doet wat je zegt, en dat je het kunt laten zien.',
      auditor: [['Een kwaliteitsbeleid met doelen', 'Vooringevuld in de templates'], ['Vastgelegde werkwijzen', 'Met een sjabloon per proces'], ['Klanttevredenheid en verbeteracties', 'Bijgehouden op één plek'], ['Interne audit en directiebeoordeling', 'Met vragenlijsten en agenda']],
      versie: { titel: 'Al klaar voor ISO 9001:2026', tekst: 'De nieuwe versie van de norm verscheen in september 2026, en Control One is er al op ingericht. Heb je een certificaat op de versie van 2015? Dat blijft geldig tot het einde van de overgangstermijn in september 2029.' },
    },
    portal: ['Coach met 38 stappen', "Risico's en kansen", 'Klachten en klanttevredenheid', 'Processen en meetpunten', 'Interne audits met vragenlijsten', 'Meetmiddelen en kalibratie', 'Nulmeting: zie direct waar je staat', ...portalBasis.slice(2)],
    faq: [
      faqKosten('ISO 9001'),
      ['Hoe lang duurt het om ISO 9001 te halen?', 'Dat hangt af van je organisatie en van wat er al ligt. De coach geeft bij de meeste stappen een tijdsinschatting, en de gratis quickscan geeft je in twee minuten een inschatting voor jouw situatie.'],
      faqAdviseur, certificeerder,
      ['Wat is er nieuw in ISO 9001:2026?', 'De opbouw blijft grotendeels hetzelfde. Nieuw is onder meer dat risico\'s en kansen apart aan bod komen, en dat er aandacht is voor kwaliteitscultuur en ethisch gedrag. Control One is op de nieuwe versie ingericht.'],
      faqDocumenten,
    ],
  },

  '27001': {
    slug: 'iso-27001', naam: 'ISO 27001', quickscanKey: '27001',
    tijdlijnSysteem: 'Beveiliging inrichten',
    bento: {"stappen": 33, "doel": "certificaat", "tplKop": "126 templates, vooringevuld", "tplSub": "Handboek, beleid en procedures, klaar om aan te passen.", "tplHead": "Templates &middot; 126 documenten", "docs": [["ISO 27001 Handboek", "Handboek", "Gebaseerd op ISO 27001:2022.", "Vooringevuld"], ["Beleid voor informatiebeveiliging", "Beleid", "Met plekken om je eigen situatie in te vullen.", "Vooringevuld"], ["Risicobeoordeling van informatiebeveiliging", "Procedure", "Sluit direct aan op de risicomodule.", "Vooringevuld"]], "val2": ["Vooringevuld", "Jij vult alleen aan wat uniek is voor jouw organisatie.", "Het handboek, het beleid en de procedures zijn al geschreven. Jij past alleen je eigen situatie aan."], "val4": ["Je weet waar je staat", "Met een nulmeting aan het begin.", "Met de checklist meet je aan het begin waar je staat, en vlak voor de audit nog een keer."], "valfoot": "Ook te combineren met andere normen", "risicoKop": "Risicomatrix &middot; 13 risico's", "coach": [["Het toepassingsgebied bepalen", "Bepaal welke locaties, systemen en afdelingen eronder vallen."], ["De nulmeting uitvoeren", "Meet met de checklist waar je nu staat."], ["De risicoanalyse uitvoeren", "Breng risico's in kaart en scoor ze op kans en impact."], ["De maatregelen kiezen", "Bepaal per maatregel of hij voor jou geldt."], ["Het handboek schrijven", "Bundel je beleid en afspraken in één handboek."], ["Interne audit uitvoeren", "Toets zelf of alles werkt, vóór de externe audit."]]},
    hero: {
      kicker: 'ISO 27001 · informatiebeveiliging', kop1: 'Je ISO 27001', kop2: 'staat voor je klaar.',
      ondertitel: 'Jij hoeft alleen te starten. Met coach, templates, risicoanalyse en audits voor ISO 27001 in één platform.',
      intro: 'Geen kennis van ISO nodig, geen dure security-adviseur en geen losse Excel-lijsten. Je werkt stap voor stap naar je certificaat, en daarna blijft je beveiliging aantoonbaar op orde.',
    },
    herkenning: {
      ...herkenningKop('ISO 27001'),
      paren: [
        { vraag: 'Waar begin ik?', context: 'Een klant of aanbesteding vraagt om ISO 27001. Maar welke van de 93 maatregelen pak je eerst op?' },
        { vraag: 'Alles zelf schrijven?', context: 'Beveiligingsbeleid, procedures en een risicoanalyse. Dat kost weken als je bij nul begint.' },
        { vraag: 'Waar staat wat?', context: "Risico's in Excel, beleid in Drive en incidenten in de mail. Zo raak je het overzicht kwijt." },
        { vraag: 'Een adviseur inhuren?', context: 'Een security-adviseur is duur, en na de audit sta je er alsnog alleen voor.' },
      ],
    },
    route: {
      kicker: 'Jouw route naar ISO 27001', kop1: 'Van de eerste stap', kop2: 'tot je certificaat.',
      stappen: [{}, { tekst: 'Het handboek, het beveiligingsbeleid en de procedures zijn al geschreven. Jij past alleen aan wat bij jouw bedrijf anders gaat.' }, {}, {}, jaarlijks],
      mini: { taak: 'Leveranciers beoordelen' },
    },
    pakket: {
      ...pakketKop('ISO 27001'),
      items: [
        { titel: 'Coach', tekst: 'Stap voor stap van eerste kennismaking tot certificaat, met uitleg en een tijdsinschatting per stap.', chip: '33 stappen' },
        { titel: 'Templates', tekst: 'Handboek, beveiligingsbeleid en procedures, ook per maatregel. Vooringevuld, jij vult aan.', chip: '126 documenten' },
        { titel: 'Risicoanalyse', tekst: 'Breng in kaart wat er mis kan gaan met je informatie, en welke maatregelen je neemt.', chip: 'Kans en impact' },
        { titel: 'Alle maatregelen', tekst: 'Per maatregel leg je vast of hij voor jou geldt en hoe je hem invult. Met uitleg bij elke maatregel.', chip: '93 maatregelen' },
        { titel: 'Incidenten', tekst: 'Meld en volg beveiligingsincidenten op één plek, van melding tot oplossing.', chip: 'Met opvolging' },
        { titel: 'Leveranciers', tekst: 'Beoordeel leveranciers die bij je gegevens kunnen, en zie wanneer ze opnieuw moeten.', chip: 'Elk jaar' },
        auditMetHandleiding, expert,
      ],
    },
    templates: {
      intro: 'Het handboek, het beveiligingsbeleid en de procedures zijn al geschreven door ISO-experts. Jij past alleen aan wat bij jouw organisatie hoort.',
      docs: [['ISO 27001 Handboek', 'Handboek', 'bg-primary-100 text-primary-700'], ['Beleid voor informatiebeveiliging', 'Beleid', 'bg-emerald-50 text-emerald-700'], ['Reactie op informatiebeveiligingsincidenten', 'Procedure', 'bg-amber-50 text-amber-700']],
      voorbeeld: { titel: 'Beleid voor informatiebeveiliging', tekst: 'Dit beleid geldt voor [naam organisatie] en alle medewerkers die met informatie werken. De directie stelt het beleid jaarlijks vast en wijst [functie] aan als verantwoordelijke.', plekken: 2 },
    },
    uitleg: {
      kicker: 'ISO 27001 in het kort', kop1: 'Wat ISO 27001', kop2: 'je oplevert.',
      intro: 'ISO 27001 is de internationale norm voor informatiebeveiliging. Met het certificaat laat je zien dat je zorgvuldig omgaat met informatie van je klanten en van jezelf.',
      voordelen: [
        { titel: 'Meer opdrachten', tekst: 'Steeds meer klanten en aanbestedingen vragen om ISO 27001. Met het certificaat doe je mee.' },
        { titel: 'Minder kans op incidenten', tekst: "Je weet welke risico's er zijn, en je hebt afgesproken wat je eraan doet." },
        { titel: 'Vertrouwen van klanten', tekst: 'Je hoeft niet bij elke klant opnieuw uit te leggen hoe je beveiliging geregeld is.' },
      ],
      auditorKop: 'Wat de auditor wil zien', auditorIntro: "Kort gezegd: dat je je risico's kent, en kunt laten zien wat je eraan doet.",
      auditor: [['Een beveiligingsbeleid', 'Vooringevuld in de templates'], ['Een risicoanalyse', 'Met kans en impact per risico'], ['Een keuze per maatregel', 'Alle 93 maatregelen met uitleg'], ['Interne audit en directiebeoordeling', 'Met handleiding en agenda']],
      versie: { titel: 'Gebouwd op ISO 27001:2022', tekst: 'Control One werkt met de huidige versie van de norm, inclusief alle 93 maatregelen uit de bijlage.' },
    },
    portal: ['Coach met 33 stappen', 'Risicoanalyse met kans en impact', 'Alle 93 maatregelen met uitleg', 'Incidenten melden en opvolgen', ...portalBasis],
    faq: [
      faqKosten('ISO 27001'),
      ['Hoe lang duurt het om ISO 27001 te halen?', 'Dat hangt af van je organisatie en van wat er al ligt. De coach geeft per stap een tijdsinschatting, en de gratis quickscan geeft je in twee minuten een inschatting voor jouw situatie.'],
      faqAdviseur,
      ['Wat is de verklaring van toepasselijkheid?', 'Een overzicht van alle 93 maatregelen uit de norm, met per maatregel of hij voor jou geldt en waarom. In Control One vul je die per maatregel in, met uitleg erbij.'],
      certificeerder, faqDocumenten,
    ],
  },

  '14001': {
    slug: 'iso-14001', naam: 'ISO 14001', quickscanKey: '14001',
    tijdlijnSysteem: 'Milieusysteem opzetten',
    bento: {"stappen": 32, "doel": "certificaat", "tplKop": "26 templates, vooringevuld", "tplSub": "Handboek, beleid en procedures, klaar om aan te passen.", "tplHead": "Templates &middot; 26 documenten", "docs": [["Milieubeleid", "Beleid", "Met de toezeggingen die de norm vraagt.", "Vooringevuld"], ["Procedure milieuaspecten en -effecten", "Procedure", "Sluit aan op het register milieuaspecten.", "Vooringevuld"], ["Register nalevingsverplichtingen", "Register", "Voor je wetten, vergunningen en eisen.", "Vooringevuld"]], "val2": ["Vooringevuld", "Jij vult alleen aan wat uniek is voor jouw organisatie.", "Het handboek, het beleid en de procedures zijn al geschreven. Jij past alleen je eigen situatie aan."], "val4": ["Je weet waar je staat", "Met een nulmeting aan het begin.", "Met de checklist meet je aan het begin waar je staat, en vlak voor de audit nog een keer."], "valfoot": "Ook te combineren met andere normen", "risicoKop": "Risicomatrix &middot; 13 risico's", "risicos": ["Lekkage van gevaarlijke stoffen", "Overschrijding van een vergunning &middot; Bodemverontreiniging", "Afval niet goed gescheiden", "Hoog energieverbruik &middot; Verouderde installatie &middot; Geen noodplan", "Leverancier zonder milieueisen", "Nieuwe wetgeving gemist", "Verouderd register", "Lekkende koelinstallatie &middot; Onvoldoende metingen", "Wijziging in vergunning gemist", "Late meting", "Onvolledig logboek", "Kleine afwijking in afvalstroom", "Oefening noodsituatie niet gedaan"], "coach": [["Het toepassingsgebied bepalen", "Bepaal welke locaties en activiteiten eronder vallen."], ["De nulmeting uitvoeren", "Meet met de checklist waar je nu staat."], ["Je milieuaspecten in kaart brengen", "Leg vast wat je activiteiten met het milieu doen."], ["Je wettelijke verplichtingen verzamelen", "Breng alle wetten en vergunningen bij elkaar."], ["Je milieubeleid opstellen", "Schrijf een beleid dat past bij je organisatie."], ["Interne audit uitvoeren", "Toets zelf of alles werkt, vóór de externe audit."]]},
    hero: {
      kicker: 'ISO 14001 · milieumanagement', kop1: 'Je ISO 14001', kop2: 'staat voor je klaar.',
      ondertitel: 'Jij hoeft alleen te starten. Met coach, templates, milieuregisters en audits voor ISO 14001 in één platform.',
      intro: 'Geen kennis van ISO nodig, geen dure milieuadviseur en geen losse Excel-lijsten. Je brengt stap voor stap je milieu-impact en je verplichtingen in kaart, en houdt ze daarna eenvoudig bij.',
    },
    herkenning: {
      ...herkenningKop('ISO 14001'),
      paren: [
        { vraag: 'Waar begin ik?', context: 'Een klant of aanbesteding vraagt om ISO 14001. Maar wat moet je allemaal in kaart brengen?' },
        { vraag: 'Alles zelf schrijven?', context: 'Milieubeleid, procedures en registers. Dat kost weken als je bij nul begint.' },
        { vraag: 'Welke regels gelden er?', context: 'Vergunningen, wetten en klanteisen. Bijhouden waar je aan moet voldoen is een vak apart.' },
        { vraag: 'Een adviseur inhuren?', context: 'Een milieuadviseur is duur, en na de audit sta je er alsnog alleen voor.' },
      ],
    },
    route: {
      kicker: 'Jouw route naar ISO 14001', kop1: 'Van de eerste stap', kop2: 'tot je certificaat.',
      stappen: [{}, { tekst: 'Het milieubeleid, de procedures en de opzet van je registers zijn al geschreven. Jij past alleen aan wat bij jouw bedrijf anders gaat.' }, {}, {}, jaarlijks],
      mini: {
        naam: 'ISO 14001', aantalStappen: 32,
        stappen: [['11', 'Je milieuaspecten in kaart brengen', 'Met uitleg', 'Register'], ['13', 'Je wettelijke verplichtingen verzamelen', 'Met uitleg', 'Register'], ['16', 'Je milieubeleid opstellen', 'Met uitleg', 'Vooringevuld']],
        doc: { titel: 'Milieubeleid', sub: 'ISO 14001 &middot; versie 1.0', doel: 'Dit beleid beschrijft hoe [organisatie] haar invloed op het milieu beperkt en haar milieuprestaties steeds verbetert.', scope: 'Het beleid geldt voor alle locaties en activiteiten binnen [scope].' },
        coach: { nr: 12, titel: 'Welke milieuaspecten tellen het zwaarst?', tijd: 'Met uitleg', vraag: 'Telt het stroomverbruik van ons kantoor ook mee?', antwoord: 'Ja, energieverbruik is een milieuaspect. Hoe zwaar het weegt, bepaal je met je eigen criteria.' },
        audit: { regels: [['Interne audit', 'Afgerond'], ['Directiebeoordeling', 'Vastgesteld'], ['Naleving beoordeeld', 'Actueel'], ['Verbeteracties', '5 van 5']], stats: [['0', 'Open bevindingen'], ['32', 'Stappen afgerond'], ['1', 'Dossier']] },
        taak: 'Interne audit plannen',
      },
    },
    pakket: {
      ...pakketKop('ISO 14001'),
      items: [
        { titel: 'Coach', tekst: 'Stap voor stap van eerste kennismaking tot certificaat, met uitleg bij elke stap.', chip: '32 stappen' },
        { titel: 'Templates', tekst: 'Milieubeleid, procedures en de opzet van je registers. Vooringevuld, jij vult aan.', chip: '26 documenten' },
        { titel: 'Milieuaspecten', tekst: 'Leg vast wat je activiteiten met het milieu doen, en welke effecten het zwaarst wegen.', chip: 'Register' },
        { titel: 'Wettelijke verplichtingen', tekst: 'Houd bij aan welke wetten en vergunningen je moet voldoen, en of dat aantoonbaar lukt.', chip: 'Register' },
        { titel: 'Interne audit', tekst: 'Plan je interne audit en leg bevindingen vast. Met een procedure voor de audit.', chip: 'Met procedure' },
        verbeterItem, takenItem, expert,
      ],
    },
    templates: {
      intro: 'Het milieubeleid, de procedures en de opzet van je registers zijn al geschreven door ISO-experts. Jij past alleen aan wat bij jouw organisatie hoort.',
      docs: [['Milieubeleid', 'Beleid', 'bg-emerald-50 text-emerald-700'], ['Procedure milieuaspecten en -effecten', 'Procedure', 'bg-amber-50 text-amber-700'], ['Register nalevingsverplichtingen', 'Register', 'bg-primary-100 text-primary-700']],
      voorbeeld: { titel: 'Milieubeleid', tekst: 'Wij beperken onze invloed op het milieu en voldoen aan de wetten en vergunningen die voor ons gelden. De directie stelt dit beleid jaarlijks vast en wijst [functie] aan als milieucoördinator.', plekken: 1 },
    },
    uitleg: {
      kicker: 'ISO 14001 in het kort', kop1: 'Wat ISO 14001', kop2: 'je oplevert.',
      intro: 'ISO 14001 is de internationale norm voor milieumanagement. Met het certificaat laat je zien dat je je milieu-impact kent, aan de regels voldoet en blijft verbeteren.',
      voordelen: [
        { titel: 'Meer opdrachten', tekst: 'Klanten en aanbestedingen vragen steeds vaker om ISO 14001. Met het certificaat doe je mee.' },
        { titel: 'Grip op regels en vergunningen', tekst: 'Je weet aan welke milieuregels je moet voldoen, en kunt laten zien dat het lukt.' },
        { titel: 'Minder verspilling', tekst: 'Inzicht in energie, afval en grondstoffen helpt je gericht te besparen.' },
      ],
      auditorKop: 'Wat de auditor wil zien', auditorIntro: 'Kort gezegd: dat je je milieu-impact kent, en laat zien wat je eraan doet.',
      auditor: [['Een milieubeleid met doelen', 'Vooringevuld in de templates'], ['Je milieuaspecten in kaart', 'In het register milieuaspecten'], ['Je wettelijke verplichtingen', 'Met bewijs per verplichting'], ['Interne audit en directiebeoordeling', 'Met procedure en agenda']],
      versie: { titel: 'Al klaar voor ISO 14001:2026', tekst: 'Control One volgt de nieuwe versie van de norm, met de twee registers die de kern ervan vormen: je milieuaspecten en je wettelijke verplichtingen. Heb je een certificaat op de versie van 2015? Dat blijft geldig tot 30 april 2029.' },
    },
    portal: ['Coach met 32 stappen', 'Register milieuaspecten', 'Register wettelijke verplichtingen', "Risico's en kansen", ...portalBasis],
    faq: [
      faqKosten('ISO 14001'),
      ['Hoe lang duurt het om ISO 14001 te halen?', 'Dat hangt af van je organisatie en van wat er al ligt. De gratis quickscan geeft je in twee minuten een inschatting voor jouw situatie.'],
      faqAdviseur,
      ['Wat zijn milieuaspecten?', 'Alles wat je activiteiten met het milieu doen, zoals energieverbruik, afval of uitstoot. Je legt ze vast in een register en bepaalt welke het zwaarst wegen.'],
      certificeerder, faqDocumenten,
    ],
  },

  '45001': {
    slug: 'iso-45001', naam: 'ISO 45001', quickscanKey: '45001',
    tijdlijnSysteem: 'Arbosysteem opzetten',
    bento: {"stappen": 36, "doel": "certificaat", "tplKop": "29 templates, vooringevuld", "tplSub": "Handboek, beleid en procedures, klaar om aan te passen.", "tplHead": "Templates &middot; 29 documenten", "docs": [["G&VW-handboek", "Handboek", "Het handboek voor gezond en veilig werken.", "Vooringevuld"], ["Arbobeleid", "Beleid", "Met plekken om je eigen situatie in te vullen.", "Vooringevuld"], ["Meldprocedure ongevallen en incidenten", "Procedure", "Inclusief de meldplicht bij de Arbeidsinspectie.", "Vooringevuld"]], "val2": ["Vooringevuld", "Jij vult alleen aan wat uniek is voor jouw organisatie.", "Het handboek, het beleid en de procedures zijn al geschreven. Jij past alleen je eigen situatie aan."], "val4": ["Je weet waar je staat", "Met een nulmeting aan het begin.", "Met de checklist meet je aan het begin waar je staat, en vlak voor de audit nog een keer."], "valfoot": "Ook te combineren met andere normen", "risicoKop": "Risicomatrix &middot; 13 risico's", "risicos": ["Val van hoogte", "Ongeval met een machine &middot; Blootstelling aan stoffen", "Hoge werkdruk", "Tillen zonder hulpmiddel &middot; Geen toolbox &middot; Onveilige situatie niet gemeld", "Keuring arbeidsmiddel verlopen", "Onderaannemer zonder instructie", "Verouderde RI&amp;E", "Struikelgevaar &middot; Slechte verlichting", "Wijziging niet beoordeeld op risico", "Late keuring", "Onvolledig incidentlogboek", "Kleine afwijking op de werkplek", "BHV-oefening niet gedaan"], "coach": [["Het toepassingsgebied bepalen", "Bepaal welke locaties, werkzaamheden en mensen eronder vallen."], ["De nulmeting uitvoeren", "Meet met de checklist waar je nu staat."], ["De gevaren in de RI&E zetten", "Breng de gevaren in het werk in kaart."], ["Het plan van aanpak opstellen", "Leg vast wat je aan elk risico doet, en wanneer."], ["De BHV en noodsituaties regelen", "Zorg dat iedereen weet wat te doen als het misgaat."], ["Interne audit uitvoeren", "Toets zelf of alles werkt, vóór de externe audit."]]},
    hero: {
      kicker: 'ISO 45001 · arbo en veiligheid', kop1: 'Je ISO 45001', kop2: 'staat voor je klaar.',
      ondertitel: 'Jij hoeft alleen te starten. Met coach, documenten en audits voor ISO 45001 in één platform.',
      intro: 'Geen kennis van ISO nodig, geen dure arbo-adviseur en geen losse Excel-lijsten. Je legt stap voor stap vast hoe je zorgt voor veilig en gezond werk.',
    },
    herkenning: {
      ...herkenningKop('ISO 45001'),
      paren: [
        { vraag: 'Waar begin ik?', context: 'Een klant of aanbesteding vraagt om ISO 45001. Maar wat moet je allemaal regelen?' },
        { vraag: 'Alles zelf schrijven?', context: "Arbobeleid, procedures en een overzicht van je risico's. Dat kost weken als je bij nul begint." },
        { vraag: 'Waar staat wat?', context: 'Incidenten, keuringen en afspraken staan verspreid over mappen en mailtjes.' },
        { vraag: 'Een adviseur inhuren?', context: 'Een arbo-adviseur is duur, en na de audit sta je er alsnog alleen voor.' },
      ],
    },
    route: {
      kicker: 'Jouw route naar ISO 45001', kop1: 'Van de eerste stap', kop2: 'tot je certificaat.',
      stappen: [{}, { tekst: 'Het handboek, het arbobeleid en de procedures zijn al geschreven. Jij past alleen aan wat bij jouw bedrijf anders gaat.' }, {}, {}, jaarlijks],
      mini: {
        naam: 'ISO 45001', aantalStappen: 36,
        stappen: [['10', 'Je arbobeleid opstellen', 'Met uitleg', 'Vooringevuld'], ['14', 'De gevaren in de RI&E zetten', 'Met uitleg', 'Register'], ['18', 'Het plan van aanpak opstellen', 'Met uitleg', 'Register']],
        doc: { titel: 'Arbobeleid', sub: 'ISO 45001 &middot; versie 1.0', doel: 'Dit beleid beschrijft hoe [organisatie] zorgt voor veilig en gezond werk voor iedereen die voor haar werkt.', scope: 'Het beleid geldt voor alle locaties en medewerkers binnen [scope].' },
        coach: { nr: 14, titel: "Welke risico's lopen je medewerkers?", tijd: 'Met uitleg', vraag: 'Telt thuiswerken ook mee?', antwoord: "Ja, ook werk op afstand hoort bij je arborisico's. Neem het mee in je inventarisatie." },
        audit: { regels: [['Interne audit', 'Afgerond'], ['Directiebeoordeling', 'Vastgesteld'], ['Incidenten', 'Opgevolgd'], ['Verbeteracties', '4 van 4']], stats: [['0', 'Open bevindingen'], ['36', 'Stappen afgerond'], ['1', 'Dossier']] },
        taak: 'Interne audit plannen',
      },
    },
    pakket: {
      ...pakketKop('ISO 45001'),
      items: [
        { titel: 'Coach', tekst: 'Stap voor stap van eerste kennismaking tot certificaat, met uitleg bij elke stap.', chip: '36 stappen' },
        { titel: 'Templates', tekst: 'Handboek, arbobeleid en procedures. Vooringevuld, jij vult aan.', chip: '29 documenten' },
        { titel: 'RI&E', tekst: 'Breng in kaart welke gevaren er in het werk zitten, met een plan van aanpak voor wat je eraan doet.', chip: 'Met plan van aanpak' },
        { titel: 'Incidenten', tekst: 'Meld en volg ongevallen en bijna-ongevallen op één plek, met een ongevallenregister.', chip: 'Met opvolging' },
        { titel: 'Interne audit', tekst: 'Plan je interne audit en leg bevindingen vast.', chip: 'Gepland' },
        verbeterItem, takenItem, expert,
      ],
    },
    templates: {
      intro: 'Het handboek, het arbobeleid en de procedures zijn al geschreven door ISO-experts. Jij past alleen aan wat bij jouw organisatie hoort.',
      docs: [['Arbobeleid', 'Beleid', 'bg-emerald-50 text-emerald-700'], ['Meldprocedure ongevallen en incidenten', 'Procedure', 'bg-amber-50 text-amber-700'], ['Bedrijfsnoodplan en BHV-plan', 'Plan', 'bg-primary-100 text-primary-700']],
      voorbeeld: { titel: 'Arbobeleid', tekst: 'Wij zorgen voor veilig en gezond werk voor iedereen die voor [naam organisatie] werkt. De directie stelt dit beleid jaarlijks vast en wijst [functie] aan als verantwoordelijke.', plekken: 2 },
    },
    uitleg: {
      kicker: 'ISO 45001 in het kort', kop1: 'Wat ISO 45001', kop2: 'je oplevert.',
      intro: "ISO 45001 is de internationale norm voor gezond en veilig werken. Met het certificaat laat je zien dat je de risico's in het werk kent en beheerst.",
      voordelen: [
        { titel: 'Meer opdrachten', tekst: 'Opdrachtgevers en aanbestedingen vragen steeds vaker om ISO 45001.' },
        { titel: 'Minder ongevallen', tekst: "Je weet waar de risico's zitten, en hebt afgesproken wat je eraan doet." },
        { titel: 'Betrokken medewerkers', tekst: 'Medewerkers praten mee over veiligheid, en weten wat er van ze verwacht wordt.' },
      ],
      auditorKop: 'Wat de auditor wil zien', auditorIntro: "Kort gezegd: dat je de risico's in het werk kent, en laat zien wat je eraan doet.",
      auditor: [['Een arbobeleid met doelen', 'Vooringevuld in de templates'], ['Een actuele RI&E', 'Met plan van aanpak'], ['Incidenten en opvolging', 'In het ongevallenregister'], ['Interne audit en directiebeoordeling', 'Met procedure en agenda']],
      versie: { titel: 'Gebaseerd op NEN-EN-ISO 45001:2023', tekst: 'Control One volgt de Nederlandse uitgave van de norm, en sluit aan op de Arbowet: je RI&E met plan van aanpak, de preventiemedewerker, de BHV en de meldplicht bij ernstige ongevallen.' },
    },
    portal: ['Coach met 36 stappen', 'RI&E met plan van aanpak', 'Incidenten en ongevallenregister', 'Keuringen van arbeidsmiddelen', 'Wettelijke eisen met bewijs', ...portalBasis],
    faq: [
      faqKosten('ISO 45001'),
      faqAdviseur,
      ['Wat is het verschil met een RI&E?', "Een RI&E is wettelijk verplicht en brengt de risico's in kaart. ISO 45001 gaat verder: je laat zien dat je die risico's structureel beheerst en blijft verbeteren."],
      certificeerder, faqDocumenten,
    ],
  },

  '7510': {
    slug: 'nen-7510', naam: 'NEN 7510', quickscanKey: '7510',
    tijdlijnSysteem: 'Beveiliging inrichten',
    bento: {"stappen": 36, "doel": "certificaat", "tplKop": "132 templates, vooringevuld", "tplSub": "Handboek, beleid en procedures, klaar om aan te passen.", "tplHead": "Templates &middot; 132 documenten", "docs": [["NEN 7510 Handboek", "Handboek", "Gebaseerd op NEN 7510:2024.", "Vooringevuld"], ["Toegang op basis van behandelrelatie", "Beleid", "Speciaal voor de zorg.", "Vooringevuld"], ["Logging van toegang tot patiëntgegevens", "Procedure", "Voor het vastleggen van dossierinzage.", "Vooringevuld"]], "val2": ["Vooringevuld", "Jij vult alleen aan wat uniek is voor jouw organisatie.", "Het handboek, het beleid en de procedures zijn al geschreven. Jij past alleen je eigen situatie aan."], "val4": ["Je weet waar je staat", "Met een nulmeting aan het begin.", "Met de checklist meet je aan het begin waar je staat, en vlak voor de audit nog een keer."], "valfoot": "Ook te combineren met andere normen", "risicoKop": "Risicomatrix &middot; 13 risico's", "risicos": ["Datalek patiëntgegevens", "Onbevoegde inzage in een dossier &middot; Verlies van back-ups", "Geen bewustwordingstraining", "Zwakke wachtwoorden &middot; Phishing &middot; Gedeelde accounts", "Medisch apparaat niet bijgewerkt", "Uitval van het EPD", "Verouderde documentatie", "Logging niet gecontroleerd &middot; Verouderde software", "Ongecontroleerde wijzigingen", "Late software-update", "Onvolledig logboek", "Kleine procesafwijking", "Ontbrekende back-uptest"], "coach": [["Het toepassingsgebied bepalen", "Bepaal welke locaties, processen en systemen eronder vallen."], ["De nulmeting uitvoeren", "Meet met de checklist waar je nu staat."], ["De risicoanalyse uitvoeren", "Breng risico's voor patiëntgegevens in kaart."], ["Toegang op basis van behandelrelatie", "Koppel toegang tot dossiers aan een behandelrelatie."], ["Logging van dossierinzage", "Leg vast wie wat wanneer inzag."], ["Interne audit uitvoeren", "Toets zelf of alles werkt, vóór de externe audit."]]},
    hero: {
      kicker: 'NEN 7510 · informatiebeveiliging in de zorg', kop1: 'Je NEN 7510', kop2: 'staat voor je klaar.',
      ondertitel: 'Jij hoeft alleen te starten. Met coach, templates, risicoanalyse en audits voor NEN 7510 in één platform.',
      intro: 'Geen kennis van normen nodig, geen dure adviseur en geen losse Excel-lijsten. Je regelt stap voor stap hoe je patiëntgegevens beschermt, en kunt dat daarna altijd laten zien.',
    },
    herkenning: {
      ...herkenningKop('NEN 7510', 'zorgorganisaties'),
      paren: [
        { vraag: 'Waar begin ik?', context: 'Een zorgverzekeraar, opdrachtgever of de wet vraagt om NEN 7510. Maar welke maatregelen pak je eerst op?' },
        { vraag: 'Alles zelf schrijven?', context: 'Beveiligingsbeleid, procedures en afspraken over patiëntgegevens. Dat kost weken als je bij nul begint.' },
        { vraag: 'Wie mag wat inzien?', context: 'Toegang tot dossiers, logging en datalekken. In de zorg moet je precies kunnen laten zien wie wat deed.' },
        { vraag: 'Een adviseur inhuren?', context: 'Een adviseur is duur, en na de audit sta je er alsnog alleen voor.' },
      ],
    },
    route: {
      kicker: 'Jouw route naar NEN 7510', kop1: 'Van de eerste stap', kop2: 'tot je certificaat.',
      stappen: [{}, { tekst: 'Het handboek, het beveiligingsbeleid en de procedures voor de zorg zijn al geschreven. Jij past alleen aan wat bij jouw praktijk of instelling anders gaat.' }, {}, {}, jaarlijks],
      mini: {
        naam: 'NEN 7510', aantalStappen: 36,
        stappen: [['15', 'De risicoanalyse uitvoeren', 'Met uitleg', 'Template'], ['20', 'Toegang op basis van behandelrelatie', 'Met uitleg', 'Uitleg per stap'], ['21', 'Logging van dossierinzage inrichten', 'Met uitleg', 'Vooringevuld']],
        doc: { titel: 'Toegang tot patiëntgegevens', sub: 'NEN 7510 &middot; versie 1.0', doel: 'Dit beleid beschrijft hoe [organisatie] toegang tot patiëntgegevens koppelt aan een behandelrelatie.', scope: 'Het geldt voor alle medewerkers en systemen binnen [scope] die met patiëntgegevens werken.' },
        coach: { nr: 13, titel: 'Wie is je security officer?', tijd: 'Met uitleg', vraag: 'Mag onze praktijkmanager ook de FG zijn?', antwoord: 'Dat kan, als er geen belangenconflict is. Leg de keuze en de onderbouwing vast.' },
        audit: { regels: [['Interne audit', 'Afgerond'], ['Directiebeoordeling', 'Vastgesteld'], ['Logging gecontroleerd', 'Actueel'], ['Verbeteracties', '4 van 4']], stats: [['0', 'Open bevindingen'], ['36', 'Stappen afgerond'], ['1', 'Dossier']] },
        taak: 'Logging controleren',
      },
    },
    pakket: {
      ...pakketKop('NEN 7510'),
      items: [
        { titel: 'Coach', tekst: 'Stap voor stap van eerste kennismaking tot certificaat, met uitleg bij elke stap.', chip: '36 stappen' },
        { titel: 'Templates', tekst: 'Handboek, beveiligingsbeleid en procedures voor de zorg. Vooringevuld, jij vult aan.', chip: '132 documenten' },
        { titel: 'Risicoanalyse', tekst: 'Breng in kaart wat er mis kan gaan met patiëntgegevens, en wat je eraan doet.', chip: 'Kans en impact' },
        { titel: 'Maatregelen voor de zorg', tekst: 'Per maatregel leg je vast of hij voor jou geldt, ook de maatregelen die speciaal voor de zorg zijn.', chip: 'Met uitleg' },
        { titel: 'Incidenten en datalekken', tekst: 'Meld en volg incidenten en datalekken op één plek, van melding tot oplossing.', chip: 'Met opvolging' },
        { titel: 'Leveranciers', tekst: 'Beoordeel leveranciers die bij patiëntgegevens kunnen, en zie wanneer ze opnieuw moeten.', chip: 'Elk jaar' },
        auditMetHandleiding, expert,
      ],
    },
    templates: {
      intro: 'Het handboek, het beveiligingsbeleid en de procedures voor de zorg zijn al geschreven door experts. Jij past alleen aan wat bij jouw organisatie hoort.',
      docs: [['NEN 7510 Handboek', 'Handboek', 'bg-primary-100 text-primary-700'], ['Toegang tot patiëntgegevens op basis van behandelrelatie', 'Beleid', 'bg-emerald-50 text-emerald-700'], ['Logging van toegang tot patiëntgegevens', 'Procedure', 'bg-amber-50 text-amber-700']],
      voorbeeld: { titel: 'Beleid voor informatiebeveiliging', tekst: 'Dit beleid geldt voor [naam organisatie] en alle medewerkers die met patiëntgegevens werken. De directie stelt het beleid jaarlijks vast en wijst [functie] aan als security officer.', plekken: 2 },
    },
    uitleg: {
      kicker: 'NEN 7510 in het kort', kop1: 'Wat NEN 7510', kop2: 'je oplevert.',
      intro: 'NEN 7510 is de Nederlandse norm voor informatiebeveiliging in de zorg. Met het certificaat laat je zien dat patiëntgegevens bij jou veilig zijn.',
      voordelen: [
        { titel: 'Voldoen aan de eisen', tekst: 'Zorgaanbieders moeten volgens de wet aan NEN 7510 voldoen. Zorgverzekeraars en opdrachtgevers vragen er steeds vaker om.' },
        { titel: 'Vertrouwen van patiënten', tekst: 'Je laat zien dat je zorgvuldig omgaat met wat patiënten je toevertrouwen.' },
        { titel: 'Grip op wie wat inziet', tekst: 'Toegang en logging zijn geregeld, zodat je altijd kunt laten zien wie een dossier inzag.' },
      ],
      auditorKop: 'Wat de auditor wil zien', auditorIntro: 'Kort gezegd: dat patiëntgegevens veilig zijn, en dat je dat kunt laten zien.',
      auditor: [['Een beveiligingsbeleid', 'Vooringevuld in de templates'], ['Een risicoanalyse', 'Met kans en impact per risico'], ['Toegang op basis van behandelrelatie', 'Met beleid en logging'], ['Interne audit en directiebeoordeling', 'Met handleiding en agenda']],
      versie: { titel: 'Gebaseerd op NEN 7510:2024', tekst: 'Control One volgt de nieuwste versie van de norm, uitgelijnd met ISO 27001:2022, inclusief de maatregelen die speciaal voor de zorg zijn.' },
    },
    portal: ['Coach met 36 stappen', 'Risicoanalyse met kans en impact', 'Maatregelen met uitleg, ook voor de zorg', 'Incidenten en datalekken opvolgen', ...portalBasis],
    faq: [
      faqKosten('NEN 7510'),
      ['Is NEN 7510 verplicht?', 'Zorgaanbieders die elektronisch met patiëntgegevens werken, moeten volgens de wet aan NEN 7510 voldoen. Een certificaat is niet altijd verplicht, maar wel de duidelijkste manier om het aan te tonen.'],
      faqAdviseur,
      ['Wat is het verschil met ISO 27001?', 'NEN 7510 bouwt voort op ISO 27001 en voegt maatregelen toe die speciaal voor de zorg zijn, zoals toegang op basis van een behandelrelatie en logging van dossierinzage.'],
      ['Wie geeft het certificaat af?', 'Een certificerende instelling die voor NEN 7510 is geaccrediteerd. De coach helpt je er een te kiezen, en zorgt dat je goed voorbereid de audit in gaat.'],
      faqDocumenten,
    ],
  },

  'nis2': {
    slug: 'nis2', naam: 'NIS2', quickscanKey: 'nis2',
    tijdlijnSysteem: null,
    slotTekst: 'Een helder platform dat je stap voor stap begeleidt, tot je aan de toezichthouder kunt laten zien dat je NIS2 op orde hebt.',
    bento: {"stappen": 33, "doel": "aantoonbaar op orde", "tplKop": "96 templates, vooringevuld", "tplSub": "Handboek, beleid en procedures, klaar om aan te passen.", "tplHead": "Templates &middot; 96 documenten", "docs": [["NIS2 Handboek", "Handboek", "Voor de Cyberbeveiligingswet.", "Vooringevuld"], ["Incidentmelding binnen 72 uur", "Procedure", "Met de termijnen uit de wet.", "Vooringevuld"], ["Continuïteitsplanning voor kritieke diensten", "Procedure", "Hoe je kritieke diensten draaiende houdt.", "Vooringevuld"]], "val2": ["Vooringevuld", "Jij vult alleen aan wat uniek is voor jouw organisatie.", "Het handboek, het beleid en de procedures zijn al geschreven. Jij past alleen je eigen situatie aan."], "val4": ["Je weet waar je staat", "Met een nulmeting aan het begin.", "Met de checklist meet je aan het begin waar je staat, en vlak voor de audit nog een keer."], "valfoot": "Ook te combineren met andere normen", "risicoKop": "Risicomatrix &middot; 13 risico's", "risicos": ["Ransomware-aanval", "Uitval van een kritieke dienst &middot; Verlies van back-ups", "Bestuur niet getraind", "Zwakke wachtwoorden &middot; Phishing &middot; Geen meervoudige inlog", "Leverancier in de keten gehackt", "Melding te laat bij een incident", "Verouderde documentatie", "Kwetsbaarheden niet gepatcht &middot; Onvoldoende monitoring", "Ongecontroleerde wijzigingen", "Late software-update", "Onvolledig logboek", "Kleine procesafwijking", "Herstelplan niet getest"], "coach": [["Valt je organisatie onder de wet?", "Bepaal of de Cyberbeveiligingswet voor je geldt."], ["Registreren bij het NCSC", "Meld je organisatie aan bij het NCSC."], ["Je risico's beoordelen", "Beoordeel risico's voor je diensten, van cyberaanval tot stroomuitval."], ["De meldketen inrichten", "Regel de termijnen van 24 uur, 72 uur en een maand."], ["Je continuïteitsplan maken", "Bepaal hoe je kritieke diensten draaiende houdt."], ["De maatregelen verantwoorden", "Leg per maatregel vast wat je doet en waarom."]]},
    hero: {
      kicker: 'NIS2 · Cyberbeveiligingswet', kop1: 'Je NIS2-aanpak', kop2: 'staat voor je klaar.',
      ondertitel: "Jij hoeft alleen te starten. Met coach, templates, risico's en meldplicht voor NIS2 in één platform.",
      intro: 'Geen kennis van wetgeving nodig, geen dure adviseur en geen losse Excel-lijsten. Je regelt stap voor stap wat de Cyberbeveiligingswet vraagt, en kunt het aan de toezichthouder laten zien.',
    },
    herkenning: {
      ...herkenningKop('NIS2', 'organisaties'),
      paren: [
        { vraag: 'Valt mijn bedrijf eronder?', context: 'De Cyberbeveiligingswet geldt sinds 15 augustus 2026. Maar geldt hij ook voor jou, en hoe zwaar?' },
        { vraag: 'Alles zelf schrijven?', context: 'Beleid, maatregelen en een meldprocedure. Dat kost weken als je bij nul begint.' },
        { vraag: 'Wat als het misgaat?', context: 'Bij een ernstig incident moet je binnen 24 uur waarschuwen. Weet iedereen wat er dan moet gebeuren?' },
        { vraag: 'Een adviseur inhuren?', context: 'Een adviseur is duur, en daarna moet je het alsnog zelf bijhouden.' },
      ],
    },
    route: {
      kicker: 'Jouw route naar NIS2', kop1: 'Van de eerste stap', kop2: 'tot aantoonbaar op orde.',
      stappen: [
        {},
        { tekst: 'Beleid, procedures en de meldprocedure zijn al geschreven. Jij past alleen aan wat bij jouw organisatie anders gaat.' },
        {},
        { kort: 'Aantonen', moment: 'Voor toezicht', titel: 'Je kunt het laten zien', tekst: 'Per maatregel leg je vast wat je doet en waarom dat past. Als de toezichthouder erom vraagt, staat je bewijs op één plek.', usp: 'Klaar voor de toezichthouder' },
        jaarlijks,
      ],
      mini: {
        naam: 'NIS2', aantalStappen: 33,
        stappen: [['2', 'Valt je organisatie onder de wet?', 'Met uitleg', 'Uitleg per stap'], ['15', 'De meldketen: 24 uur, 72 uur, een maand', 'Met uitleg', 'Template'], ['17', 'Je continuïteits- en crisisplan', 'Met uitleg', 'Vooringevuld']],
        doc: { titel: 'Vroegtijdige waarschuwing binnen 24 uur', sub: 'NIS2 &middot; versie 1.0', doel: 'Deze procedure beschrijft hoe [organisatie] bij een ernstig incident binnen 24 uur een eerste melding doet.', scope: 'Ze geldt voor alle diensten en systemen binnen [scope].' },
        coach: { nr: 3, titel: 'Essentieel of belangrijk?', tijd: 'Met uitleg', vraag: 'Wij hebben 60 medewerkers. Vallen we eronder?', antwoord: 'Dat hangt ook af van je sector. De coach loopt de criteria stap voor stap met je door.' },
        audit: { titel: 'Klaar voor toezicht', status: 'Aantoonbaar op orde', regels: [['Maatregelen verantwoord', 'Compleet'], ['Meldproces geoefend', 'Afgerond'], ['Interne audit', 'Afgerond'], ['Directiebeoordeling', 'Vastgesteld']], stats: [['10', 'Categorieën maatregelen'], ['0', 'Open bevindingen'], ['1', 'Dossier']] },
        taak: 'Crisisoefening plannen',
      },
    },
    pakket: {
      ...pakketKop('NIS2'),
      items: [
        { titel: 'Coach', tekst: 'Stap voor stap van de vraag of de wet voor je geldt tot een dossier voor de toezichthouder.', chip: '33 stappen' },
        { titel: 'Templates', tekst: 'Handboek, beleid en procedures voor alle tien categorieën maatregelen. Vooringevuld, jij vult aan.', chip: '96 documenten' },
        { titel: 'Valt je bedrijf eronder?', tekst: 'De coach bepaalt met je of de wet voor je geldt, en of je een essentiële of belangrijke entiteit bent.', chip: 'Eerste stap' },
        { titel: 'Meldplicht', tekst: 'Een vaste route voor ernstige incidenten, met de termijnen van 24 uur, 72 uur en een maand.', chip: '24 en 72 uur' },
        { titel: 'Maatregelen verantwoorden', tekst: 'Per maatregel leg je vast wat je doet en waarom dat past bij jouw organisatie.', chip: '10 categorieën' },
        { titel: 'Leveranciers', tekst: 'Breng in kaart van welke leveranciers je afhankelijk bent, en beoordeel ze.', chip: 'Hele keten' },
        auditMetHandleiding, expert,
      ],
    },
    templates: {
      intro: 'Het handboek, het beleid en de procedures, ook voor de meldplicht, zijn al geschreven door experts. Jij past alleen aan wat bij jouw organisatie hoort.',
      docs: [['NIS2 Handboek', 'Handboek', 'bg-primary-100 text-primary-700'], ['Beleid voor informatiebeveiliging', 'Beleid', 'bg-emerald-50 text-emerald-700'], ['Incidentmelding binnen 72 uur', 'Procedure', 'bg-amber-50 text-amber-700']],
      voorbeeld: { titel: 'Meldketen bij incidenten', tekst: 'Bij een ernstig incident waarschuwt [functie] binnen 24 uur en volgt binnen 72 uur de melding. [naam organisatie] legt elke melding vast.', plekken: 2 },
    },
    uitleg: {
      kicker: 'NIS2 in het kort', kop1: 'Wat NIS2', kop2: 'van je vraagt.',
      intro: 'NIS2 is Europese wetgeving voor cyberbeveiliging, in Nederland ingevoerd met de Cyberbeveiligingswet. Je krijgt geen certificaat, maar je moet wel kunnen laten zien dat je je zaken op orde hebt.',
      voordelen: [
        { titel: 'Voldoen aan de wet', tekst: 'Je weet of de wet voor je geldt, en wat hij precies van je vraagt.' },
        { titel: 'Klaar voor een incident', tekst: 'Iedereen weet wat er moet gebeuren, en binnen welke termijn je meldt.' },
        { titel: 'Bestuur aan het stuur', tekst: 'Het bestuur keurt de maatregelen goed en houdt zicht op de uitvoering, zoals de wet vraagt.' },
      ],
      auditorKop: 'Wat de toezichthouder wil zien', auditorIntro: 'Kort gezegd: dat je passende maatregelen hebt, en dat je dat kunt laten zien.',
      auditor: [['Passende maatregelen', 'In tien categorieën, met verantwoording'], ['Een werkende meldprocedure', 'Met de termijnen van 24 en 72 uur'], ['Grip op je leveranciers', 'Met een beoordeling per leverancier'], ['Betrokkenheid van het bestuur', 'Met goedkeuring en training']],
      versie: { titel: 'Cyberbeveiligingswet sinds 15 augustus 2026', tekst: 'Control One volgt de Nederlandse wet waarmee NIS2 is ingevoerd, inclusief de registratie bij het NCSC en de meldplicht.' },
    },
    portal: ['Coach met 33 stappen', "Risico's beoordelen en behandelen", 'Incidenten melden en opvolgen', 'Meldplicht met termijnen', 'Maatregelen verantwoorden', ...portalBasis],
    faq: [
      ['Krijg ik een certificaat voor NIS2?', 'Nee. NIS2 is wetgeving, geen norm. Je staat onder toezicht van een toezichthouder voor jouw sector, en moet kunnen laten zien dat je passende maatregelen hebt genomen. Control One helpt je dat dossier op te bouwen.'],
      ['Valt mijn organisatie onder NIS2?', 'Dat hangt af van je sector en je omvang. De coach begint precies met die vraag, en helpt je bepalen of je een essentiële of een belangrijke entiteit bent.'],
      faqKosten('NIS2'),
      faqAdviseur,
      ['Helpt ISO 27001 bij NIS2?', 'Ja, veel maatregelen overlappen. Heb je al een systeem voor informatiebeveiliging, dan koppel je die documentatie in Control One aan je NIS2-maatregelen.'],
      faqDocumenten,
    ],
  },

  '42001': {
    slug: 'iso-42001', naam: 'ISO 42001', quickscanKey: '42001',
    tijdlijnSysteem: 'AI-managementsysteem opzetten',
    bento: {"stappen": 33, "doel": "certificaat", "tplKop": "40 templates, vooringevuld", "tplSub": "Handboek, beleid en procedures, klaar om aan te passen.", "tplHead": "Templates &middot; 40 documenten", "docs": [["Handboek AI-managementsysteem", "Handboek", "Gebaseerd op ISO/IEC 42001:2023.", "Vooringevuld"], ["AI-beleid", "Beleid", "Met plekken om je eigen situatie in te vullen.", "Vooringevuld"], ["Procedure impactbeoordeling van AI-systemen", "Procedure", "Voor de gevolgen van AI voor mensen.", "Vooringevuld"]], "val2": ["Vooringevuld", "Jij vult alleen aan wat uniek is voor jouw organisatie.", "Het handboek, het beleid en de procedures zijn al geschreven. Jij past alleen je eigen situatie aan."], "val4": ["Je weet waar je staat", "Met een nulmeting aan het begin.", "Met de checklist meet je aan het begin waar je staat, en vlak voor de audit nog een keer."], "valfoot": "Ook te combineren met andere normen", "risicoKop": "Risicomatrix &middot; 13 risico's", "risicos": ["Discriminerende uitkomst van een AI-model", "Gevoelige data in een AI-tool &middot; Onjuiste AI-uitkomst", "Medewerkers niet AI-geletterd", "Onbekende AI-tools &middot; Geen menselijk toezicht &middot; Onduidelijke rol", "AI-leverancier wijzigt het model", "Transparantieplicht niet nageleefd", "Verouderd AI-register", "Trainingsdata onvolledig &middot; Geen monitoring", "Wijziging aan een model niet beoordeeld", "Late herbeoordeling", "Onvolledig logboek", "Kleine afwijking in uitkomsten", "Impactbeoordeling niet bijgewerkt"], "coach": [["Je AI-systemen in kaart brengen", "Breng alle AI in kaart die je ontwikkelt, levert of gebruikt."], ["Je rol per AI-systeem bepalen", "Leg vast of je ontwikkelaar, leverancier of gebruiker bent."], ["De nulmeting uitvoeren", "Meet met de checklist waar je nu staat."], ["De AI-risicobeoordeling", "Beoordeel per AI-systeem de risico's."], ["De impactbeoordeling", "Beoordeel de gevolgen voor mensen en de samenleving."], ["Het AI-beleid opstellen", "Schrijf een beleid dat richting geeft aan je AI-gebruik."]]},
    hero: {
      kicker: 'ISO 42001 · AI-management', kop1: 'Je ISO 42001', kop2: 'staat voor je klaar.',
      ondertitel: 'Jij hoeft alleen te starten. Met coach, templates, AI-register en audits voor ISO 42001 in één platform.',
      intro: "Geen kennis van normen nodig en geen losse Excel-lijsten. Je brengt stap voor stap in kaart welke AI je gebruikt, wat de risico's zijn en hoe je ze beheerst.",
    },
    herkenning: {
      ...herkenningKop('ISO 42001', 'organisaties'),
      paren: [
        { vraag: 'Waar begin ik?', context: 'Klanten vragen hoe je met AI omgaat, en de AI-verordening stelt eisen. Maar waar begin je?' },
        { vraag: 'Alles zelf schrijven?', context: 'AI-beleid, procedures en impactbeoordelingen. Dat kost weken als je bij nul begint.' },
        { vraag: 'Welke AI gebruiken we?', context: 'Medewerkers gebruiken allerlei AI-tools. Niemand heeft een compleet overzicht.' },
        { vraag: 'Een adviseur inhuren?', context: 'Een adviseur is duur, en na de audit sta je er alsnog alleen voor.' },
      ],
    },
    route: {
      kicker: 'Jouw route naar ISO 42001', kop1: 'Van de eerste stap', kop2: 'tot je certificaat.',
      stappen: [{}, { tekst: 'Het AI-beleid, de procedures en de opzet van je AI-register zijn al geschreven. Jij past alleen aan wat bij jouw organisatie anders gaat.' }, {}, {}, jaarlijks],
      mini: {
        naam: 'ISO 42001', aantalStappen: 33,
        stappen: [['5', 'Je AI-systemen in kaart brengen', 'Met uitleg', 'Register'], ['15', 'De AI-risicobeoordeling', 'Met uitleg', 'Template'], ['16', 'Impactbeoordeling per AI-systeem', 'Met uitleg', 'Uitleg per stap']],
        doc: { titel: 'AI-beleid', sub: 'ISO 42001 &middot; versie 1.0', doel: 'Dit beleid beschrijft hoe [organisatie] AI verantwoord ontwikkelt, inkoopt en gebruikt.', scope: 'Het geldt voor alle AI-systemen en medewerkers binnen [scope].' },
        coach: { nr: 6, titel: 'Wat is je rol per AI-systeem?', tijd: 'Met uitleg', vraag: 'Telt de ChatGPT die medewerkers gebruiken ook mee?', antwoord: 'Ja. Zet het in je register, met jouw rol als gebruiker.' },
        audit: { regels: [['Interne audit', 'Afgerond'], ['Directiebeoordeling', 'Vastgesteld'], ['Impactbeoordelingen', 'Compleet'], ['Verbeteracties', '3 van 3']], stats: [['0', 'Open bevindingen'], ['38', 'Maatregelen beoordeeld'], ['1', 'Dossier']] },
        taak: 'AI-register bijwerken',
      },
    },
    pakket: {
      ...pakketKop('ISO 42001'),
      items: [
        { titel: 'Coach', tekst: 'Stap voor stap van eerste kennismaking tot certificaat, met uitleg bij elke stap.', chip: '33 stappen' },
        { titel: 'Templates', tekst: 'Handboek, AI-beleid en procedures. Vooringevuld, jij vult aan.', chip: '40 documenten' },
        { titel: 'AI-register', tekst: 'Een overzicht van alle AI die je ontwikkelt, levert of gebruikt, met je rol per systeem.', chip: 'Register' },
        { titel: 'Risico en impact', tekst: "Beoordeel per AI-systeem de risico's en de gevolgen voor mensen.", chip: 'Per systeem' },
        { titel: 'Alle maatregelen', tekst: 'Per maatregel leg je vast of hij voor jou geldt en hoe je hem invult.', chip: '38 maatregelen' },
        { titel: 'AI-geletterdheid', tekst: 'Leg vast wie welke kennis over AI nodig heeft, en wie welke training volgde.', chip: 'Training' },
        auditMetHandleiding, expert,
      ],
    },
    templates: {
      intro: 'Het handboek, het AI-beleid en de procedures zijn al geschreven door experts. Jij past alleen aan wat bij jouw organisatie hoort.',
      docs: [['Handboek AI-managementsysteem', 'Handboek', 'bg-primary-100 text-primary-700'], ['AI-beleid', 'Beleid', 'bg-emerald-50 text-emerald-700'], ['Procedure impactbeoordeling van AI-systemen', 'Procedure', 'bg-amber-50 text-amber-700']],
      voorbeeld: { titel: 'AI-beleid', tekst: 'Wij zetten AI alleen in waar het verantwoord kan. Elk AI-systeem krijgt een eigenaar, en [functie] houdt toezicht namens [naam organisatie].', plekken: 2 },
    },
    uitleg: {
      kicker: 'ISO 42001 in het kort', kop1: 'Wat ISO 42001', kop2: 'je oplevert.',
      intro: 'ISO 42001 is de internationale norm voor een AI-managementsysteem. Met het certificaat laat je zien dat je AI verantwoord en aantoonbaar inzet.',
      voordelen: [
        { titel: 'Vertrouwen van klanten', tekst: 'Je kunt laten zien hoe je met AI omgaat, zonder het steeds opnieuw uit te leggen.' },
        { titel: 'Voorbereid op de AI-verordening', tekst: 'De norm sluit goed aan op de Europese AI-verordening, al vervangt hij de wettelijke plichten niet.' },
        { titel: 'Grip op AI-gebruik', tekst: 'Je weet welke AI er in je organisatie draait, en wie ervoor verantwoordelijk is.' },
      ],
      auditorKop: 'Wat de auditor wil zien', auditorIntro: "Kort gezegd: dat je weet welke AI je gebruikt, en dat je de risico's beheerst.",
      auditor: [['Een AI-beleid', 'Vooringevuld in de templates'], ['Een overzicht van je AI-systemen', 'In het AI-register'], ['Risico- en impactbeoordelingen', 'Per AI-systeem'], ['Een keuze per maatregel', 'Alle 38 maatregelen met uitleg']],
      versie: { titel: 'Gebaseerd op ISO/IEC 42001:2023', tekst: 'De coach houdt ook rekening met de AI-verordening, zoals AI-geletterdheid en de regels voor transparantie.' },
    },
    portal: ['Coach met 33 stappen', 'AI-register met je rol per systeem', 'Risico- en impactbeoordelingen', 'Alle 38 maatregelen met uitleg', ...portalBasis],
    faq: [
      faqKosten('ISO 42001'),
      ['Is ISO 42001 verplicht onder de AI-verordening?', 'Nee. De norm sluit goed aan op de AI-verordening, maar vervangt de wettelijke plichten niet. Een certificaat helpt je wel om verantwoord en aantoonbaar te werken.'],
      faqAdviseur,
      ['Wat als we AI alleen gebruiken, en niet zelf ontwikkelen?', 'Dan geldt de norm ook. Je legt per AI-systeem vast welke rol je hebt, en de coach past de stappen daarop aan.'],
      ['Wie geeft het certificaat af?', 'Een certificerende instelling die voor ISO 42001 is geaccrediteerd. De coach helpt je er een te kiezen, en zorgt dat je goed voorbereid de audit in gaat.'],
      faqDocumenten,
    ],
  },
};

export const normVolgorde = ['9001', '27001', '14001', '45001', '7510', 'nis2', '42001'];
