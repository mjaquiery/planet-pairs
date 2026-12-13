/** Each theme is a set of objects with its own cartoon and photo decks. */
export const THEME_OBJECTS = {
  space: ['sun', 'mercury', 'venus', 'earth', 'moon', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune'],
  sea: [
    'whale', 'octopus', 'shark', 'turtle', 'jellyfish', 'crab', 'starfish', 'seahorse', 'dolphin',
    'clownfish', 'seal', 'lobster', 'orca', 'narwhal', 'beluga', 'walrus', 'sea-lion', 'sea-otter',
    'manatee', 'squid', 'cuttlefish', 'stingray', 'manta-ray', 'pufferfish', 'swordfish',
    'hammerhead', 'whale-shark', 'eel', 'sea-urchin', 'prawn', 'hermit-crab', 'sea-anemone',
    'sea-slug', 'oyster', 'scallop', 'anglerfish', 'flying-fish', 'blobfish', 'lionfish', 'sunfish',
    'sea-cucumber', 'blue-tang', 'angelfish', 'tuna', 'salmon', 'cod', 'nautilus', 'parrotfish',
    'sawfish', 'coral',
  ],
  birds: [
    'owl', 'penguin', 'flamingo', 'parrot', 'duck', 'swan', 'toucan', 'peacock', 'puffin', 'eagle',
    'robin', 'chicken', 'blue-tit', 'blackbird', 'sparrow', 'starling', 'magpie', 'crow', 'pigeon',
    'seagull', 'goose', 'kingfisher', 'woodpecker', 'heron', 'hummingbird', 'ostrich', 'emu',
    'kiwi', 'pelican', 'stork', 'vulture', 'falcon', 'turkey', 'wren', 'goldfinch', 'swallow',
    'cuckoo', 'budgie', 'cockatoo', 'albatross', 'pheasant', 'jay', 'bullfinch', 'canary', 'hawk',
    'kookaburra', 'crane', 'chaffinch', 'dodo', 'raven',
  ],
  numbers: [
    '1', '2', '3', '4', '5', '6', '7', '8', '9', '10',
    '11', '12', '13', '14', '15', '16', '17', '18', '19', '20',
  ],
} as const;

export type ThemeId = keyof typeof THEME_OBJECTS;
export type ObjectId = (typeof THEME_OBJECTS)[ThemeId][number];
export type NumberId = (typeof THEME_OBJECTS)['numbers'][number];
/** Objects with a picture (a cartoon and maybe photos), i.e. not numbers. */
export type PictureId = Exclude<ObjectId, NumberId>;

export const THEME_IDS = Object.keys(THEME_OBJECTS) as ThemeId[];
export const OBJECT_IDS = Object.values(THEME_OBJECTS).flat() as ObjectId[];

export const THEMES: Record<ThemeId, { name: string; sample: ObjectId }> = {
  space: { name: 'Planets', sample: 'saturn' },
  sea: { name: 'Sea', sample: 'turtle' },
  birds: { name: 'Birds', sample: 'owl' },
  numbers: { name: 'Numbers', sample: '7' },
};

export interface SpaceObject {
  id: ObjectId;
  name: string;
  /** Soft background colour for the cartoon card face. */
  colour: string;
}

const obj = (id: ObjectId, name: string, colour: string): SpaceObject => ({ id, name, colour });

const NUMBER_COLOURS = ['#ffe9a8', '#cdeffd', '#ffd6e0', '#d8f3d0', '#e6dbff', '#ffe0cc', '#d0f5ee'];

const NUMBERS = Object.fromEntries(
  THEME_OBJECTS.numbers.map((id, i) => [id, obj(id, id, NUMBER_COLOURS[i % NUMBER_COLOURS.length])]),
) as Record<NumberId, SpaceObject>;

export const OBJECTS: Record<ObjectId, SpaceObject> = {
  ...NUMBERS,
  sun: obj('sun', 'The Sun', '#ffe9a8'),
  mercury: obj('mercury', 'Mercury', '#e6dcd2'),
  venus: obj('venus', 'Venus', '#fff1c9'),
  earth: obj('earth', 'Earth', '#cdeffd'),
  moon: obj('moon', 'The Moon', '#d9dcef'),
  mars: obj('mars', 'Mars', '#ffd2c2'),
  jupiter: obj('jupiter', 'Jupiter', '#f7dfc4'),
  saturn: obj('saturn', 'Saturn', '#f5ecc2'),
  uranus: obj('uranus', 'Uranus', '#c9f4ef'),
  neptune: obj('neptune', 'Neptune', '#cbd8ff'),
  whale: obj('whale', 'Whale', '#cfe6ff'),
  octopus: obj('octopus', 'Octopus', '#ffd6e0'),
  shark: obj('shark', 'Shark', '#d4eef7'),
  turtle: obj('turtle', 'Turtle', '#d8f3d0'),
  jellyfish: obj('jellyfish', 'Jellyfish', '#e6dbff'),
  crab: obj('crab', 'Crab', '#ffe0cc'),
  starfish: obj('starfish', 'Starfish', '#fff0c4'),
  seahorse: obj('seahorse', 'Seahorse', '#d0f5ee'),
  dolphin: obj('dolphin', 'Dolphin', '#d6e9fb'),
  clownfish: obj('clownfish', 'Clownfish', '#ffe4cc'),
  seal: obj('seal', 'Seal', '#e3e6ee'),
  lobster: obj('lobster', 'Lobster', '#ffd9d2'),
  orca: obj('orca', 'Orca', '#d6e9fb'),
  narwhal: obj('narwhal', 'Narwhal', '#ffe4cc'),
  beluga: obj('beluga', 'Beluga', '#e3e6ee'),
  walrus: obj('walrus', 'Walrus', '#ffd9d2'),
  'sea-lion': obj('sea-lion', 'Sea lion', '#d8f3d0'),
  'sea-otter': obj('sea-otter', 'Sea otter', '#e6dbff'),
  manatee: obj('manatee', 'Manatee', '#fff0c4'),
  squid: obj('squid', 'Squid', '#d0f5ee'),
  cuttlefish: obj('cuttlefish', 'Cuttlefish', '#ffd6e0'),
  stingray: obj('stingray', 'Stingray', '#efe3d2'),
  'manta-ray': obj('manta-ray', 'Manta ray', '#dcecff'),
  pufferfish: obj('pufferfish', 'Pufferfish', '#fff3c2'),
  swordfish: obj('swordfish', 'Swordfish', '#d4f0ec'),
  hammerhead: obj('hammerhead', 'Hammerhead shark', '#ffe6c8'),
  'whale-shark': obj('whale-shark', 'Whale shark', '#d6e9fb'),
  eel: obj('eel', 'Eel', '#ffe4cc'),
  'sea-urchin': obj('sea-urchin', 'Sea urchin', '#e3e6ee'),
  prawn: obj('prawn', 'Prawn', '#ffd9d2'),
  'hermit-crab': obj('hermit-crab', 'Hermit crab', '#d8f3d0'),
  'sea-anemone': obj('sea-anemone', 'Sea anemone', '#e6dbff'),
  'sea-slug': obj('sea-slug', 'Sea slug', '#fff0c4'),
  oyster: obj('oyster', 'Oyster', '#d0f5ee'),
  scallop: obj('scallop', 'Scallop', '#ffd6e0'),
  anglerfish: obj('anglerfish', 'Anglerfish', '#efe3d2'),
  'flying-fish': obj('flying-fish', 'Flying fish', '#dcecff'),
  blobfish: obj('blobfish', 'Blobfish', '#fff3c2'),
  lionfish: obj('lionfish', 'Lionfish', '#d4f0ec'),
  sunfish: obj('sunfish', 'Sunfish', '#ffe6c8'),
  'sea-cucumber': obj('sea-cucumber', 'Sea cucumber', '#d6e9fb'),
  'blue-tang': obj('blue-tang', 'Blue tang', '#ffe4cc'),
  angelfish: obj('angelfish', 'Angelfish', '#e3e6ee'),
  tuna: obj('tuna', 'Tuna', '#ffd9d2'),
  salmon: obj('salmon', 'Salmon', '#d8f3d0'),
  cod: obj('cod', 'Cod', '#e6dbff'),
  nautilus: obj('nautilus', 'Nautilus', '#fff0c4'),
  parrotfish: obj('parrotfish', 'Parrotfish', '#d0f5ee'),
  sawfish: obj('sawfish', 'Sawfish', '#ffd6e0'),
  coral: obj('coral', 'Coral', '#efe3d2'),
  owl: obj('owl', 'Owl', '#efe3d2'),
  penguin: obj('penguin', 'Penguin', '#dcecff'),
  flamingo: obj('flamingo', 'Flamingo', '#ffe0ea'),
  parrot: obj('parrot', 'Parrot', '#d6f5d6'),
  duck: obj('duck', 'Duck', '#fff3c2'),
  swan: obj('swan', 'Swan', '#d3ecfa'),
  toucan: obj('toucan', 'Toucan', '#ffe6c8'),
  peacock: obj('peacock', 'Peacock', '#d4f0ec'),
  puffin: obj('puffin', 'Puffin', '#dfe7f2'),
  eagle: obj('eagle', 'Eagle', '#d9ecff'),
  robin: obj('robin', 'Robin', '#e7f3d9'),
  chicken: obj('chicken', 'Chicken', '#fff1d6'),
  'blue-tit': obj('blue-tit', 'Blue tit', '#d6e9fb'),
  blackbird: obj('blackbird', 'Blackbird', '#ffe4cc'),
  sparrow: obj('sparrow', 'Sparrow', '#e3e6ee'),
  starling: obj('starling', 'Starling', '#ffd9d2'),
  magpie: obj('magpie', 'Magpie', '#d8f3d0'),
  crow: obj('crow', 'Crow', '#e6dbff'),
  pigeon: obj('pigeon', 'Pigeon', '#fff0c4'),
  seagull: obj('seagull', 'Seagull', '#d0f5ee'),
  goose: obj('goose', 'Goose', '#ffd6e0'),
  kingfisher: obj('kingfisher', 'Kingfisher', '#efe3d2'),
  woodpecker: obj('woodpecker', 'Woodpecker', '#dcecff'),
  heron: obj('heron', 'Heron', '#fff3c2'),
  hummingbird: obj('hummingbird', 'Hummingbird', '#d4f0ec'),
  ostrich: obj('ostrich', 'Ostrich', '#ffe6c8'),
  emu: obj('emu', 'Emu', '#d6e9fb'),
  kiwi: obj('kiwi', 'Kiwi', '#ffe4cc'),
  pelican: obj('pelican', 'Pelican', '#e3e6ee'),
  stork: obj('stork', 'Stork', '#ffd9d2'),
  vulture: obj('vulture', 'Vulture', '#d8f3d0'),
  falcon: obj('falcon', 'Falcon', '#e6dbff'),
  turkey: obj('turkey', 'Turkey', '#fff0c4'),
  wren: obj('wren', 'Wren', '#d0f5ee'),
  goldfinch: obj('goldfinch', 'Goldfinch', '#ffd6e0'),
  swallow: obj('swallow', 'Swallow', '#efe3d2'),
  cuckoo: obj('cuckoo', 'Cuckoo', '#dcecff'),
  budgie: obj('budgie', 'Budgie', '#fff3c2'),
  cockatoo: obj('cockatoo', 'Cockatoo', '#d4f0ec'),
  albatross: obj('albatross', 'Albatross', '#ffe6c8'),
  pheasant: obj('pheasant', 'Pheasant', '#d6e9fb'),
  jay: obj('jay', 'Jay', '#ffe4cc'),
  bullfinch: obj('bullfinch', 'Bullfinch', '#e3e6ee'),
  canary: obj('canary', 'Canary', '#ffd9d2'),
  hawk: obj('hawk', 'Hawk', '#d8f3d0'),
  kookaburra: obj('kookaburra', 'Kookaburra', '#e6dbff'),
  crane: obj('crane', 'Crane', '#fff0c4'),
  chaffinch: obj('chaffinch', 'Chaffinch', '#d0f5ee'),
  dodo: obj('dodo', 'Dodo', '#ffd6e0'),
  raven: obj('raven', 'Raven', '#efe3d2'),
};
