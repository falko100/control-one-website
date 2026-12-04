// Gedeeld door /quickscan en de quickscan in de hero van de homepage.
// Vragen met opties. Elke optie heeft een key die in de scoring gebruikt wordt.
export const vragen = [
  {
    id: 'norm',
    vraag: 'Welke norm wil je behalen?',
    toelichting: 'Twijfel je? Kies dan "Weet ik nog niet", de scan helpt je verder.',
    opties: [
      { key: '27001', label: 'ISO 27001', sub: 'Informatiebeveiliging' },
      { key: '9001', label: 'ISO 9001', sub: 'Kwaliteitsmanagement' },
      { key: '14001', label: 'ISO 14001', sub: 'Milieumanagement' },
      { key: '45001', label: 'ISO 45001', sub: 'Arbo & veiligheid' },
      { key: '7510', label: 'NEN 7510', sub: 'Informatiebeveiliging in de zorg' },
      { key: 'nis2', label: 'NIS2', sub: 'Cyberbeveiligingswet' },
      { key: '42001', label: 'ISO 42001', sub: 'AI-managementsysteem' },
      { key: 'meerdere', label: 'Meerdere normen', sub: 'Bijvoorbeeld 27001 + 9001' },
      { key: 'onbekend', label: 'Weet ik nog niet', sub: 'Ik oriënteer me nog' },
    ],
  },
  {
    id: 'aanleiding',
    vraag: 'Wat is de belangrijkste aanleiding?',
    toelichting: 'Kies wat het meest speelt. Dit bepaalt mede het advies.',
    opties: [
      { key: 'klant', label: 'Klanten of tenders vragen erom', sub: 'Zonder certificaat doe ik niet mee' },
      { key: 'wetgeving', label: 'Wet- en regelgeving', sub: 'Zoals NIS2 of contractuele eisen' },
      { key: 'professionaliseren', label: 'Professionaliseren en groeien', sub: 'Meer grip op processen en risico\'s' },
      { key: 'onderhoud', label: 'Bestaand certificaat onderhouden', sub: 'Of overstappen van huidige tooling' },
      { key: 'orientatie', label: 'Ik oriënteer me breed', sub: 'Nog geen concrete verplichting' },
    ],
  },
  {
    id: 'deadline',
    vraag: 'Wanneer wil je gecertificeerd zijn?',
    toelichting: 'Een realistische deadline bepaalt het tempo van je traject.',
    opties: [
      { key: 'kort', label: 'Binnen 3 maanden', sub: 'Er is haast bij' },
      { key: 'middel', label: 'Binnen 3 tot 6 maanden', sub: 'Het meest gekozen tempo' },
      { key: 'lang', label: 'Binnen 6 tot 12 maanden', sub: 'Ruim de tijd' },
      { key: 'geen', label: 'Geen harde deadline', sub: 'Zorgvuldigheid boven snelheid' },
    ],
  },
  {
    id: 'grootte',
    vraag: 'Hoe groot is je organisatie?',
    toelichting: 'Aantal medewerkers binnen de beoogde scope.',
    opties: [
      { key: 'xs', label: '1 tot 10 medewerkers', sub: '' },
      { key: 's', label: '11 tot 50 medewerkers', sub: '' },
      { key: 'm', label: '51 tot 100 medewerkers', sub: '' },
      { key: 'l', label: 'Meer dan 100 medewerkers', sub: '' },
    ],
  },
  {
    id: 'status',
    vraag: 'Waar sta je nu?',
    toelichting: 'Wees eerlijk, dit is je nulmeting.',
    opties: [
      { key: 'niets', label: 'We beginnen bij nul', sub: 'Nog geen beleid of documentatie' },
      { key: 'los', label: 'Losse documenten en afspraken', sub: 'Maar geen samenhangend systeem' },
      { key: 'deels', label: 'Deels ingericht systeem', sub: 'Beleid en processen staan er grotendeels' },
      { key: 'cert', label: 'Al gecertificeerd', sub: 'Onderhoud of overstap van tooling' },
    ],
  },
  {
    id: 'maatregelen',
    vraag: 'In hoeverre zijn er al concrete maatregelen genomen?',
    toelichting: 'Denk aan afspraken en maatregelen rond kwaliteit, veiligheid of informatiebeveiliging.',
    opties: [
      { key: 'nauwelijks', label: 'Nog nauwelijks', sub: 'We doen het vooral op gevoel' },
      { key: 'basis', label: 'De basis staat', sub: 'Een aantal maatregelen is geregeld, maar niet vastgelegd' },
      { key: 'groot', label: 'Grotendeels ingericht', sub: 'Maatregelen zijn bewust gekozen en gedocumenteerd' },
      { key: 'volwassen', label: 'Volwassen en geborgd', sub: 'We evalueren en verbeteren periodiek' },
    ],
  },
  {
    id: 'bewustwording',
    vraag: 'Hoe leeft het onderwerp bij je collega\'s?',
    toelichting: 'Certificering slaagt alleen als het team meedoet, niet alleen de trekker.',
    opties: [
      { key: 'nauwelijks', label: 'Nauwelijks', sub: 'Het speelt vooral bij het management' },
      { key: 'klein', label: 'Bij een kleine groep', sub: 'Enkele direct betrokkenen kennen het belang' },
      { key: 'breed', label: 'Redelijk breed', sub: 'De meeste collega\'s kennen de basisafspraken' },
      { key: 'sterk', label: 'Sterk', sub: 'Het is onderdeel van hoe we werken' },
    ],
  },
  {
    id: 'procesmatig',
    vraag: 'Hoe gestructureerd werken jullie met processen?',
    toelichting: 'Elke ISO-norm draait om procesmatig werken: vastleggen, meten en verbeteren.',
    opties: [
      { key: 'weinig', label: 'Weinig vastgelegd', sub: 'Kennis zit vooral in de hoofden van collega\'s' },
      { key: 'deels', label: 'Deels beschreven', sub: 'De belangrijkste processen staan op papier, maar niet actueel' },
      { key: 'gevolgd', label: 'Beschreven en nageleefd', sub: 'Processen zijn vastgelegd en worden gevolgd' },
      { key: 'continu', label: 'We verbeteren continu', sub: 'We meten, evalueren en stellen processen bij' },
    ],
  },
  {
    id: 'verantwoordelijke',
    vraag: 'Is er iemand verantwoordelijk voor het traject?',
    toelichting: 'Elke succesvolle implementatie heeft een duidelijke trekker.',
    opties: [
      { key: 'ja_tijd', label: 'Ja, met voldoende tijd', sub: 'Het traject is een van de hoofdtaken' },
      { key: 'ja_erbij', label: 'Ja, naast andere taken', sub: 'Het moet er tussendoor' },
      { key: 'nee', label: 'Nog niet', sub: 'Dat moeten we nog beleggen' },
    ],
  },
  {
    id: 'tijd',
    vraag: 'Hoeveel tijd kan je team per week vrijmaken?',
    toelichting: 'Gemiddeld, voor de duur van het traject.',
    opties: [
      { key: 'min', label: 'Minder dan 2 uur', sub: '' },
      { key: 'laag', label: '2 tot 4 uur', sub: '' },
      { key: 'mid', label: '4 tot 8 uur', sub: '' },
      { key: 'hoog', label: 'Meer dan 8 uur', sub: '' },
    ],
  },
  {
    id: 'aanpak',
    vraag: 'Hoe wil je het traject het liefst aanpakken?',
    toelichting: 'Er is geen fout antwoord, elke route leidt naar certificering.',
    opties: [
      { key: 'zelf', label: 'Volledig zelf', sub: 'Met een goed platform als basis' },
      { key: 'vangnet', label: 'Zelf, met hulp op afroep', sub: 'Een expert kunnen inschakelen als het nodig is' },
      { key: 'begeleid', label: 'Het liefst begeleid', sub: 'Samen met een consultant door het traject' },
      { key: 'weetniet', label: 'Weet ik nog niet', sub: 'Daarvoor doe ik deze scan' },
    ],
  },
  {
    id: 'ervaring',
    vraag: 'Hoeveel ISO-ervaring heeft je team?',
    toelichting: 'Ervaring versnelt, maar is geen voorwaarde.',
    opties: [
      { key: 'geen', label: 'Geen ervaring', sub: 'ISO is nieuw voor ons' },
      { key: 'beetje', label: 'Een beetje', sub: 'We kennen de basis of hebben ermee gewerkt' },
      { key: 'veel', label: 'Ervaren', sub: 'We hebben eerder een norm geïmplementeerd' },
    ],
  },
];
