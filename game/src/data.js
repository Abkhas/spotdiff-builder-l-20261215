// THE TWO BAKERIES — data. Counts are computed, never retyped:
// 5 districts x 4 bakeries = 20 bakeries, 12 changed details each
// + 20 finale lies = 260, 10 lookalike pastries each = 200,
// 24 change classes. The priced decision sits on the cover:
// bank the dawn takings +900, or carry them x2 for 1,800 and
// lose the 900 if the next bakery beats the clock.
export const DISTRICTS = [
  { name: 'Flour Lane',   wall: ['#f7e3bd', '#e8b877'], awning: '#c0392b', accent: '#7a3b12' },
  { name: 'Canal Steps',  wall: ['#d9ecd9', '#8fc49a'], awning: '#1f7a6d', accent: '#14524a' },
  { name: 'Bell Square',  wall: ['#f6d9d2', '#e39a8a'], awning: '#8e44ad', accent: '#5b2a6e' },
  { name: 'Harbour Row',  wall: ['#d3e6f5', '#7fb0d9'], awning: '#2456a6', accent: '#173a6e' },
  { name: 'Oven Court',   wall: ['#3a3358', '#191430'], awning: '#f2c14e', accent: '#ffd98a' },
];
export const PER_DISTRICT = 4;
export const FINALE_LIES = 20;
export const LOOKALIKES_EACH = 10;
export const CLASSES = [
  'sign letter', 'oven flame', 'baker hat stripe', 'cat collar bell',
  'scale needle', 'jar label', 'clock hands', 'bunting flag',
  'loaf score marks', 'window plant', 'sack stencil', 'kettle steam',
  'price card number', 'rolling pin', 'chalk menu line', 'lantern glow',
  'bicycle basket', 'pigeon feather', 'awning stripe', 'tray croissant',
  'door wreath', 'chimney smoke', 'apron pocket', 'dawn bell rope',
];
// 12 anchors per bakery, panel-normalised. Same big object in both
// pictures, exactly one detail off — findable, never pixel-hunting.
export const DIFFS = [
  { x: .50, y: .09, r: .12, label: 'the sign',    sentence: 'The sign lost its last letter in the twin — FLOUR LANE reads FLOUR LANF.' },
  { x: .18, y: .34, r: .12, label: 'the oven',    sentence: 'The oven flame died in the twin.' },
  { x: .50, y: .42, r: .11, label: 'the baker',   sentence: 'The baker\'s hat gained a red stripe.' },
  { x: .84, y: .80, r: .10, label: 'the cat',     sentence: 'The cat lost the bell on her collar.' },
  { x: .70, y: .58, r: .10, label: 'the scales',  sentence: 'The scale needle swung from 2 to 5.' },
  { x: .30, y: .58, r: .10, label: 'the jars',    sentence: 'The middle jar label changed from JAM to HAM.' },
  { x: .88, y: .24, r: .09, label: 'the clock',   sentence: 'The clock jumped from 5:55 to 6:55.' },
  { x: .50, y: .20, r: .11, label: 'the bunting', sentence: 'One bunting flag turned from red to teal.' },
  { x: .38, y: .78, r: .11, label: 'the loaves',  sentence: 'The big loaf lost one of its score marks.' },
  { x: .10, y: .62, r: .09, label: 'the plant',   sentence: 'The window plant flowered in the twin.' },
  { x: .62, y: .84, r: .10, label: 'the sack',    sentence: 'The flour sack stencil reads 50 in one, 05 in the twin.' },
  { x: .94, y: .50, r: .08, label: 'the kettle',  sentence: 'The kettle stopped steaming in the twin.' },
];
export const COUNTS = {
  districts: DISTRICTS.length,
  bakeries: DISTRICTS.length * PER_DISTRICT,
  each: DIFFS.length,
  changed: DISTRICTS.length * PER_DISTRICT * DIFFS.length + FINALE_LIES,
  lookalikes: DISTRICTS.length * PER_DISTRICT * LOOKALIKES_EACH,
  classes: CLASSES.length,
};
export const SUSPECTS = [
  { name: 'Mabel the baker', price: 900, note: 'keys to every oven', guilty: false },
  { name: 'Piotr, dawn rival', price: 600, note: 'flour on his cuffs', guilty: true },
  { name: 'The cat', price: 300, note: 'asleep on the sacks', guilty: false },
];
export const BANK = 900;
