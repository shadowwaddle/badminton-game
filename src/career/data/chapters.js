// The calendar. Plain data.
// A week: [month, what, options]. what: null for a training week, or a match spec.
//   match: {kind: 'match', name, foe}       one match. foe is a rival id, or null for someone you meet once.
//   tie:   {kind: 'tie', name, us, them, foe}   a team tie of five rubbers, one of them yours.
//   cup:   {kind: 'cup', name, size, pts, prize}  a knockout. seeds: rivals in the draw.
// event: a story event placed that week. Other weeks draw one from the pool.
export const TITLES = {
  1: 'Freshman year',
  2: 'Senior year',
  3: 'Crossroads',
  4: 'Breaking through',
  5: 'World tour',
};

const match = (name, foe = null, more = {}) => ({ kind: 'match', name, foe, ...more }),
  tie = (name, them, foe = null) => ({ kind: 'tie', name, them, foe }),
  cup = (name, size, seeds, pts, prize, more = {}) => ({ kind: 'cup', name, size, seeds, pts, prize, ...more }),
  wk = (month, play = null, event = null) => ({ month, play, event });

// power: the average stat of an ordinary opponent. skill: how well they play (0 Beginner, 1 Club, 2 County).
export const CHAPTERS = [
  {
    n: 1,
    year: 1,
    age: 14,
    place: 'Riverside High',
    blurb:
      'A new school, a borrowed racket and a team sheet with no room on it. Get from the junior varsity to varsity.',
    power: 3.3,
    skill: 0.72,
    target: 7,
    finalTarget: 11,
    pay: 30,
    venue: { kind: 'school', mat: 0xffd9a8, floor: 0xd8b48c, crowd: 0.18 },
    table: 'District juniors',
    school: true,
    weeks: [
      wk('Sep', match('Tryouts'), 'meet_nico'),
      wk('Sep', null, 'tryouts_eve'),
      wk('Oct', tie('JV tie', 'Hillcrest', 'priya')),
      wk('Oct'),
      wk('Nov', match('Friendly at Hillcrest', 'nico')),
      wk('Nov', tie('JV tie', 'Easton')),
      wk('Dec', match('Varsity challenge', 'x2', { flagOnWin: 'varsity' }), 'varsity_talk'),
      wk('Jan'),
      wk('Feb', null, 'district_eve'),
      wk('Mar', cup('District meet', 8, ['nico', 'priya'], 40, 90)),
    ],
  },
  {
    n: 2,
    year: 4,
    age: 17,
    place: 'Riverside High',
    blurb:
      'Three years on. The team is yours to lead if you want it, and there are strangers with lanyards in the stand.',
    power: 3.98,
    skill: 0.95,
    target: 11,
    pay: 40,
    venue: { kind: 'school', mat: 0xffd9a8, floor: 0xd8b48c, crowd: 0.35 },
    table: 'State rankings',
    school: true,
    weeks: [
      wk('Sep', null, 'captaincy'),
      wk('Sep', tie('League tie', 'Hillcrest', 'priya')),
      wk('Oct'),
      wk('Nov', match('State camp ladder', 'tomas')),
      wk('Dec', tie('League tie', 'St. Ambrose'), 'scouts'),
      wk('Jan', cup('District championships', 8, ['nico', 'priya'], 40, 90)),
      wk('Feb'),
      wk('Feb', null, 'state_eve'),
      wk(
        'Mar',
        cup('State championships', 8, ['nico', 'tomas'], 80, 160, { venue: 'national', flagOnSemi: 'state_run' }),
      ),
      wk('May', null, 'goodbye_ruth'),
    ],
  },
  {
    n: 3,
    path: 'college',
    year: 5,
    age: 18,
    place: 'Halden University',
    blurb:
      'A scholarship, lectures and team badminton. Money is tight, the coaching is clever, and your grades still count.',
    power: 4.95,
    skill: 1.08,
    target: 11,
    pay: 45,
    stipend: 12,
    venue: { kind: 'college', mat: 0xb8e0c0, floor: 0xd8b48c, crowd: 0.45 },
    table: 'National under-20',
    school: true,
    coach: 'hartwell',
    weeks: [
      wk('Sep', null, 'college_intro'),
      wk('Oct', tie('Conference tie', 'Kingsmere', 'priya')),
      wk('Nov'),
      wk('Dec', cup('Winter Invitational', 8, ['nico', 'tomas'], 50, 120)),
      wk('Jan'),
      wk('Feb', tie('Conference tie', 'Ashcombe', 'ines')),
      wk('Mar'),
      wk('Apr', match('Alumni challenge', 'anton')),
      wk('May', cup('Collegiate Championships', 8, ['nico', 'priya'], 90, 200)),
    ],
  },
  {
    n: 3,
    path: 'academy',
    year: 5,
    age: 18,
    place: 'Northlight National Academy',
    blurb:
      'Sixteen beds, one hall, a coach who does not believe in tired. Everything you do counts for more, and costs more.',
    power: 5.1,
    skill: 1.1,
    target: 11,
    pay: 45,
    stipend: 8,
    drain: 1.15,
    xp: 1.15,
    venue: { kind: 'academy', mat: 0xa8d0ff, floor: 0xb4c8f0, crowd: 0.3 },
    table: 'National under-20',
    coach: 'sallai',
    weeks: [
      wk('Sep', null, 'academy_intro'),
      wk('Oct', match('Academy ladder', 'ines')),
      wk('Nov'),
      wk('Dec', cup('Junior Nationals', 8, ['nico', 'ines'], 60, 130)),
      wk('Jan'),
      wk('Feb', match('Squad trial', 'nico')),
      wk('Mar'),
      wk('Apr', match('Visiting pro', 'anton')),
      wk('May', cup('Selection Trophy', 8, ['nico', 'tomas'], 90, 200)),
    ],
  },
  {
    n: 3,
    path: 'pro',
    year: 5,
    age: 18,
    place: 'On your own',
    blurb:
      'No team, no timetable, no safety net. Prize money pays the rent and every lesson comes out of your own pocket.',
    power: 5.0,
    skill: 1.08,
    target: 11,
    pay: 55,
    work: 1.3,
    venue: { kind: 'club', mat: 0xffffff, floor: 0xffffff, crowd: 0.4 },
    table: 'National under-20',
    weeks: [
      wk('Sep', null, 'pro_intro'),
      wk('Oct', cup('City Open', 8, ['tomas', 'priya'], 50, 130)),
      wk('Nov'),
      wk('Dec', match('Money match', 'tomas', { purse: 60 })),
      wk('Jan'),
      wk('Feb', cup('Regional Open', 8, ['nico', 'priya'], 70, 160)),
      wk('Mar'),
      wk('Apr', match('Exhibition', 'anton', { purse: 70 })),
      wk('May', cup('Northern Masters', 8, ['nico', 'ines'], 90, 220)),
    ],
  },
  {
    n: 4,
    year: 7,
    age: 20,
    place: 'The national circuit',
    blurb:
      'Grown-up draws, first flights abroad, and Nico Vale on every poster. Win the country and the world will look.',
    power: 5.9,
    skill: 1.15,
    target: 11,
    pay: 60,
    venue: { kind: 'national', mat: 0xffa9a0, floor: 0xd0a8b0, crowd: 0.7 },
    table: 'National rankings',
    weeks: [
      wk('Jan', null, 'breaking_intro'),
      wk('Feb', cup('Harbor Open', 8, ['tomas', 'ines'], 60, 200, { abroad: true })),
      wk('Mar'),
      wk('Apr', match('Club league night', 'priya')),
      wk('May', cup('Tatra Cup', 8, ['anton', 'tomas'], 70, 220, { abroad: true })),
      wk('Jun'),
      wk('Jul', match('Ranking play-off', 'ines')),
      wk('Aug'),
      wk('Sep', null, 'nationals_eve'),
      wk(
        'Oct',
        cup('National Championships', 16, ['nico', 'ines', 'priya', 'tomas'], 140, 320, {
          flagOnWin: 'national_champ',
        }),
      ),
    ],
  },
  {
    n: 5,
    year: 8,
    age: 21,
    place: 'The world tour',
    blurb:
      'Bigger halls, better players, one ranking that follows you everywhere. At the end of it all: the Concord Games.',
    power: 6.45,
    skill: 1.18,
    target: 11,
    pay: 80,
    venue: { kind: 'world', mat: 0x9a9cff, floor: 0x7078a8, crowd: 0.9 },
    table: 'World ranking',
    weeks: [
      wk('Jan', null, 'tour_intro'),
      wk('Feb', cup('Lantern Open', 8, ['ines', 'anton'], 70, 260, { tier: 'Silver' })),
      wk('Apr'),
      wk('Jun', cup('Meridian Masters', 8, ['nico', 'tomas'], 100, 360, { tier: 'Gold' })),
      wk('Aug'),
      wk('Sep', null, 'worlds_eve'),
      wk(
        'Oct',
        cup('World Championships', 16, ['nico', 'anton', 'ines', 'tomas'], 180, 600, {
          bo3: true,
          tier: 'Worlds',
          flagOnWin: 'world_champ',
        }),
      ),
      wk('Jan'),
      wk('Apr', match('Tour Finals play-off', 'anton')),
      wk('Jun', null, ['selection', 'reserve']),
      wk('Jul', tie('Games team tie', 'the Meridian squad', 'ines'), 'games_eve'),
      wk('Aug', cup('Concord Games', 8, ['nico', 'anton'], 200, 700, { bo3: true, tier: 'Games', flagOnWin: 'gold' })),
    ],
  },
];
export const chapterFor = (n, path) => CHAPTERS.find(c => c.n === n && (!c.path || c.path === path));

export const PATHS = {
  college: {
    title: 'College scholarship',
    who: 'Halden University',
    terms: ['Coach Hartwell, lessons at a fair price', 'Small stipend, team ties', 'Needs grades of 55 or better'],
  },
  academy: {
    title: 'National academy',
    who: 'Northlight',
    terms: [
      'Coach Sallai, training counts 15% more',
      'Every effort costs 15% more',
      'Needs reputation 22 or a state semi-final',
    ],
  },
  pro: {
    title: 'Turn pro early',
    who: 'Your own way',
    terms: ['Biggest prize money', 'You pay for everything', 'Open to anyone brave enough'],
  },
};

// The people in the ranking tables besides you and the rivals.
export const TABLE_RIVALS = {
  1: ['nico', 'priya'],
  2: ['nico', 'priya', 'tomas'],
  3: ['nico', 'priya', 'tomas', 'ines'],
  4: ['nico', 'priya', 'tomas', 'ines', 'anton'],
  5: ['nico', 'tomas', 'ines', 'anton'],
};
