// Jedna wskazówka pasuje do kilku haseł w tej samej kategorii.
function category(id, name, groups) {
  const words = Object.entries(groups).flatMap(([hint, answers]) =>
    answers.map(word => ({ word, hint }))
  );
  return { id, name, words };
}

globalThis.CATEGORIES = [
  category('przedmioty', 'Przedmioty', {
    'Punkt widzenia': ['lustro', 'lornetka', 'mapa', 'latarnia'],
    'Na wszelki wypadek': ['parasol', 'latarka', 'kompas', 'termos'],
    'Tuż przed snem': ['poduszka', 'koc', 'zegar', 'świeca'],
    'W szufladzie': ['nożyczki', 'ołówek', 'gumka', 'koperta'],
    'Na starym strychu': ['klucz', 'zamek', 'drabina', 'walizka']
  }),
  category('podroze', 'Podróże i transport', {
    'Godziny szczytu': ['tramwaj', 'metro', 'autobus', 'taksówka'],
    'Zmiana pogody': ['balon', 'żaglówka', 'kajak', 'sanki'],
    'Na bocznej drodze': ['rower', 'hulajnoga', 'motocykl', 'traktor'],
    'Zmiana wysokości': ['winda', 'helikopter', 'rakieta', 'samolot'],
    'Noc w drodze': ['pociąg', 'statek', 'prom', 'przyczepa']
  }),
  category('zwierzeta', 'Zwierzęta', {
    'Blisko brzegu': ['pingwin', 'bocian', 'bóbr', 'delfin'],
    'Po zachodzie słońca': ['nietoperz', 'sowa', 'jeż', 'lis'],
    'Roślinne menu': ['żyrafa', 'panda', 'kangur', 'wielbłąd'],
    'W ogrodzie': ['ślimak', 'kret', 'pszczółka', 'żółw'],
    'Sprytne chwyty': ['ośmiornica', 'kameleon', 'słoń', 'wiewiórka']
  }),
  category('jedzenie', 'Jedzenie', {
    'Coś chrupie': ['jabłko', 'marchewka', 'ogórek', 'precel'],
    'Wakacyjny smak': ['arbuz', 'kokos', 'lody', 'truskawka'],
    'Przy przeziębieniu': ['cytryna', 'malina', 'cebula', 'miód'],
    'Zawartość miski': ['dynia', 'popcorn', 'budyń', 'kisiel'],
    'Każdy lubi z czymś innym': ['pizza', 'naleśnik', 'pierogi', 'kanapka']
  }),
  category('natura', 'Natura i pogoda', {
    'Z dala od ludzi': ['pustynia', 'wyspa', 'jaskinia', 'góra'],
    'Bosymi stopami': ['plaża', 'łąka', 'kałuża', 'śnieg'],
    'Szum w tle': ['las', 'wodospad', 'wiatr', 'jezioro'],
    'Chwila grozy': ['wulkan', 'burza', 'błyskawica', 'sopel'],
    'Ulotny widok': ['tęcza', 'mgła', 'płatek', 'chmura']
  }),
  category('kultura', 'Kultura i zabawa', {
    'Głośna impreza': ['bęben', 'trąbka', 'gitara', 'mikrofon'],
    'Wprawne palce': ['akordeon', 'fortepian', 'skrzypce', 'klocki'],
    'Przed premierą': ['kamera', 'scena', 'kurtyna', 'bilet'],
    'Deszczowe popołudnie': ['szachy', 'puzzle', 'kostka', 'komiks'],
    'Z głową w chmurach': ['huśtawka', 'karuzela', 'latawiec', 'bańka']
  }),
  category('miejsca-zawody', 'Miejsca i zawody', {
    'Czekanie w kolejce': ['piekarnia', 'apteka', 'poczta', 'lotnisko'],
    'Lepiej nie hałasować': ['biblioteka', 'muzeum', 'kino', 'szkoła'],
    'Trening i kondycja': ['stadion', 'basen', 'strażak', 'astronauta'],
    'Pewna ręka': ['kucharz', 'malarz', 'weterynarz', 'fryzjer'],
    'Praca w terenie': ['detektyw', 'ogrodnik', 'listonosz', 'pilot']
  })
];
