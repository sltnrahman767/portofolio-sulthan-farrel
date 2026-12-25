const MAX_ITEMS = 9;
const DEFAULT_ITEMS = [{ title: 'Brand guidelines' }, { title: 'Launch plan' }, { title: 'Moodboard' }];

const PILE_TURN = [0.5, -1.1, 1.5, -0.7, 1.2, -1.6, 0.9, -1.3, 0.6];
const BOOK_REST = [
  { x: 0.14, y: -0.004, r: 1.4 },
  { x: 0.115, y: 0.008, r: -1.1 },
  { x: 0.09, y: 0, r: 0.6 }
];
const BOOK_PEEK = [
  { x: 0.27, y: -0.016, r: 4.5 },
  { x: 0.2, y: 0.014, r: 1.2 },
  { x: 0.14, y: 0, r: -1.2 }
];
const FLAP_REST = [
  { x: 0.14, rise: 0.01, r: 2.5 },
  { x: -0.15, rise: 0.04, r: -3 },
  { x: 0, rise: 0.07, r: 0.5 },
  { x: 0.2, rise: 0.05, r: 4.5 },
  { x: -0.2, rise: 0.06, r: -4.5 },
  { x: 0.07, rise: 0.09, r: 1.5 },
  { x: -0.08, rise: 0.1, r: -2 },
  { x: 0.17, rise: 0.11, r: 3.5 },
  { x: -0.17, rise: 0.12, r: -3.5 }
];
const SPREAD_TURN = [3, -2, 2.5, -3, 1.5, -2.5, 2, -1.5, 3];
const SPREAD_DROP = [0.02, -0.03, 0.02, -0.02, 0.03, -0.02, 0.02, -0.03, 0.02];
const DROP_TURN = [-6, 4, -3, 7, -5, 3, -4, 5, -2];