
import { LevelType, LevelData, ResourceLevel } from './types';

export const LEVELS: Record<LevelType, LevelData> = {
  [LevelType.FORMIGA]: {
    id: LevelType.FORMIGA,
    name: 'FORMIGA EXPLORADORA',
    symbol: '🌱',
    theme: 'Catalunya',
    image: 'https://i.ibb.co/GfkLqyGP/ant.png',
    accentColor: 'text-emerald-600',
    bgColor: 'bg-emerald-50',
    secondaryColor: 'bg-emerald-600',
    anagrams: [
      { scrambled: 'CRAD', solution: 'DRAC', hint: 'Surt als correfocs.' },
      { scrambled: 'RAM', solution: 'MAR', hint: 'Aigua salada i platja.' },
      { scrambled: 'RAPC', solution: 'PARC', hint: 'Hi ha arbres i es pot jugar.' },
      { scrambled: 'TSLELCA', solution: 'CASTELL', hint: 'Edifici antic amb torres.' },
      { scrambled: 'VRAINTA', solution: 'TRANVIA', hint: 'Va per la ciutat i porta cables a sobre.' }
    ]
  },
  [LevelType.LLOP]: {
    id: LevelType.LLOP,
    name: 'LLOP CONQUERIDOR',
    symbol: '🌿',
    theme: 'Espanya',
    image: 'https://i.ibb.co/JjHpM5ym/wolf.png',
    accentColor: 'text-indigo-700',
    bgColor: 'bg-indigo-50',
    secondaryColor: 'bg-indigo-700',
    anagrams: [
      { scrambled: 'ACNARISA', solution: 'CANÀRIES', hint: 'Són unes illes amb volcans.' },
      { scrambled: 'SIPRINEO', solution: 'PIRINEUS', hint: 'Muntanyes amb neu al nord.' },
      { scrambled: 'LAVARANC', solution: 'CARNAVAL', hint: 'Festa amb disfresses.' },
      { scrambled: 'OTOR', solution: 'TORO', hint: 'Animal molt present a les festes populars.' },
      { scrambled: 'AMNACLAI TALSIL', solution: 'CASTELLA LA MANXA', hint: 'Terra de Don Quixot i molins.' }
    ]
  },
  [LevelType.DRAC]: {
    id: LevelType.DRAC,
    name: 'DRAC EMPERADOR',
    symbol: '🔥',
    theme: 'El món',
    image: 'https://i.ibb.co/Z6SmVzRq/dragon.png',
    accentColor: 'text-rose-600',
    bgColor: 'bg-rose-50',
    secondaryColor: 'bg-rose-600',
    anagrams: [
      { scrambled: 'TINOCTENENO', solution: 'CONTINENT', hint: 'Gran part del planeta.' },
      { scrambled: 'LIMCA', solution: 'CLIMA', hint: 'Pot ser fred, calorós o plujós.' },
      { scrambled: 'PAAMT', solution: 'MAPA', hint: 'Serveix per viatjar amb els ulls.' },
      { scrambled: 'PMTIOE', solution: 'TEMPS', hint: 'Sempre passa, mai s’atura.' },
      { scrambled: 'TLUAIDT', solution: 'ALTITUD', hint: 'Com més amunt, més es nota.' }
    ]
  }
};

export const SUDOKU_RESOURCES: ResourceLevel[] = [
  {
    id: LevelType.FORMIGA,
    name: 'FORMIGA EXPLORADORA',
    symbol: '🐜',
    theme: 'Catalunya',
    links: [
      {
        title: 'Sudoku Gastronomia Catalana',
        digital: 'https://puzzleme.amuselabs.com/pmm/sudoku?id=f5b7c9df&set=d177a8694d15591d9ea6226abb84adaad4de059916fb3c5b78b26b47fb49fd29',
        imprimible: 'https://drive.google.com/file/d/1lGYVoLCeGbrc6kpzB6RddK8z9j9eTlA4/view'
      },
      {
        title: 'Sudoku Monuments Catalans',
        digital: 'https://puzzleme.amuselabs.com/pmm/sudoku?id=0b1964ce&set=d177a8694d15591d9ea6226abb84adaad4de059916fb3c5b78b26b47fb49fd29',
        imprimible: 'https://drive.google.com/file/d/1lDfm5Ck7ZFv8ht70XaW8liiK1CkEj67X/view'
      },
      {
        title: 'Sudoku Tradicions Catalanes',
        digital: 'https://puzzleme.amuselabs.com/pmm/sudoku?id=d760dc24&set=d177a8694d15591d9ea6226abb84adaad4de059916fb3c5b78b26b47fb49fd29',
        imprimible: 'https://drive.google.com/file/d/1lo8ElNsAMzUGOdA6cFp71nQZkwX0c3YT/view'
      },
      {
        title: 'Sudoku Capitals Catalanes',
        digital: 'https://puzzleme.amuselabs.com/pmm/sudoku?id=d737fb85&set=d177a8694d15591d9ea6226abb84adaad4de059916fb3c5b78b26b47fb49fd29',
        imprimible: 'https://drive.google.com/file/d/12qIuKBT5SbmreOIE0nnDi-BYGlKJJ0fX/view'
      },
      {
        title: 'Sudoku Paraules Típiques Catalanes',
        digital: 'https://puzzleme.amuselabs.com/pmm/sudoku?id=2ae42eb9&set=d177a8694d15591d9ea6226abb84adaad4de059916fb3c5b78b26b47fb49fd29',
        imprimible: 'https://drive.google.com/file/d/1NW06D2vjAtRDmhmE2XFr1-aZHwvtNwK9/view'
      }
    ]
  },
  {
    id: LevelType.LLOP,
    name: 'LLOP CONQUERIDOR',
    symbol: '🐺',
    theme: 'Europa',
    links: [
      {
        title: 'Sudoku Gastronomia Europea',
        digital: 'https://puzzleme.amuselabs.com/pmm/sudoku?id=c60f049b&set=d177a8694d15591d9ea6226abb84adaad4de059916fb3c5b78b26b47fb49fd29'
      },
      {
        title: 'Sudoku Monuments Europeus',
        digital: 'https://puzzleme.amuselabs.com/pmm/sudoku?id=0f77f950&set=d177a8694d15591d9ea6226abb84adaad4de059916fb3c5b78b26b47fb49fd29'
      },
      {
        title: 'Sudoku Tradicions Europees',
        digital: 'https://puzzleme.amuselabs.com/pmm/sudoku?id=c44d5a30&set=d177a8694d15591d9ea6226abb84adaad4de059916fb3c5b78b26b47fb49fd29'
      },
      {
        title: 'Sudoku Capitals Europees',
        digital: 'https://puzzleme.amuselabs.com/pmm/sudoku?id=1d09849c&set=d177a8694d15591d9ea6226abb84adaad4de059916fb3c5b78b26b47fb49fd29'
      },
      {
        title: 'Sudoku Salutacions Europees',
        digital: 'https://puzzleme.amuselabs.com/pmm/sudoku?id=f1dc0182&set=d177a8694d15591d9ea6226abb84adaad4de059916fb3c5b78b26b47fb49fd29'
      }
    ]
  },
  {
    id: LevelType.DRAC,
    name: 'DRAC EMPERADOR',
    symbol: '🐲',
    theme: 'Món',
    links: [
      { title: 'Sudoku Gastronomia Mundial' },
      { title: 'Sudoku Monuments Mundials' },
      { title: 'Sudoku Tradicions Mundials' },
      { title: 'Sudoku Capitals Mundials' },
      { title: 'Sudoku Salutacions Mundials' }
    ]
  }
];

export const SOPA_RESOURCES: ResourceLevel[] = [
  {
    id: LevelType.FORMIGA,
    name: 'FORMIGA EXPLORADORA',
    symbol: '🐜',
    theme: 'Catalunya',
    links: [
      {
        title: 'Elements i símbols culturals',
        url: 'https://es.educaplay.com/recursos-educativos/27551616-word_search_elements_culturals_i_simbols_de_catalunya.html'
      },
      {
        title: 'Espais urbans',
        url: 'https://www.educaplay.com/learning-resources/27551494-word_search_poblacio_i_formes_de_vida.html'
      },
      {
        title: 'Rius de Catalunya',
        url: 'https://es.educaplay.com/recursos-educativos/27551850-rius_de_catalunya_sopa_de_lletres.html'
      },
      {
        title: 'Activitats econòmiques',
        url: 'https://es.educaplay.com/recursos-educativos/27551942-word_search_activitats_economiques.html'
      },
      {
        title: 'Elements del paisatge natural',
        url: 'https://www.educaplay.com/learning-resources/27550001-cerca_de_paraules_espais_naturals.html'
      }
    ]
  },
  {
    id: LevelType.LLOP,
    name: 'LLOP CONQUERIDOR',
    symbol: '🐺',
    theme: 'Europa',
    links: [
      {
        title: 'Ciutats europees',
        url: 'https://es.educaplay.com/recursos-educativos/27569346-ciutats_europees.html'
      },
      {
        title: 'Monuments emblemàtics d’Europa',
        url: 'https://es.educaplay.com/recursos-educativos/27568478-monuments_emblematics_d_europa.html'
      },
      {
        title: 'Climes i paisatges europeus',
        url: 'https://es.educaplay.com/recursos-educativos/27570672-clima_i_paisatges_europeus.html'
      },
      {
        title: 'Grans illes d’Europa',
        url: 'https://es.educaplay.com/recursos-educativos/27578883-grans_illes_d_europa.html'
      },
      {
        title: 'Transports a Europa',
        url: 'https://www.educaplay.com/learning-resources/27579352-diferenst_tipus_de_transports.html'
      }
    ]
  }
];
