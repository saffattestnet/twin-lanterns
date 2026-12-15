// Level catalogue for The Twin Lanterns.
// Each difference is a circle in the shared 600x450 picture space; the
// painter in art.js changes exactly that detail in the twin picture.
export const PICTURE_W = 600;
export const PICTURE_H = 450;

export const LEVELS = [
  {
    id: 'harbor', name: 'Harbor Dawn', icon: '⚓', seconds: 180,
    blurb: 'Lighthouse, sails and first light',
    diffs: [
      { id: 'sun', x: 498, y: 80, r: 40, label: 'the sun changed colour' },
      { id: 'lamp', x: 92, y: 118, r: 34, label: 'the lighthouse lamp went out' },
      { id: 'bird', x: 402, y: 86, r: 32, label: 'a gull is missing' },
      { id: 'roof', x: 196, y: 228, r: 36, label: 'a cottage roof changed colour' },
      { id: 'sail', x: 318, y: 292, r: 42, label: 'the big sail changed colour' },
      { id: 'flag', x: 462, y: 322, r: 32, label: 'the little boat lost its flag' },
      { id: 'cat', x: 150, y: 392, r: 34, label: 'the dock cat vanished' },
    ],
  },
  {
    id: 'forest', name: 'Mushroom Hollow', icon: '🍄', seconds: 200,
    blurb: 'A cottage among giant toadstools',
    diffs: [
      { id: 'cap', x: 96, y: 150, r: 40, label: 'the tall toadstool changed colour' },
      { id: 'smoke', x: 318, y: 118, r: 34, label: 'the chimney smoke is gone' },
      { id: 'owl', x: 508, y: 132, r: 34, label: 'the owl left its branch' },
      { id: 'door', x: 268, y: 312, r: 36, label: 'the cottage door changed colour' },
      { id: 'window', x: 348, y: 272, r: 32, label: 'a round window went dark' },
      { id: 'lantern', x: 430, y: 300, r: 32, label: 'the path lantern changed colour' },
      { id: 'flowers', x: 120, y: 392, r: 38, label: 'the flower patch changed colour' },
      { id: 'stone', x: 300, y: 406, r: 32, label: 'a stepping stone is missing' },
    ],
  },
  {
    id: 'market', name: 'Lantern Night Market', icon: '🏮', seconds: 210,
    blurb: 'Stalls, strings of light and sweet stalls',
    diffs: [
      { id: 'moon', x: 520, y: 70, r: 38, label: 'the moon flipped around' },
      { id: 'awning', x: 130, y: 196, r: 40, label: 'a stall awning changed stripes' },
      { id: 'banner', x: 300, y: 128, r: 36, label: 'the festival banner is missing' },
      { id: 'lantern', x: 452, y: 168, r: 32, label: 'a hanging lantern changed colour' },
      { id: 'fruit', x: 128, y: 322, r: 38, label: 'the fruit pile changed colour' },
      { id: 'cat', x: 316, y: 356, r: 34, label: 'the market cat moved away' },
      { id: 'sign', x: 470, y: 286, r: 34, label: 'the tea sign lost its cup' },
      { id: 'bulb', x: 186, y: 104, r: 32, label: 'a string-light bulb went out' },
    ],
  },
  {
    id: 'alpine', name: 'Alpine Express', icon: '🚂', seconds: 225,
    blurb: 'A little train under snowy peaks',
    diffs: [
      { id: 'flag', x: 512, y: 96, r: 32, label: 'the summit flag changed colour' },
      { id: 'smoke', x: 168, y: 196, r: 36, label: 'a smoke puff is missing' },
      { id: 'engine', x: 150, y: 306, r: 40, label: 'the engine changed colour' },
      { id: 'signal', x: 392, y: 262, r: 30, label: 'the signal light changed' },
      { id: 'clock', x: 500, y: 214, r: 32, label: 'the station clock tells a new time' },
      { id: 'window', x: 300, y: 306, r: 32, label: 'a carriage window went dark' },
      { id: 'pine', x: 64, y: 250, r: 36, label: 'a pine lost its snow' },
      { id: 'case', x: 462, y: 386, r: 34, label: 'a suitcase changed colour' },
      { id: 'bird', x: 330, y: 84, r: 30, label: 'a mountain bird is missing' },
    ],
  },
  {
    id: 'reef', name: 'Coral Reef', icon: '🐢', seconds: 225,
    blurb: 'Turtles, treasure and a shy octopus',
    diffs: [
      { id: 'turtle', x: 150, y: 130, r: 42, label: 'the turtle lost a shell spot' },
      { id: 'fish', x: 420, y: 110, r: 38, label: 'a fish in the school changed colour' },
      { id: 'bubbles', x: 512, y: 190, r: 32, label: 'some bubbles are missing' },
      { id: 'seahorse', x: 84, y: 286, r: 34, label: 'the seahorse turned around' },
      { id: 'chest', x: 300, y: 386, r: 40, label: 'the treasure chest closed' },
      { id: 'star', x: 452, y: 402, r: 34, label: 'the starfish vanished' },
      { id: 'coral', x: 520, y: 330, r: 38, label: 'the tall coral changed colour' },
      { id: 'hat', x: 392, y: 300, r: 36, label: 'the octopus lost its hat' },
      { id: 'pearl', x: 170, y: 402, r: 32, label: 'the clam lost its pearl' },
    ],
  },
  {
    id: 'castle', name: 'Clockwork Castle Fair', icon: '🏰', seconds: 240,
    blurb: 'Balloons, gears and a fountain of stars',
    diffs: [
      { id: 'clock', x: 300, y: 128, r: 38, label: 'the castle clock tells a new time' },
      { id: 'flag', x: 118, y: 84, r: 32, label: 'a tower flag changed colour' },
      { id: 'balloon', x: 486, y: 110, r: 36, label: 'a fair balloon is missing' },
      { id: 'kite', x: 420, y: 196, r: 32, label: 'the kite changed colour' },
      { id: 'window', x: 196, y: 230, r: 30, label: 'a tower window went dark' },
      { id: 'gear', x: 392, y: 272, r: 34, label: 'the garden gear changed colour' },
      { id: 'fountain', x: 300, y: 352, r: 40, label: 'the fountain water changed colour' },
      { id: 'banner', x: 130, y: 320, r: 34, label: 'a fair banner is missing' },
      { id: 'cat', x: 500, y: 392, r: 32, label: 'the castle cat slipped away' },
      { id: 'hedge', x: 92, y: 402, r: 36, label: 'the hedge animal changed shape' },
    ],
  },
];

export const SCORE = {
  found: 100,
  streakStep: 25,
  hintCost: 40,
  mistakeSeconds: 5,
  timeBonusPerSecond: 2,
  perfectBonus: 250,
};
