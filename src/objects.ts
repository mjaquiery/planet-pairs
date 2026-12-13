/** Each theme is a set of objects with its own cartoon and photo decks. */
export const THEME_OBJECTS = {
  space: ['sun', 'mercury', 'venus', 'earth', 'moon', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune'],
  sea: ['whale', 'octopus', 'shark', 'turtle', 'jellyfish', 'crab', 'starfish', 'seahorse', 'dolphin', 'clownfish', 'seal', 'lobster'],
  birds: ['owl', 'penguin', 'flamingo', 'parrot', 'duck', 'swan', 'toucan', 'peacock', 'puffin', 'eagle', 'robin', 'chicken'],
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
};
