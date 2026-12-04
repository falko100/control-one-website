// Inhoud per normpagina. Eén sjabloon (zelfde klantreis als de homepage), per norm
// alleen de teksten en voorbeelden. Feiten uit de portal (stand december 2026):
// ISO 9001-coach = 38 stappen in vijf fases, stapnamen en tijden uit de coach.
// Nieuwe norm toevoegen = hier een blok erbij, verder niets.

export const normpaginas = {
  '9001': {
    slug: 'iso-9001',
    naam: 'ISO 9001',
    onderwerp: 'kwaliteitsmanagement',
    quickscanKey: '9001',

    hero: {
      kicker: 'ISO 9001 · kwaliteitsmanagement',
      kop1: 'Je ISO 9001',
      kop2: 'staat voor je klaar.',
      ondertitel: 'Jij hoeft alleen te starten. Met coach, templates, processen en audits voor ISO 9001 in één platform.',
      intro: 'Geen kennis van ISO nodig, geen dure kwaliteitsadviseur en geen losse Excel-lijsten. Je werkt stap voor stap naar je certificaat, en daarna blijft je kwaliteitssysteem vanzelf op orde.',
    },

    herkenning: {
      kicker: 'Herkenbaar?',
      kop1: 'ISO 9001 hoeft niet',
      kop2: 'ingewikkeld te zijn.',
      intro: 'Met deze vragen beginnen de meeste bedrijven. Zo lost Control One ze op.',
      paren: [
        { vraag: 'Waar begin ik?', context: 'Een klant of aanbesteding vraagt om ISO 9001. Maar welke eisen pak je eerst op, en wat hoort er allemaal bij?' },
        { vraag: 'Alles zelf schrijven?', context: 'Een kwaliteitshandboek, kwaliteitsbeleid en procesbeschrijvingen. Dat kost weken als je bij nul begint.' },
        { vraag: 'Waar staat wat?', context: 'Klachten in de mail, verbeteracties in Excel en afspraken in iemands hoofd. Zo raak je het overzicht kwijt.' },
        { vraag: 'Een adviseur inhuren?', context: 'Een kwaliteitsadviseur is duur, en na de audit sta je er alsnog alleen voor.' },
      ],
    },

    route: {
      kicker: 'Jouw route naar ISO 9001',
      kop1: 'Van de eerste stap',
      kop2: 'tot je certificaat.',
      stappen: [
        {},
        { tekst: 'Kwaliteitshandboek, kwaliteitsbeleid en procesbeschrijvingen zijn al geschreven. Jij past alleen aan wat bij jouw bedrijf anders gaat.' },
        {},
        { tekst: 'Met de vragenlijsten voor de interne audit check je zelf of alles klopt. Alles wat de auditor wil zien, staat op één plek.' },
        { tekst: 'Klanttevredenheid, interne audit en directiebeoordeling komen elk jaar terug. Het platform zet ze voor je klaar.' },
      ],
      mini: {
        naam: 'ISO 9001',
        aantalStappen: 38,
        stappen: [
          ['21', 'Je processen in kaart brengen', '8 tot 12 uur', 'Template'],
          ['27', 'Het kwaliteitshandboek schrijven', '8 tot 12 uur', 'Vooringevuld'],
          ['29', 'Klanttevredenheid meten', '4 tot 6 uur', 'Uitleg per stap'],
        ],
        doc: {
          titel: 'Kwaliteitsbeleid',
          sub: 'ISO 9001 &middot; 5.2 &middot; versie 1.0',
          doel: 'Dit beleid beschrijft hoe [organisatie] de kwaliteit van haar producten en diensten bewaakt en steeds verbetert.',
          scope: 'Het beleid geldt voor alle medewerkers en processen binnen [scope].',
        },
        coach: {
          nr: 5, titel: 'Wat valt onder je ISO 9001?', tijd: '2 tot 4 uur',
          vraag: 'Moet onze webshop er ook onder vallen?',
          antwoord: 'Als je via de webshop aan klanten levert, wel. Neem hem op in je scope.',
        },
        audit: {
          regels: [['Interne audit', 'Afgerond'], ['Directiebeoordeling', 'Vastgesteld'], ['Klanttevredenheid', 'Gemeten'], ['Verbeteracties', '6 van 6']],
          stats: [['0', 'Open bevindingen'], ['38', 'Stappen afgerond'], ['1', 'Dossier']],
        },
        taak: 'Klanttevredenheid meten',
      },
    },

    pakket: {
      kop1: 'Alles voor ISO 9001,',
      kop2: 'klaar om te gebruiken.',
      intro: 'Geen losse tools of sjablonen bij elkaar zoeken. Alles wat je voor ISO 9001 nodig hebt, zit in één abonnement.',
      items: [
        { titel: 'Coach', tekst: 'Stap voor stap van eerste kennismaking tot certificaat, met uitleg en een tijdsinschatting per stap.', chip: '38 stappen' },
        { titel: 'Templates', tekst: 'Kwaliteitshandboek, kwaliteitsbeleid, procesbeschrijvingen en meer. Vooringevuld, jij vult aan.', chip: 'Vooringevuld' },
        { titel: "Risico's en kansen", tekst: 'Leg vast wat er mis kan gaan en waar je kunt verbeteren, in twee overzichtelijke lijsten.', chip: 'Volgens 2026' },
        { titel: 'Interne audit', tekst: 'Kant-en-klare vragenlijsten per onderdeel van de norm. Je ziet direct waar je staat.', chip: 'Vragenlijsten' },
        { titel: 'Verbeteracties', tekst: 'Klachten, fouten en verbeteringen op één plek, met een eigenaar en een deadline.', chip: 'Met opvolging' },
        { titel: 'Directiebeoordeling', tekst: 'De jaarlijkse bespreking met de directie, voorbereid met de cijfers uit je systeem.', chip: 'Elk jaar' },
        { titel: 'Taken en deadlines', tekst: 'Wat elk jaar terugkomt, staat klaar als taak met een eigenaar. Zo vergeet je niets.', chip: 'Bewaakt' },
        { titel: 'ISO-expert in de chat', tekst: 'Vastgelopen? Stel je vraag aan een ISO-expert. Een mens, geen chatbot.', chip: 'Inbegrepen' },
      ],
    },

    templates: {
      intro: 'Kwaliteitshandboek, kwaliteitsbeleid en procesbeschrijvingen zijn al geschreven door ISO-experts. Jij past alleen aan wat bij jouw organisatie hoort.',
      docs: [
        ['ISO 9001 Handboek', 'Handboek', 'bg-primary-100 text-primary-700'],
        ['Kwaliteitsbeleid', 'Beleid', 'bg-emerald-50 text-emerald-700'],
        ['Procesbeschrijving', 'Procedure', 'bg-amber-50 text-amber-700'],
      ],
      voorbeeld: {
        titel: 'Kwaliteitsbeleid',
        tekst: 'Wij leveren [producten en diensten] die doen wat we afspreken. De directie stelt dit beleid jaarlijks vast en wijst [functie] aan als verantwoordelijke voor het kwaliteitssysteem.',
        plekken: 2,
      },
    },

    uitleg: {
      kicker: 'ISO 9001 in het kort',
      kop1: 'Wat ISO 9001',
      kop2: 'je oplevert.',
      intro: 'ISO 9001 is de internationale norm voor kwaliteit. Met het certificaat laat je zien dat je afspraken nakomt, fouten voorkomt en blijft verbeteren.',
      voordelen: [
        { titel: 'Meer opdrachten', tekst: 'Veel klanten en aanbestedingen vragen om ISO 9001. Met het certificaat doe je mee.' },
        { titel: 'Minder fouten en klachten', tekst: 'Iedereen werkt volgens dezelfde afspraken. Wat misgaat, los je één keer goed op.' },
        { titel: 'Grip op je bedrijf', tekst: 'Je weet hoe je ervoor staat, wat je klanten vinden en waar je beter kunt worden.' },
      ],
      auditorKop: 'Wat de auditor wil zien',
      auditorIntro: 'Kort gezegd: dat je doet wat je zegt, en dat je het kunt laten zien.',
      auditor: [
        ['Een kwaliteitsbeleid met doelen', 'Vooringevuld in de templates'],
        ['Vastgelegde werkwijzen', 'Procesbeschrijvingen per proces'],
        ['Klanttevredenheid en verbeteracties', 'Bijgehouden op één plek'],
        ['Interne audit en directiebeoordeling', 'Met vragenlijsten en agenda'],
      ],
      versie: {
        titel: 'Al klaar voor ISO 9001:2026',
        tekst: 'De nieuwe versie van de norm verscheen in september 2026, en Control One is er al op ingericht. Heb je een certificaat op de versie van 2015? Dat blijft geldig tot het einde van de overgangstermijn in september 2029.',
      },
    },

    tweedeNorm: {
      kop: 'Later een tweede norm erbij?',
      tekst: 'Voeg ISO 27001 of ISO 14001 toe in hetzelfde account. Wat overlapt, zoals documentbeheer, interne audits en de directiebeoordeling, hoef je niet opnieuw op te zetten.',
      normen: [['ISO 27001', '/iso-27001'], ['ISO 14001', '/iso-14001'], ['ISO 45001', '/iso-45001']],
    },

    faq: [
      ['Wat kost ISO 9001 met Control One?', 'Vanaf € 149 per maand, of € 134 per maand bij jaarbetaling. De coach, alle templates en de ISO-expert in de chat zijn inbegrepen. De audit zelf betaal je aan de certificerende instelling.'],
      ['Hoe lang duurt het om ISO 9001 te halen?', 'Dat hangt af van je organisatie en van wat er al ligt. De coach geeft per stap een tijdsinschatting, en de gratis quickscan geeft je in twee minuten een inschatting voor jouw situatie.'],
      ['Heb ik een kwaliteitsadviseur nodig?', 'Meestal niet. De coach, de vooringevulde templates en de ISO-expert in de chat zijn bedoeld om het zelf te kunnen. Wil je het toch samen doen, dan helpen onze eigen consultants je verder.'],
      ['Wie geeft het certificaat af?', 'Een onafhankelijke, geaccrediteerde certificerende instelling. De coach helpt je er een te kiezen, en zorgt dat je goed voorbereid de audit in gaat.'],
      ['Wat is er nieuw in ISO 9001:2026?', 'De opbouw blijft grotendeels hetzelfde. Nieuw is onder meer dat risico\'s en kansen apart aan bod komen, en dat er aandacht is voor kwaliteitscultuur en ethisch gedrag. Control One is op de nieuwe versie ingericht.'],
      ['Kan ik mijn bestaande documenten meenemen?', 'Ja. Heb je al een handboek of procedures, dan neem je die mee en gebruik je de coach om te zien wat er nog ontbreekt.'],
    ],
  },
};

export type Normpagina = (typeof normpaginas)['9001'];
