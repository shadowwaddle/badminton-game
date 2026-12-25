// Who is in the story: looks, rivals, coaches, family. Plain data.
export const KITS = {
  blue: { label: 'Blue', shirt: 0x35609c, dark: 0x1c3560, shorts: 0xf1e7d2 },
  green: { label: 'Green', shirt: 0x2f7d5c, dark: 0x17452f, shorts: 0xf1e7d2 },
  gold: { label: 'Gold', shirt: 0xd99a2b, dark: 0x7a5210, shorts: 0x2a2f49 },
  violet: { label: 'Violet', shirt: 0x6d4fa8, dark: 0x3a2763, shorts: 0xf1e7d2 },
  black: { label: 'Black', shirt: 0x2b2e38, dark: 0x101218, shorts: 0x23252e },
  white: { label: 'White', shirt: 0xe9e6dc, dark: 0x8b93a8, shorts: 0x2a2f49 },
};
export const SKINS = [0xf2c9a0, 0xe0ac7e, 0xd6956a, 0xb5754a, 0x8d5534, 0x5e3823];
export const HAIRS = [0x1a1210, 0x3f2117, 0x7a4a22, 0xb9863c, 0x8c3b22, 0x9aa0ac];
export const HAIR_STYLES = ['short', 'spiky', 'bun', 'ponytail', 'buzz', 'long'];

// look(woman, skin, hair, style, shirt, dark, extras)
function look(name, woman, skin, hair, hairStyle, shirt, dark, more = {}) {
  return {
    woman,
    skin,
    hair,
    hairStyle,
    headband: null,
    glasses: false,
    shirt,
    dark,
    shorts: woman ? 0x23252e : 0x2a2f49,
    trim: 0xf5e6c6,
    sock: 0xf5eee0,
    shoe: 0xe9e2d2,
    name: name.split(' ').at(-1).toUpperCase().slice(0, 9),
    number: '7',
    ...more,
  };
}

export const STYLES = {
  allrounder: { label: 'All-rounder', note: 'No favourite, no weakness.', stats: {}, mind: {} },
  smasher: {
    label: 'Smasher',
    note: 'Hits down at everything. Tires, and sprays.',
    stats: { smash: 1, jump: 2, control: -2, stamina: -1, footwork: -1 },
    mind: { attack: 0.25, smart: -0.05 },
  },
  wall: {
    label: 'Wall',
    note: 'Gets everything back and waits for your mistake.',
    stats: { stamina: 1, footwork: 1, control: 1, smash: -2, jump: -2 },
    mind: { attack: -0.25, react: -0.02 },
  },
  trickster: {
    label: 'Trickster',
    note: 'Holds the shot and sends you the wrong way.',
    stats: { control: 2, timing: 1, speed: -1, smash: -1, stamina: -1 },
    mind: { smart: 0.25, attack: -0.05 },
  },
  runner: {
    label: 'Runner',
    note: 'Very quick to everything, light on power.',
    stats: { speed: 1, footwork: 2, smash: -2, control: -1 },
    mind: { speed: 0.1, attack: -0.1 },
  },
};

// The rivals who come back. `edge` is how far above the standard of their chapter they play.
export const RIVALS = {
  nico: {
    name: 'Nico Vale',
    short: 'Nico',
    style: 'allrounder',
    edge: 0.2,
    blurb: 'Your age. His father played for the country and mentions it.',
    look: look('Nico Vale', false, SKINS[1], HAIRS[1], 'spiky', 0xc24a44, 0x7a2024, {
      headband: 0xf5f0e0,
      number: '1',
    }),
    lines: {
      cold: [
        'Try to make it last. I warmed up properly.',
        "You're still doing this? Good for you, I suppose.",
        'My dad is watching, so this will be quick.',
      ],
      wary: [
        'I watched your last match. Twice. Do not read anything into it.',
        'No talking. I talk after.',
        'You move differently now. I noticed. So what.',
      ],
      warm: [
        'Good. It is you. I was getting bored.',
        'Whoever loses buys noodles. I am not that hungry, so lose.',
        'Play your best. If you hold back I will know.',
      ],
      won: ['Last time was {score} to me at {where}. I liked it.', '{score}, at {where}. Shall we do that again?'],
      lost: [
        'You beat me {score} at {where}. I have not thought about it. Much.',
        '{score} at {where}. I wrote it on the fridge. It comes down today.',
      ],
    },
  },
  priya: {
    name: 'Priya Nair',
    short: 'Priya',
    style: 'runner',
    edge: 0,
    blurb: 'Talks from the knock-up to the handshake. Never tired.',
    look: look('Priya Nair', true, SKINS[3], HAIRS[0], 'ponytail', 0xd8702e, 0x7d3a10, { headband: 0x2f7d5c }),
    lines: {
      cold: ['I was going to be nice today and then I remembered.', 'Fine. No chat. Watch me not chat.'],
      wary: ['New grip? I always notice grips. Is that rude?', 'I had two breakfasts, so. Be warned.'],
      warm: [
        'You! Okay, play, then tell me everything after.',
        'My nan says hello. She also says she hopes you lose.',
      ],
      won: ['I got you {score} last time. I only mentioned it to nine people.'],
      lost: ['{score}. You got me {score} at {where} and I have had notes made.'],
    },
  },
  tomas: {
    name: 'Tomas Brandt',
    short: 'Tomas',
    style: 'smasher',
    edge: 0.1,
    blurb: 'Hits it very hard and tells you so. Honest to a fault.',
    look: look('Tomas Brandt', false, SKINS[0], HAIRS[3], 'buzz', 0x1f8a8a, 0x0e4a4c, { number: '99' }),
    lines: {
      cold: ['I am going to hit you with the shuttle. Not on purpose. Partly.', 'Stand further back. For your sake.'],
      wary: ['My coach says mix it up. My coach is wrong.', 'You looked at my racket. It is a very good racket.'],
      warm: ['Friend! Today I smash you gently.', 'After this, pancakes. During this, violence.'],
      won: ['{score} to Tomas at {where}. A beautiful match. For me.'],
      lost: ['You won {score}. I have been doing extra push-ups about it.'],
    },
  },
  ines: {
    name: 'Ines Duarte',
    short: 'Ines',
    style: 'trickster',
    edge: 0.15,
    blurb: 'Academy prodigy. Says little, disguises everything.',
    look: look('Ines Duarte', true, SKINS[2], HAIRS[1], 'bun', 0x6d4fa8, 0x3a2763, { glasses: true }),
    lines: {
      cold: ['You flinch early. I will not tell you when.', 'Hm.'],
      wary: ['I have a page about you. It is not full yet.', 'Your lift goes left when you are tired. Or does it?'],
      warm: [
        'Surprise me. People rarely bother.',
        'I brought you a plaster. For your pride. That was a joke, I practised it.',
      ],
      won: ['{score} at {where}. You looked the wrong way eleven times.'],
      lost: ['You beat me {score}. I watched it back until my laptop got warm.'],
    },
  },
  anton: {
    name: 'Anton Reyk',
    short: 'Anton',
    style: 'wall',
    edge: 0.2,
    blurb: 'Fifteen years on tour. Returns everything, apologises for net cords.',
    look: look('Anton Reyk', false, SKINS[1], HAIRS[5], 'short', 0x2b2e38, 0x101218, { number: '34' }),
    lines: {
      cold: ['Good luck. I mean that less than usual.', 'Shall we.'],
      wary: ['My knees are thirty-four. Please consider them.', 'I have played four hundred of you. Be the odd one.'],
      warm: ['Ah, good. Take your time. I certainly will.', 'If I beat you I will tell you why afterwards. Free.'],
      won: ['{score}, at {where}. You hurried. Do you still hurry?'],
      lost: ['You took me {score} at {where}. I was delighted. Briefly.'],
    },
  },
};

export const FOLK = {
  jo: { name: 'Jo Park', look: look('Jo Park', true, SKINS[0], HAIRS[0], 'short', 0x8a3f7d, 0x4d1f46, { glasses: true }) },
  mum: { name: 'Mum', look: look('Mum', true, SKINS[2], HAIRS[2], 'long', 0x2f7d5c, 0x17452f) },
  dad: {
    name: 'Dad',
    look: look('Dad', false, SKINS[2], HAIRS[1], 'short', 0x7a5210, 0x4a3208, { glasses: true }),
  },
  marco: {
    name: 'Marco Vale',
    look: look('Marco Vale', false, SKINS[1], HAIRS[5], 'short', 0x101218, 0x000000),
  },
  sam: { name: 'Sam Obi', look: look('Sam Obi', false, SKINS[4], HAIRS[0], 'buzz', 0xd99a2b, 0x7a5210) },
  press: {
    name: 'Reporter',
    look: look('Reporter', true, SKINS[3], HAIRS[4], 'long', 0x555a6e, 0x2a2f49, { glasses: true }),
  },
  official: {
    name: 'Official',
    look: look('Official', false, SKINS[5], HAIRS[5], 'buzz', 0x555a6e, 0x2a2f49),
  },
};

// Coaches. spec: what they teach best. need: what it takes before they will have you. price: one private lesson.
export const COACHES = {
  ruth: {
    name: 'Mrs. Okafor',
    title: 'School coach',
    spec: ['footwork', 'stamina'],
    price: 22,
    creed: 'Feet first. Hands will follow, they have nowhere else to go.',
    need: { ch: [1, 2] },
    perk: { label: 'Fresh legs: matches cost 4 less energy', key: 'legs' },
    look: look('Ruth Okafor', true, SKINS[4], HAIRS[5], 'bun', 0x1c3560, 0x101f3a, { glasses: true }),
    hello: 'Laces. Do them again, properly, and then we can talk.',
    praise: 'There. You see? Nobody died.',
    scold: 'You stood and admired it. It is not a sunset.',
    advice: {
      low: 'Go back to the middle after every shot. Every one.',
      smasher: 'Lift it high and deep. Let them smash from the car park until they blow.',
      wall: "Don't hurry. Take the net, then finish. In that order.",
      trickster: 'Wait. Split when they strike, not when you guess.',
      runner: 'They want a sprint. Go behind them instead.',
      allrounder: 'Make the backhand corner work. Then the other front one.',
    },
  },
  des: {
    name: 'Des Pike',
    title: 'Ex-pro, sells rackets',
    spec: ['smash', 'jump'],
    price: 34,
    creed: 'A rally is just the queue for a smash.',
    need: { rep: 8 },
    perk: { label: 'Heavy arm: smash counts half a point higher', key: 'smash' },
    look: look('Des Pike', false, SKINS[1], HAIRS[4], 'long', 0xc7553a, 0x7a2a18, { headband: 0x101218 }),
    hello: "You hit like you're apologising. We'll fix that. Cash is fine.",
    praise: 'Ooh. Did you hear that? Customer in the shop heard that.',
    scold: 'What was that, a drop? In MY lesson?',
    advice: {
      low: 'Anything above the tape, hit it down.',
      smasher: "Get there first. They can't smash what you smashed.",
      wall: 'Smash, smash, then drop. The drop is a smash that changed its mind.',
      trickster: "Flat and early. Can't disguise what you haven't got time for.",
      runner: 'Aim at the hip. Nobody runs away from their own hip.',
      allrounder: 'Jump. Make yourself tall and rude.',
    },
  },
  mori: {
    name: 'Hana Mori',
    title: 'Club coach',
    spec: ['control', 'timing'],
    price: 40,
    creed: 'The shuttle tells you when. Stop talking over it.',
    need: { ch: [2, 3, 4, 5] },
    perk: { label: 'Quiet hands: timing counts half a point higher', key: 'timing' },
    look: look('Hana Mori', true, SKINS[0], HAIRS[0], 'long', 0x2f7d5c, 0x17452f),
    hello: 'Hit me one shuttle. Just one. ... I see. We have things to do.',
    praise: 'Yes. That one was not yours, it was the right one.',
    scold: 'Early. Early again. Where are you going?',
    advice: {
      low: 'Wait for green. A late good shot is better than an early bad one.',
      smasher: 'Block it soft to the net. Make them bow.',
      wall: 'Patience is a shot. Play it until they offer you a short one.',
      trickster: 'Watch the strings, not the arm.',
      runner: 'Hold. One breath. Then send it where they just left.',
      allrounder: 'Tight at the net, high at the back. Nothing in the middle.',
    },
  },
  sallai: {
    name: 'Viktor Sallai',
    title: 'National academy head',
    spec: ['stamina', 'speed'],
    price: 52,
    creed: 'The third game is the only game. The others are warm-up.',
    need: { rep: 30, path: 'academy' },
    perk: { label: 'Iron lungs: stamina and speed count a third higher', key: 'engine' },
    look: look('Viktor Sallai', false, SKINS[1], HAIRS[5], 'buzz', 0x101218, 0x000000),
    hello: 'You are not fit. Nobody is. We begin with not being fit.',
    praise: 'Acceptable. Do not let it go to your head, there is no room.',
    scold: 'You are breathing like an accordion.',
    advice: {
      low: 'Make every rally one shot longer than they want.',
      smasher: 'Fifteen shots. After fifteen they are a tourist.',
      wall: 'You are fitter. If not, we will discuss it Monday.',
      trickster: 'Speed removes cleverness. Take it early.',
      runner: 'Do not race them. Push them to the back and stay.',
      allrounder: 'First five points at full pace. Show them the bill.',
    },
  },
  hartwell: {
    name: 'Prof. Hartwell',
    title: 'College coach and statistician',
    spec: ['control', 'stamina'],
    price: 40,
    creed: 'Every opponent is a habit wearing shorts.',
    need: { path: 'college', grades: 55 },
    perk: { label: 'Homework done: you always see their numbers', key: 'scout' },
    look: look('Lena Hartwell', true, SKINS[3], HAIRS[2], 'short', 0x6b2f3f, 0x3c1a24, { glasses: true }),
    hello: 'I have a spreadsheet on you already. Row one is "lifts when nervous".',
    praise: 'Seventy-one percent. I am almost emotional.',
    scold: 'That shot wins one time in nine. I counted the other eight.',
    advice: {
      low: 'Play the percentage. Cross-court only when you have time.',
      smasher: 'Their accuracy falls after shot nine. Get to shot nine.',
      wall: 'They retreat from the net last. Make them late there.',
      trickster: 'Their deception is one side only. Do not go early to it.',
      runner: 'They recover to the middle by habit. Hit behind it.',
      allrounder: 'Serve short, take the net. Sixty-two percent, roughly.',
    },
  },
  bao: {
    name: 'Old Bao',
    title: 'Sweeps the club hall',
    spec: ['timing', 'control', 'footwork'],
    price: 30,
    creed: 'Net first. The rest of the court is for people who missed the net.',
    need: { flag: 'bao' },
    perk: { label: 'Soft touch: control counts half a point higher', key: 'control' },
    look: look('Bao Lin', false, SKINS[2], HAIRS[5], 'bun', 0x8a7f66, 0x565040),
    hello: 'You swept the corners. Most people do not sweep the corners. Sit.',
    praise: 'Mm. My broom could not have done better. It tried.',
    scold: 'You hit the shuttle as if it owed you money.',
    advice: {
      low: 'Racket up. It weighs nothing. Why is it down?',
      smasher: 'Give them nothing above the head. Nothing.',
      wall: 'At the net there are no walls.',
      trickster: 'A cheat hopes you are clever. Be slow and simple.',
      runner: 'Make them stop. A runner who stops is a chair.',
      allrounder: 'Find which thing they enjoy. Do not give it.',
    },
  },
};

// Names and schools for the people you only meet once.
export const EXTRAS = [
  ['Milo Baptiste', false],
  ['June Okafor', true],
  ['Owen Price', false],
  ['Aoife Brennan', true],
  ['Sanjay Rao', false],
  ['Lukas Weber', false],
  ['Carmen Ortiz', true],
  ['Declan Moss', false],
  ['Greta Holm', true],
  ['Femi Adeyemi', false],
  ['Mei Lin Zhou', true],
  ['Arjun Mehta', false],
  ['Nils Eriksen', false],
  ['Zofia Kowal', true],
  ['Daniel Kwon', false],
  ['Rizal Hartono', false],
  ['Ingrid Dahl', true],
  ['Kenji Mori', false],
  ['Anika Berg', true],
  ['Lin Wei', false],
  ['Rosa Lind', true],
  ['Victor Salgado', false],
  ['Yara Haddad', true],
  ['Piet de Vries', false],
  ['Noor Aziz', true],
  ['Bruno Kaya', false],
];
export function extraLook(i) {
  const [name, woman] = EXTRAS[i % EXTRAS.length],
    shirts = [0x8a3f7d, 0x1f8a8a, 0xd8702e, 0x555a6e, 0x2f5fa8, 0x9c3b3b, 0x3f7a3a];
  return look(
    name,
    woman,
    SKINS[(i * 5 + 1) % SKINS.length],
    HAIRS[(i * 3) % 5],
    (woman ? ['ponytail', 'bun', 'long', 'short'] : ['short', 'spiky', 'buzz', 'short'])[(i * 3) % 4],
    shirts[i % shirts.length],
    0x23252e,
    { headband: i % 4 === 1 ? 0xf2c14d : null, glasses: i % 7 === 3, number: String(2 + ((i * 11) % 90)) },
  );
}
