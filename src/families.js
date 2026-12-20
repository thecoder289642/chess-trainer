// Openings trainer library: opening families, each with named variations.
// `side` is who "owns" the opening (White for an attack, Black for a defence); every family can be
// trained as either colour. `moves` is the family's starting position; each variation's `moves` is a
// full SAN sequence from the start position. "Random" (from the base) is added by the app.
// `course` links a Learn course in lessons.js. scripts/check-lessons.mjs checks every move is legal.
export const FAMILIES = [
  {
    id: 'sicilian', name: 'Sicilian Defence', side: 'black', moves: 'e4 c5', group: 'e4',
    blurb: 'The most popular answer to 1.e4. Black fights for d4 from the side and plays for a win.',
    vars: [
      { name: 'Najdorf', moves: 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6' },
      { name: 'Dragon', moves: 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6' },
      { name: 'Classical', moves: 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 Nc6' },
      { name: 'Sveshnikov', moves: 'e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 e5' },
      { name: 'Accelerated Dragon', moves: 'e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6' },
      { name: 'Taimanov', moves: 'e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nc6' },
      { name: 'Kan', moves: 'e4 c5 Nf3 e6 d4 cxd4 Nxd4 a6' },
      { name: 'Rossolimo', moves: 'e4 c5 Nf3 Nc6 Bb5' },
      { name: 'Alapin', moves: 'e4 c5 c3', course: 'alapin' },
      { name: 'Smith-Morra Gambit', moves: 'e4 c5 d4 cxd4 c3' },
      { name: 'Grand Prix Attack', moves: 'e4 c5 Nc3 Nc6 f4' },
      { name: 'Closed Sicilian', moves: 'e4 c5 Nc3 Nc6 g3' },
    ],
  },
  {
    id: 'caro', name: 'Caro-Kann Defence', side: 'black', moves: 'e4 c6', group: 'e4',
    blurb: 'Solid and sound: ...d5 next, and the light bishop gets out before ...e6.',
    vars: [
      { name: 'Classical', moves: 'e4 c6 d4 d5 Nc3 dxe4 Nxe4 Bf5', course: 'caro' },
      { name: 'Karpov', moves: 'e4 c6 d4 d5 Nc3 dxe4 Nxe4 Nd7' },
      { name: 'Advance', moves: 'e4 c6 d4 d5 e5', course: 'caro-adv' },
      { name: 'Exchange', moves: 'e4 c6 d4 d5 exd5 cxd5 Bd3' },
      { name: 'Panov Attack', moves: 'e4 c6 d4 d5 exd5 cxd5 c4' },
      { name: 'Two Knights', moves: 'e4 c6 Nc3 d5 Nf3' },
      { name: 'Fantasy', moves: 'e4 c6 d4 d5 f3' },
      { name: 'Martian Gambit', moves: 'e4 c6 d4 d5 Nc3 dxe4 Nxe4 Bf5 Ng5 Bg6 N1f3 h6 Ne6', course: 'martian' },
    ],
  },
  {
    id: 'french', name: 'French Defence', side: 'black', moves: 'e4 e6', group: 'e4',
    blurb: 'A pawn chain and counter-play with ...c5. Solid, but the light bishop needs care.',
    vars: [
      { name: 'Advance', moves: 'e4 e6 d4 d5 e5', course: 'french-adv' },
      { name: 'Winawer', moves: 'e4 e6 d4 d5 Nc3 Bb4' },
      { name: 'Classical', moves: 'e4 e6 d4 d5 Nc3 Nf6' },
      { name: 'Rubinstein', moves: 'e4 e6 d4 d5 Nc3 dxe4' },
      { name: 'Tarrasch', moves: 'e4 e6 d4 d5 Nd2' },
      { name: 'Exchange', moves: 'e4 e6 d4 d5 exd5 exd5' },
    ],
  },
  {
    id: 'scandi', name: 'Scandinavian Defence', side: 'black', moves: 'e4 d5', group: 'e4',
    blurb: 'Hit e4 at once. Simple structures and little theory.',
    vars: [
      { name: '3...Qa5 main line', moves: 'e4 d5 exd5 Qxd5 Nc3 Qa5', course: 'scandi' },
      { name: '3...Qd6', moves: 'e4 d5 exd5 Qxd5 Nc3 Qd6' },
      { name: '3...Qd8', moves: 'e4 d5 exd5 Qxd5 Nc3 Qd8' },
      { name: 'Modern 2...Nf6', moves: 'e4 d5 exd5 Nf6' },
      { name: 'Icelandic Gambit', moves: 'e4 d5 exd5 Nf6 c4 e6' },
    ],
  },
  {
    id: 'pirc', name: 'Pirc & Modern', side: 'black', moves: 'e4 d6', group: 'e4',
    blurb: 'Let White build a centre, fianchetto, then strike back with ...e5 or ...c5.',
    vars: [
      { name: 'Pirc: Classical', moves: 'e4 d6 d4 Nf6 Nc3 g6 Nf3 Bg7 Be2', course: 'pirc' },
      { name: 'Pirc: Austrian Attack', moves: 'e4 d6 d4 Nf6 Nc3 g6 f4' },
      { name: 'Pirc: 150 Attack', moves: 'e4 d6 d4 Nf6 Nc3 g6 Be3', course: 'vs-pirc' },
      { name: 'Modern (1...g6)', moves: 'e4 g6 d4 Bg7 Nc3 d6' },
    ],
  },
  {
    id: 'alekhine', name: 'Alekhine Defence', side: 'black', moves: 'e4 Nf6', group: 'e4',
    blurb: 'Tempt White’s pawns forward, then attack them.',
    vars: [
      { name: 'Modern', moves: 'e4 Nf6 e5 Nd5 d4 d6 Nf3', course: 'alekhine' },
      { name: 'Four Pawns Attack', moves: 'e4 Nf6 e5 Nd5 d4 d6 c4 Nb6 f4' },
      { name: 'Exchange', moves: 'e4 Nf6 e5 Nd5 d4 d6 c4 Nb6 exd6' },
    ],
  },
  {
    id: 'italian', name: 'Italian Game', side: 'white', moves: 'e4 e5 Nf3 Nc6 Bc4', group: 'e4e5',
    blurb: 'Bc4 aims at f7. Calm c3 + d3 plans or sharp tactics.',
    vars: [
      { name: 'Giuoco Pianissimo', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3', course: 'italian' },
      { name: 'Giuoco Piano 5.d4', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4' },
      { name: 'Evans Gambit', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 b4' },
      { name: 'Two Knights', moves: 'e4 e5 Nf3 Nc6 Bc4 Nf6' },
      { name: 'Two Knights: 4.Ng5', moves: 'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Na5' },
      { name: 'Fried Liver', moves: 'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7' },
      { name: 'Traxler Counterattack', moves: 'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Bc5' },
    ],
  },
  {
    id: 'ruy', name: 'Ruy Lopez', side: 'white', moves: 'e4 e5 Nf3 Nc6 Bb5', group: 'e4e5',
    blurb: 'Pressure on the e5 defender. The most deeply studied 1.e4 e5 opening.',
    vars: [
      { name: 'Closed (Morphy)', moves: 'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7' },
      { name: 'Berlin', moves: 'e4 e5 Nf3 Nc6 Bb5 Nf6' },
      { name: 'Open', moves: 'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Nxe4' },
      { name: 'Marshall Attack', moves: 'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 O-O c3 d5' },
      { name: 'Exchange', moves: 'e4 e5 Nf3 Nc6 Bb5 a6 Bxc6' },
      { name: 'Schliemann', moves: 'e4 e5 Nf3 Nc6 Bb5 f5' },
    ],
  },
  {
    id: 'scotch', name: 'Scotch Game', side: 'white', moves: 'e4 e5 Nf3 Nc6 d4', group: 'e4e5',
    blurb: 'Open the centre with 3.d4. Fast development and clear plans.',
    vars: [
      { name: 'Mieses (4...Nf6)', moves: 'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nf6', course: 'scotch' },
      { name: 'Classical (4...Bc5)', moves: 'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bc5' },
      { name: 'Steinitz (4...Qh4)', moves: 'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Qh4' },
      { name: 'Scotch Gambit', moves: 'e4 e5 Nf3 Nc6 d4 exd4 Bc4', course: 'scotch-gambit' },
    ],
  },
  {
    id: 'petrov', name: 'Petrov Defence', side: 'black', moves: 'e4 e5 Nf3 Nf6', group: 'e4e5',
    blurb: 'Counter-attack e4 instead of defending e5. Very solid.',
    vars: [
      { name: 'Classical 3.Nxe5', moves: 'e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4' },
      { name: 'Steinitz 3.d4', moves: 'e4 e5 Nf3 Nf6 d4' },
      { name: 'Stafford Gambit', moves: 'e4 e5 Nf3 Nf6 Nxe5 Nc6' },
    ],
  },
  {
    id: 'vienna', name: 'Vienna Game', side: 'white', moves: 'e4 e5 Nc3', group: 'e4e5',
    blurb: 'Nc3 first keeps f4 ideas in reserve. Flexible and less theory than the Ruy.',
    vars: [
      { name: 'Vienna Gambit', moves: 'e4 e5 Nc3 Nf6 f4' },
      { name: '2...Nf6 3.Bc4', moves: 'e4 e5 Nc3 Nf6 Bc4' },
      { name: '2...Nc6', moves: 'e4 e5 Nc3 Nc6' },
      { name: '2...Bc5', moves: 'e4 e5 Nc3 Bc5' },
    ],
  },
  {
    id: 'kings-gambit', name: 'King’s Gambit', side: 'white', moves: 'e4 e5 f4', group: 'e4e5',
    blurb: 'The romantic classic: open the f-file at the cost of a pawn.',
    vars: [
      { name: 'Accepted', moves: 'e4 e5 f4 exf4 Nf3' },
      { name: 'Declined (2...Bc5)', moves: 'e4 e5 f4 Bc5' },
      { name: 'Falkbeer (2...d5)', moves: 'e4 e5 f4 d5' },
    ],
  },
  {
    id: 'qg', name: 'Queen’s Gambit', side: 'white', moves: 'd4 d5 c4', group: 'd4',
    blurb: 'Offer the c-pawn to pull Black away from the centre. Classical and principled.',
    vars: [
      { name: 'Declined', moves: 'd4 d5 c4 e6 Nc3 Nf6' },
      { name: 'Accepted', moves: 'd4 d5 c4 dxc4' },
      { name: 'Slav', moves: 'd4 d5 c4 c6' },
      { name: 'Semi-Slav', moves: 'd4 d5 c4 c6 Nf3 Nf6 Nc3 e6' },
      { name: 'Tarrasch', moves: 'd4 d5 c4 e6 Nc3 c5' },
      { name: 'Albin Countergambit', moves: 'd4 d5 c4 e5' },
    ],
  },
  {
    id: 'london', name: 'London System', side: 'white', moves: 'd4', group: 'd4',
    blurb: 'The same setup against everything: d4, Bf4, e3, c3, Nd2.',
    vars: [
      { name: 'vs 1...d5', moves: 'd4 d5 Bf4', course: 'london' },
      { name: 'vs 1...Nf6', moves: 'd4 Nf6 Bf4' },
      { name: 'vs King’s Indian setup', moves: 'd4 Nf6 Bf4 g6' },
      { name: 'Jobava London', moves: 'd4 d5 Nc3 Nf6 Bf4' },
    ],
  },
  {
    id: 'kid', name: 'King’s Indian Defence', side: 'black', moves: 'd4 Nf6 c4 g6', group: 'd4',
    blurb: 'Concede the centre, then attack on the kingside with ...e5 and ...f5.',
    vars: [
      { name: 'Classical', moves: 'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5', course: 'kid' },
      { name: 'Sämisch', moves: 'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f3' },
      { name: 'Four Pawns Attack', moves: 'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f4' },
      { name: 'Fianchetto', moves: 'd4 Nf6 c4 g6 Nf3 Bg7 g3' },
    ],
  },
  {
    id: 'nimzo', name: 'Nimzo-Indian Defence', side: 'black', moves: 'd4 Nf6 c4 e6 Nc3 Bb4', group: 'd4',
    blurb: 'Pin the c3 knight and fight for e4 with pieces.',
    vars: [
      { name: 'Rubinstein (4.e3)', moves: 'd4 Nf6 c4 e6 Nc3 Bb4 e3' },
      { name: 'Classical (4.Qc2)', moves: 'd4 Nf6 c4 e6 Nc3 Bb4 Qc2' },
      { name: 'Sämisch (4.a3)', moves: 'd4 Nf6 c4 e6 Nc3 Bb4 a3 Bxc3+ bxc3' },
    ],
  },
  {
    id: 'grunfeld', name: 'Grünfeld Defence', side: 'black', moves: 'd4 Nf6 c4 g6 Nc3 d5', group: 'd4',
    blurb: 'Let White build a big centre, then blow it up with ...c5 and the g7 bishop.',
    vars: [
      { name: 'Exchange', moves: 'd4 Nf6 c4 g6 Nc3 d5 cxd5 Nxd5 e4 Nxc3 bxc3 Bg7' },
      { name: 'Russian (Qb3)', moves: 'd4 Nf6 c4 g6 Nc3 d5 Nf3 Bg7 Qb3' },
      { name: '4.Bf4', moves: 'd4 Nf6 c4 g6 Nc3 d5 Bf4' },
    ],
  },
  {
    id: 'dutch', name: 'Dutch Defence', side: 'black', moves: 'd4 f5', group: 'd4',
    blurb: 'Grab e4 with the f-pawn and aim for a kingside attack.',
    vars: [
      { name: 'Leningrad', moves: 'd4 f5 g3 Nf6 Bg2 g6' },
      { name: 'Stonewall', moves: 'd4 f5 g3 Nf6 Bg2 e6 Nf3 d5' },
      { name: 'Staunton Gambit', moves: 'd4 f5 e4' },
    ],
  },
  {
    id: 'english', name: 'English Opening', side: 'white', moves: 'c4', group: 'flank',
    blurb: 'Control d5 from the side. Often a reversed Sicilian.',
    vars: [
      { name: 'Reversed Sicilian (1...e5)', moves: 'c4 e5 Nc3 Nf6' },
      { name: 'Symmetrical (1...c5)', moves: 'c4 c5 Nc3 Nc6' },
      { name: 'Anglo-Indian (1...Nf6)', moves: 'c4 Nf6 Nc3 e6' },
      { name: 'vs ...d6 setup', moves: 'c4 d6', course: 'flank' },
    ],
  },
];

export const GROUPS = [
  { key: 'e4', label: '1.e4 defences' },
  { key: 'e4e5', label: '1.e4 e5 openings' },
  { key: 'd4', label: '1.d4 openings' },
  { key: 'flank', label: 'Flank openings' },
];
