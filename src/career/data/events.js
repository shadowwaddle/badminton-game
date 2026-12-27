// Every written decision. Plain data.
// ev(id, chapters, who is speaking, text, choices, options)
//   choice: [button, what happens, effects]. Effects: energy e, form f, coins c, reputation r, grades g, strain k, family fam, friend fr,
//   coach trust tr, Nico n (his feeling about you), xp {stat: amount}, flag (a name or a list), coach (switches to them), mood (their face).
//   options: need {tall: 1 tall, 0 medium, -1 short, flag, not, path, rep, coins, grades, under: {energy}}, pool: false for events the calendar places itself.
const ev = (id, ch, who, text, choices, opt = {}) => ({ id, ch, who, text, choices, pool: true, ...opt });
const set = opt => ({ ...opt, pool: false });

export const EVENTS = [
  // ---- the calendar's own events
  ev(
    'meet_nico',
    [1],
    'nico',
    "You're the new one. That's my court. Well, it's the school's, but I booked it in my head.",
    [
      ['"Then we share it."', 'He considers this for a long time and moves his bag four inches.', { n: 8, f: 3 }],
      [
        '"Play me for it."',
        '"Gladly." He wins nine rallies and you win the tenth, which he does not enjoy.',
        { n: -6, xp: { speed: 0.25 }, e: -6 },
      ],
      [
        'Take the other court',
        'The other court has a soft floorboard by the net. You learn where it is.',
        { xp: { footwork: 0.3 }, n: -2 },
      ],
    ],
    set(),
  ),
  ev(
    'tryouts_eve',
    [1],
    'mum',
    'Tryouts tomorrow. I ironed your shirt, then read that you are not supposed to iron that fabric.',
    [
      ['Sleep early', 'You sleep like a stone in a shiny shirt.', { e: 20, fam: 4 }],
      [
        'Practise serves in the hall',
        'Forty serves. The hallway lamp takes two of them.',
        { e: -10, xp: { control: 0.4 }, fam: -3 },
      ],
    ],
    set(),
  ),
  ev(
    'varsity_talk',
    [1],
    'ruth',
    'Owen has the last varsity place. You may challenge him for it. He is a nice boy. That is not my problem or yours.',
    [
      ['Challenge him hard', '"Good. Friday." Owen stops saying hello.', { f: 6, r: 2, flag: 'hungry' }],
      ['Tell Owen first', 'He thanks you. He also practises all week.', { fr: 5, tr: 6, flag: 'fairplay' }],
    ],
    set(),
  ),
  ev(
    'district_eve',
    [1],
    'jo',
    'I made you a highlight video. It is eleven seconds long. That is not an insult, it is a brief.',
    [
      ['Watch it together', 'Ten seconds of you falling over, one of glory.', { fr: 10, f: 6 }],
      [
        'Watch Nico instead',
        'Jo has twenty minutes of him. You do not ask why.',
        { n: -4, xp: { timing: 0.3 }, fr: -3, flag: 'filmed' },
      ],
    ],
    set(),
  ),
  ev(
    'captaincy',
    [2],
    'ruth',
    'The team voted. It was close, and one vote was for a water bottle. Do you want to be captain?',
    [
      ['Take it', 'She hands you the clipboard. It is mostly permission slips.', { r: 6, e: -8, flag: 'captain' }],
      [
        'Give it to Nico',
        'He looks at you as if you have handed him a live fish. Then he is very good at it.',
        { n: 25, e: 8, flag: 'nico_captain' },
      ],
      ['Stay one of the team', '"Fine. Then lead quietly, it is cheaper."', { f: 6, xp: { stamina: 0.4 } }],
    ],
    set(),
  ),
  ev(
    'scouts',
    [2],
    'official',
    'There are people with lanyards in row three. College, academy, and one man who may only be lost.',
    [
      ['Play your own game', 'You stop looking at row three by the second rally. Mostly.', { f: 8 }],
      [
        'Put on a show',
        'A leaping smash goes into the lanyard man. He writes something down.',
        { r: 6, k: 10, f: -3, flag: 'showman' },
      ],
    ],
    set(),
  ),
  ev(
    'state_eve',
    [2],
    'nico',
    "My dad wants me to say something intimidating. ... I've got nothing. I feel sick. Do you get that?",
    [
      [
        '"Every single time."',
        'You sit on a bench by the vending machine and do not talk for twenty minutes. It helps you both.',
        { n: 18, f: 6, flag: 'bench' },
      ],
      ['"No. Sleep it off."', '"Right. Yeah." He puts his hood up.', { n: -12, f: 3, e: 8 }],
    ],
    set(),
  ),
  ev(
    'goodbye_ruth',
    [2],
    'ruth',
    'I am moving to the coast in June. My sister, and a garden. I am allowed a garden. Before I go: the gym key, or the advice?',
    [
      [
        'The advice',
        '"Ring your mother. And your second step is lazy."',
        { xp: { footwork: 0.8 }, fam: 6, flag: 'ruth_note' },
      ],
      [
        'The gym key',
        'It is on a ring with a rubber frog. Extra court time, all summer.',
        { xp: { stamina: 0.5, control: 0.5 }, flag: 'frog_key' },
      ],
    ],
    set(),
  ),
  ev(
    'college_intro',
    [3],
    'hartwell',
    'Welcome to Halden. You have lectures at nine, training at six, and a roommate who owns a trombone.',
    [
      ['Join the study group', 'They are badly organised and extremely kind.', { g: 15, fr: 8 }],
      [
        'Live in the sports hall',
        'The caretaker starts leaving a light on for you.',
        { xp: { stamina: 0.5, smash: 0.3 }, g: -8 },
      ],
    ],
    set(),
  ),
  ev(
    'academy_intro',
    [3],
    'sallai',
    'Rules. Lights out at ten. No phones in the hall. No saying "I tried". You may keep one.',
    [
      ['Keep your phone', '"So you can ring people and tell them how hard it is."', { fam: 8, fr: 8, tr: -4 }],
      [
        'Keep nothing',
        'He almost smiles. Staff say it is the second time this decade.',
        { tr: 14, xp: { speed: 0.5 }, fr: -6 },
      ],
    ],
    set(),
  ),
  ev(
    'pro_intro',
    [3],
    'dad',
    'No scholarship, no academy, your own way. I did the sums. Then I did them again hoping for different ones.',
    [
      [
        'Borrow from your parents',
        'He transfers it with the message "NOT a gift (it is a bit of a gift)".',
        { c: 220, flag: 'loan', fam: 4 },
      ],
      [
        'Manage alone',
        'You learn which supermarket marks down bread at seven.',
        { c: 40, f: 5, r: 4, flag: 'own_way' },
      ],
    ],
    set(),
  ),
  ev(
    'breaking_intro',
    [4],
    'press',
    'National level now. Local paper wants one sentence about your chances. It will be printed exactly.',
    [
      [
        '"I am here to win it."',
        'It is printed exactly, under a photo of you mid-sneeze.',
        { r: 8, f: 3, n: -5, flag: 'brash' },
      ],
      ['"I want one more round than last time."', 'Nobody shares it. Your gran frames it.', { fam: 8, f: 4 }],
      ['"Ask me in a month."', 'They print "Ask me in a month". People think you are mysterious.', { r: 4 }],
    ],
    set(),
  ),
  ev(
    'nationals_eve',
    [4],
    'marco',
    "I am Nico's father. He is not eating. He says it is strategy. You have known him since fourteen. Is it?",
    [
      [
        'Go and see him',
        'You bring soup. He complains about the soup and finishes it.',
        { n: 20, e: -10, flag: 'soup' },
      ],
      ['"That\'s for him to say."', 'Marco nods slowly, as if marking you.', { f: 5 }],
    ],
    set(),
  ),
  ev(
    'tour_intro',
    [5],
    'anton',
    'The tour. Airports, hotel carpet, the same nine people forever. Some advice, or would you rather find out?',
    [
      [
        'Take the advice',
        '"Unpack. Even for two nights. Unpack." You do, and you sleep.',
        { e: 15, xp: { stamina: 0.5 } },
      ],
      ['Find out', '"Excellent," he says, with real pity.', { f: 8, k: 6 }],
    ],
    set(),
  ),
  ev(
    'worlds_eve',
    [5],
    'jo',
    'I flew here on a ticket that goes via two other countries. I smell of all three. Do you need anything?',
    [
      ['Talk about nothing', 'An hour on whether soup is a drink. You forget what tomorrow is.', { f: 10, fr: 10 }],
      [
        'Go through the draw',
        'Jo has colour tabs. You did not know she had colour tabs.',
        { xp: { control: 0.4, timing: 0.4 }, fr: 4 },
      ],
      ['Ask to be alone', '"Sure." She leaves a chocolate bar outside the door.', { e: 15, fr: -6 }],
    ],
    set(),
  ),
  ev(
    'selection',
    [5],
    'official',
    'The Concord Games. You are in the national squad. There is also a vote for who carries the flag in, if you want your name in it.',
    [
      [
        'Put your name in',
        'You practise holding a broom upright in the hotel corridor.',
        { r: 8, e: -10, flag: 'flag_bearer' },
      ],
      ['Stay off your feet', 'You watch the opening on a screen with your legs up.', { e: 20, k: -15 }],
    ],
    set({ need: { rank: 4 } }),
  ),
  ev(
    'reserve',
    [5],
    'official',
    'Your ranking says reserve. Then a squad-mate turns an ankle on a hotel stair. You are in. Try to look sorry.',
    [
      ['Visit him first', 'He gives you his lucky wristband. It is damp.', { f: 8, r: 4, e: -6, flag: 'wristband' }],
      [
        'Get on court',
        'Three hours before anyone else is up. You will take the place properly.',
        { e: -14, xp: { speed: 0.5, control: 0.5 } },
      ],
    ],
    set(),
  ),
  ev(
    'games_eve',
    [5],
    'nico',
    'Whatever happens tomorrow. ... No. I had a whole thing. It has gone. Just: it was good that it was you.',
    [
      ['"It was good it was you."', 'He nods for too long and walks into a door.', { n: 20, f: 8, flag: 'peace' }],
      [
        '"Say it after I beat you."',
        'He grins, properly, like at fourteen when he thought nobody was looking.',
        { n: 6, f: 10 },
      ],
      ['Just shake his hand', 'Neither of you lets go first. An official coughs.', { n: 10, f: 6 }],
    ],
    set(),
  ),

  // ---- school
  ev(
    'homework',
    [1, 2],
    'mum',
    'Your history teacher emailed. Apparently the Romans did not have "a really good backhand".',
    [
      ['Redo the essay', 'Two evenings gone. It is, annoyingly, quite interesting.', { g: 16, e: -8 }],
      ['Get Jo to help', 'Jo fixes it in exchange for a month of carrying her tripod.', { g: 10, fr: -5, e: -2 }],
      ['It can wait', 'It waits. It grows.', { g: -10, f: 4, xp: { smash: 0.3 } }],
    ],
  ),
  ev(
    'jo_cinema',
    [1, 2],
    'jo',
    'Friday. The film with the octopus. Do not say training. I can see you about to say training.',
    [
      ['Octopus', 'Eight arms, two hours, zero shuttles. Wonderful.', { fr: 14, f: 6, e: 5 }],
      ['Training', '"The octopus will remember this."', { fr: -8, xp: { footwork: 0.4 }, e: -8 }],
    ],
  ),
  ev(
    'line_call',
    [1, 2, 3],
    'official',
    'Practice match, no line judges. Their smash on set point: you saw it clip the line. Nobody else did.',
    [
      [
        'Call it in',
        'You lose the point. Priya, on the next court, saw the whole thing.',
        { r: 6, f: -3, flag: 'honest' },
      ],
      ['"Out."', 'You win the game. It feels smaller than the others.', { f: 6, r: -2, flag: 'cheated' }],
      [
        'Offer to replay it',
        'They agree, confused. You win the replay, which is nearly the same thing.',
        { r: 3, f: 2 },
      ],
    ],
  ),
  ev(
    'ankle',
    [1, 2],
    'ruth',
    'You landed badly. I watched you pretend you did not. Matches are close. Do I need to know something?',
    [
      ['Tell the truth', 'Ice, rest, and a stern drawing of an ankle.', { e: 10, k: -20, tr: 10, f: -5 }],
      ['"It\'s fine."', 'It is mostly fine. It clicks on stairs.', { k: 30, f: 4, tr: -4, flag: 'hid_ankle' }],
    ],
  ),
  ev(
    'jo_help',
    [1, 2],
    'jo',
    'My film is due tomorrow and my actor has mumps. I need you. All evening. In a wig. I know you have a match.',
    [
      [
        'Wear the wig',
        'You play a lighthouse keeper until midnight. Jo cries, professionally.',
        { fr: 20, e: -18, flag: 'jo_owes' },
      ],
      ['One hour, no wig', '"A lighthouse keeper with normal hair. Fine. Art is dead."', { fr: 4, e: -6 }],
      ['Not tonight', '"Yeah. No. Course." The typing dots appear and stop.', { fr: -15, e: 8, flag: 'jo_let_down' }],
    ],
  ),
  ev('gym_dare', [1, 2], 'tomas', 'Weight room. I lifted this. Your turn. Or are your arms decorative?', [
    ['Lift it', 'You lift it once, make a noise like a gate, and put it down.', { k: 18, xp: { smash: 0.6 }, r: 2 }],
    [
      '"They\'re ornamental."',
      'He laughs so much he has to sit. You seem to be friends now.',
      { f: 5, flag: 'tomas_pal' },
    ],
  ]),
  ev(
    'kid',
    [1, 2],
    'sam',
    "I'm Sam, I'm nine, my racket is a tennis one. Can you show me the one where it goes really high?",
    [
      [
        'Stay and show him',
        'Forty minutes. He gets one over the net and runs a lap of the hall.',
        { e: -10, xp: { timing: 0.3 }, r: 3, flag: 'helped_sam' },
      ],
      ['"Another day, yeah?"', 'He says okay. He is still holding the tennis racket when you leave.', { e: 4 }],
    ],
  ),
  ev(
    'broom',
    [1, 2, 3, 4],
    'bao',
    'Hall closes at nine. An old man is sweeping around you and has, very slowly, swept you into a corner.',
    [
      [
        'Take the other broom',
        'You sweep four courts. He checks the corners. He says nothing, approvingly.',
        { e: -12, flag: 'bao', xp: { footwork: 0.3 } },
      ],
      [
        'Thank him and go',
        'Behind you he flicks a dead shuttle into a bin eight metres away without looking.',
        { e: 3 },
      ],
    ],
    { need: { not: 'bao' } },
  ),
  ev(
    'new_shoes',
    [1, 2],
    'dad',
    'Your shoes have a hole I can see from here. Good ones are not cheap, and the boiler has opinions this month.',
    [
      [
        'Ask for good ones',
        'He buys them. He eats sandwiches at his desk for a while.',
        { xp: { footwork: 0.6 }, fam: -6, k: -10 },
      ],
      ['Pay half yourself', 'He pretends this is not a relief.', { c: -25, xp: { footwork: 0.6 }, fam: 10, k: -10 }],
      ['Tape them up', 'Silver tape. A look.', { k: 12, c: 10, fam: 3 }],
    ],
    { need: { coins: 0 } },
  ),
  ev(
    'nico_train',
    [1, 2, 3],
    'nico',
    'My court is free Sunday. Six a.m. Not because I like you. I need someone who returns things.',
    [
      [
        'Be there at six',
        'He is already there, pretending he has not been waiting.',
        { n: 18, e: -14, xp: { control: 0.4, speed: 0.4 }, flag: 'sundays' },
      ],
      ['"Make it nine."', '"Nine is for people who lose." He turns up at nine.', { n: 5, e: -8, xp: { control: 0.3 } }],
      ['No thanks', '"Didn\'t want you anyway," said far too quickly.', { n: -15, f: 3 }],
    ],
  ),
  ev(
    'school_paper',
    [1, 2],
    'press',
    'School paper. Sum up your team-mates in one word each. We print everything, we have so much space.',
    [
      ['Be generous', '"Brave. Loud. Punctual-ish." Everyone likes it.', { fr: 6, r: 2 }],
      ['Be funny', '"Nico: hair." It is the most read article of the year.', { r: 6, n: -12, f: 4, flag: 'hair' }],
      ['"No comment."', 'They print "Player Refuses To Comment On Friends".', { r: -2, e: 3 }],
    ],
  ),
  ev(
    'dad_stands',
    [1, 2],
    'dad',
    'I have been reading about badminton. I would like to shout technical things during your matches.',
    [
      ['Give him one phrase', 'He is allowed "Nice one". He deploys it with enormous variety.', { fam: 12, f: 4 }],
      ['Politely ban him', 'He takes it well, then mouths it.', { fam: -6, xp: { timing: 0.3 } }],
      [
        'Teach him to feed shuttles',
        'He is terrible, delighted, and there every week.',
        { fam: 14, e: -8, xp: { footwork: 0.3 }, flag: 'dad_feeds' },
      ],
    ],
  ),

  // ---- consequences
  ev(
    'hair_again',
    [2, 3],
    'nico',
    'Somebody has printed your "Nico: hair" quote on a banner. Somebody is my own cousin.',
    [
      ['Apologise', '"Accepted." He keeps the banner.', { n: 14 }],
      ['"It is good hair."', 'A long pause. "It is, though."', { n: 8, f: 5 }],
    ],
    { need: { flag: 'hair' } },
  ),
  ev(
    'wig_returned',
    [2, 3, 4],
    'jo',
    'The lighthouse film got into a festival. You are on a poster. In the wig. Also: I booked you a physio as a thank-you.',
    [
      ['Accept both', 'The physio is excellent. The poster is worse.', { k: -35, fr: 8, f: 6 }],
      [
        'Go to the screening too',
        'Forty strangers applaud your wig. You have never felt so seen.',
        { fr: 18, r: 3, e: -6, flag: 'premiere' },
      ],
    ],
    { need: { flag: 'jo_owes' } },
  ),
  ev(
    'jo_quiet',
    [2, 3, 4],
    'jo',
    'Coffee? I have been a bit weird since the film thing. I did not hand it in, is the thing.',
    [
      [
        'Properly say sorry',
        'It takes three coffees. She starts coming to matches again.',
        { fr: 22, e: -6, flag: 'mended' },
      ],
      ['"You should have asked earlier."', 'True, and the worst possible thing to say.', { fr: -10, f: -5 }],
    ],
    { need: { flag: 'jo_let_down' } },
  ),
  ev(
    'old_ankle',
    [3, 4, 5],
    'official',
    'Medical check. The scan shows an old ankle that healed on its own, slightly sideways.',
    [
      [
        'Do the rehab now',
        'Six dull weeks of balancing on a cushion. It works.',
        { e: -15, k: -40, c: -30, flag: 'rehab' },
      ],
      ['Strap it and play', 'The strap is very tight and very blue.', { k: 25, f: 4 }],
    ],
    { need: { flag: 'hid_ankle' } },
  ),
  ev(
    'line_again',
    [3, 4, 5],
    'press',
    'A clip is going round from your junior days: the shuttle on the line, and you calling it out. Anything to say?',
    [
      ['"I saw it in. I lied."', 'A bad day, then a surprisingly good week.', { r: 8, f: 6, flag: 'owned_up' }],
      ['"I don\'t remember."', 'The clip goes round again, with a circle drawn on it.', { r: -8, f: -6 }],
    ],
    { need: { flag: 'cheated' } },
  ),
  ev(
    'honest_back',
    [3, 4, 5],
    'priya',
    'Junior squad needs someone to talk about fair play. I said you. I saw you call that line when you were fourteen. Fifteen. Whatever.',
    [
      ['Do the talk', 'A child asks if you have ever met a horse. It goes very well.', { r: 10, e: -8, c: 40 }],
      ['Send a video', 'Short, sincere, filmed in front of a fridge.', { r: 4 }],
    ],
    { need: { flag: 'honest' } },
  ),
  ev(
    'sam_returns',
    [4, 5],
    'sam',
    'It is Sam. Tennis racket Sam. I made the county under-fifteens. I wanted you to know whose fault it is.',
    [
      ['Send him a racket', 'He sends back a photo of it on his pillow.', { c: -30, f: 12, r: 4, flag: 'sam_racket' }],
      ['Ask him to hit with you', 'He lobs you. Twice. On purpose.', { e: -10, f: 15, flag: 'sam_hit' }],
    ],
    { need: { flag: 'helped_sam' } },
  ),
  ev(
    'sunday_call',
    [3, 4, 5],
    'nico',
    'My elbow. Two months, they said. I keep turning up at six with nothing to do. This is stupid. Talk to me.',
    [
      [
        'Go round',
        'You feed him shuttles left-handed. He is furious and happy.',
        { n: 25, e: -14, xp: { control: 0.5 }, flag: 'stood_by' },
      ],
      ['Ring him', 'An hour, mostly about elbows.', { n: 10, e: -4 }],
      ['"Bad luck. Busy week."', 'He leaves you on read, correctly.', { n: -25, e: 8, xp: { speed: 0.4 } }],
    ],
    { need: { flag: 'sundays' } },
  ),
  ev(
    'soup_back',
    [5],
    'nico',
    'You brought me soup once. This is soup. My dad made it, so lower your expectations.',
    [
      ['Eat all of it', 'It is terrible. It is the best thing that happens all week.', { n: 10, e: 14, f: 6 }],
      ['"Are you poisoning me?"', '"Only tactically."', { n: 6, f: 8 }],
    ],
    { need: { flag: 'soup' } },
  ),
  ev(
    'bench_back',
    [4, 5],
    'nico',
    'There is a vending machine by court six. I checked. Twenty minutes, no talking?',
    [
      ['Sit with him', 'You buy the same crisps you did at seventeen.', { n: 12, f: 12, e: 6 }],
      ['Not this time', '"Fair. We are grown." He does not look grown.', { n: -6, xp: { timing: 0.4 } }],
    ],
    { need: { flag: 'bench' } },
  ),
  ev(
    'showman_bites',
    [3, 4],
    'mori',
    'I have seen the video. The leaping smash into the gentleman. Do it in my hall and you sweep it for a month.',
    [
      [
        'Cut the showing off',
        'Your game gets quieter and much more annoying to play.',
        { xp: { control: 0.7 }, tr: 8 },
      ],
      [
        '"People liked it."',
        '"People like fireworks. Fireworks do not retrieve."',
        { r: 5, tr: -8, xp: { jump: 0.5 } },
      ],
    ],
    { need: { flag: 'showman' } },
  ),
  ev(
    'brash_bites',
    [4, 5],
    'press',
    'You said you were here to win it. Still true? We have your sneeze photo ready either way.',
    [
      ['"More than ever."', 'A headline. Pressure. Oddly, you like it.', { r: 8, f: 6, k: 6 }],
      ['"I was younger. By weeks."', 'They laugh, and like you more.', { r: 3, f: 3 }],
    ],
    { need: { flag: 'brash' } },
  ),
  ev(
    'captain_call',
    [4, 5],
    'priya',
    'Junior from your old team is quitting. She says the last captain who talked sense was you. No pressure.',
    [
      ['Ring her', 'She stays. You feel about forty years old.', { e: -8, r: 6, f: 8, flag: 'mentor' }],
      ['Cannot this week', 'Priya does it. She talks for three hours.', { e: 5 }],
    ],
    { need: { flag: 'captain' } },
  ),
  ev(
    'dad_debt',
    [4, 5],
    'dad',
    'About the money. No rush. I only mention it because your mother has seen a caravan.',
    [
      ['Pay it all back', 'The caravan is named after you. It leaks.', { c: -180, fam: 25, f: 8, flag: 'repaid' }],
      ['Pay some', '"That is a very good wheel," says Dad.', { c: -60, fam: 8 }],
      ['"After this season."', '"Course." He closes the caravan website.', { fam: -10 }],
    ],
    { need: { flag: 'loan', coins: 180 } },
  ),

  // ---- after school
  ev(
    'burnout',
    [2, 3, 4, 5],
    'mum',
    "You've answered every question this week with 'fine', including what you wanted for tea.",
    [
      [
        'Take three days off',
        'You sleep, walk, and remember you like this game.',
        { e: 30, f: 12, k: -20, fam: 8, tr: -3, flag: 'rested' },
      ],
      [
        'Push through',
        'You push. Something in you files a complaint.',
        { f: -10, k: 14, xp: { stamina: 0.7 }, flag: 'ground_on' },
      ],
    ],
    { need: { under: { energy: 45 } } },
  ),
  ev(
    'ground_bill',
    [3, 4, 5],
    'mori',
    'You have been tired since before I met you. I am not teaching today. We are going to look at ducks.',
    [
      ['Look at the ducks', 'They are excellent ducks.', { e: 20, f: 10, k: -20 }],
      ['"I need to train."', '"You need a duck." She makes you look anyway, briefly.', { e: 5, f: 3, tr: -6 }],
    ],
    { need: { flag: 'ground_on' } },
  ),
  ev(
    'rested_back',
    [3, 4, 5],
    'mum',
    'Remember those three days? Your gran says do it again, and she is rarely wrong about naps.',
    [
      ['Book a weekend home', 'Roast dinner, old bed, no racket.', { e: 20, f: 10, fam: 12, c: -15 }],
      ['Send love instead', 'She sends back a photo of the roast. Cruel.', { fam: 2 }],
    ],
    { need: { flag: 'rested', coins: 15 } },
  ),
  ev(
    'exam_clash',
    [3],
    'hartwell',
    'Your exam and the conference tie are the same morning. I can write a letter. I would rather not.',
    [
      ['Sit the exam', 'You miss warm-up and arrive with ink on your hand.', { g: 18, f: -6, tr: -3 }],
      ['Take the letter', 'Resit in summer. Summer you will be livid.', { g: -12, f: 5, tr: 5, flag: 'resit' }],
    ],
    { need: { path: 'college' } },
  ),
  ev(
    'resit',
    [3, 4],
    'mum',
    'A brown envelope. Something about a resit. Shall I open it or burn it?',
    [
      ['Cram and pass', 'Four nights, one pass, no memory of any of it.', { e: -22, g: 20, fam: 8, flag: 'graduate' }],
      ['Let the degree go', 'A quiet call home. Then more court time.', { fam: -12, xp: { speed: 0.5, smash: 0.5 } }],
    ],
    { need: { flag: 'resit' } },
  ),
  ev(
    'trombone',
    [3],
    'jo',
    'Your roommate posted: trombone practice, 1 a.m., "for the athletes". Want me to make a documentary?',
    [
      ['Talk to him', 'He moves to 8 p.m. and starts coming to matches, with it.', { e: 10, fr: 5, flag: 'trombone' }],
      ['Earplugs', 'You sleep. You dream of brass.', { e: 4, f: -3 }],
    ],
    { need: { path: 'college' } },
  ),
  ev(
    'trombone_cup',
    [3, 4],
    'press',
    'There is a man with a trombone in the stand and he says he is with you.',
    [
      ['Claim him', 'The crowd learns your name, to a tune.', { r: 8, f: 8 }],
      ['Never seen him', 'He plays something very sad.', { f: -4, fr: -4 }],
    ],
    { need: { flag: 'trombone' } },
  ),
  ev(
    'curfew',
    [3],
    'ines',
    'Ten past ten. I am sneaking to the hall to practise serves. You can come or you can not tell.',
    [
      [
        'Go with her',
        'Two hundred serves by the exit light. She shows you one trick, only one.',
        { e: -14, xp: { control: 0.6, timing: 0.3 }, flag: 'ines_pal' },
      ],
      ['Sleep', 'She shrugs. "Sensible." From her it is an insult.', { e: 12, tr: 4 }],
    ],
    { need: { path: 'academy' } },
  ),
  ev(
    'ines_notes',
    [4, 5],
    'ines',
    'I am changing coaches and clearing out. I have a notebook on everyone. You may have one page. Not yours.',
    [
      ["Nico's page", '"Drops when he is angry." Underlined twice.', { xp: { timing: 0.6 }, n: -6, flag: 'nico_page' }],
      ["Anton's page", '"Left knee. Be kind, but be there."', { xp: { control: 0.6 }, flag: 'anton_page' }],
      ['No pages', 'She looks at you for a while and crosses something out on yours.', { f: 8, r: 3 }],
    ],
    { need: { flag: 'ines_pal' } },
  ),
  ev(
    'page_guilt',
    [5],
    'nico',
    'Ines says you have read my page. There is a page? What is on my page?',
    [
      ['Tell him', '"I do NOT drop when I am angry," he says, angry, and mimes a drop.', { n: 15, f: 4 }],
      ['"What page?"', 'He narrows his eyes all the way to the car.', { n: -10, xp: { timing: 0.3 } }],
    ],
    { need: { flag: 'nico_page' } },
  ),
  ev(
    'van',
    [3, 4],
    'tomas',
    'My van goes to the next event. It mostly goes. Split the fuel and you get the seat with a belt.',
    [
      [
        'Ride with him',
        'It breaks down once. You learn his whole childhood.',
        { c: -10, e: -8, fr: 4, flag: 'tomas_pal', f: 5 },
      ],
      ['Take the train', 'Quiet, punctual, dear.', { c: -35, e: 8 }],
      ['Skip that one', 'He sends a photo of the van on a hard shoulder. Vindicated.', { e: 10, r: -2 }],
    ],
    { need: { coins: 35 } },
  ),
  ev(
    'tomas_pair',
    [4, 5],
    'tomas',
    'I have done my shoulder. No smashing till spring. Who am I without smashing?',
    [
      [
        'Teach him a drop',
        'He is appalling at it and very happy.',
        { e: -10, xp: { control: 0.4 }, f: 6, flag: 'tomas_drop' },
      ],
      ['"Still very loud."', 'This comforts him enormously.', { f: 4 }],
    ],
    { need: { flag: 'tomas_pal' } },
  ),
  ev(
    'rent',
    [3, 4],
    'dad',
    'Is that your landlord ringing me? Why does your landlord have my number?',
    [
      ['Coach kids on Saturdays', 'Nine children, one net, no survivors. It pays.', { c: 70, e: -20, r: 2 }],
      ['String rackets at night', 'Your fingers hurt in new places.', { c: 45, e: -12, xp: { timing: 0.3 } }],
      ['Sell the spare bag', 'It was a very nice bag.', { c: 30, f: -4 }],
    ],
    { need: { path: 'pro' } },
  ),
  ev(
    'exhibition',
    [3, 4, 5],
    'official',
    'A shopping centre would like you to play for two hours beside the escalators. Cash.',
    [
      ['Do it', 'A man rallies with you in flip-flops and is surprisingly good.', { c: 60, e: -18, r: 4, k: 6 }],
      ['Decline', 'You keep your legs for real courts.', { e: 6 }],
    ],
  ),
  ev(
    'sponsor',
    [3, 4],
    'official',
    'Volt Fizz, a drink of startling colour, would like your face on its buses. Real money. A free cap.',
    [
      ['Sign', 'You are on a bus. Your teeth are enormous.', { c: 90, r: 5, flag: 'volt', fam: -3 }],
      ['Hold out for better', 'Nothing comes. Then, much later, something does.', { r: 3, flag: 'held_out' }],
    ],
    { need: { rep: 12 } },
  ),
  ev(
    'volt_clash',
    [4, 5],
    'official',
    'The event has its own drink sponsor. Volt says wear the cap. The event says take it off. Both have lawyers.',
    [
      ['Wear it', 'Fined at the door, paid double by Volt.', { c: 90, r: -5, f: -4 }],
      ['Tape over the logo', 'Volt is wounded. The officials send a biscuit.', { r: 6, c: -40, f: 3 }],
      ['End the deal', '"We are so sad," says an email with a lightning bolt.', { f: 8, r: 3, flag: 'dropped_volt' }],
    ],
    { need: { flag: 'volt' } },
  ),
  ev(
    'racket_maker',
    [4, 5],
    'official',
    'Kite & Sons make forty rackets a year, by hand. They noticed you turned the fizzy drink down. They have kept one back.',
    [
      ['Accept it', 'It comes wrapped in newspaper. It sings.', { r: 6, f: 5, flag: 'kite' }],
      ['Say it should go to Sam', 'It does. He sends a photo of it on his pillow.', { f: 10, r: 4, fr: 4 }],
    ],
    { need: { flag: 'held_out' } },
  ),
  ev(
    'coach_offer',
    [4, 5],
    'des',
    'I closed the shop. I am free, full time, and I have bought a tracksuit. Drop whoever you have got.',
    [
      ['Take Des on', 'The tracksuit is maroon. There is no going back.', { coach: 'des', f: 5, flag: 'des_full' }],
      [
        'Stay loyal',
        '"Respect that," he says, hurt, and sends you a smash drill at 3 a.m.',
        { tr: 14, xp: { smash: 0.4 } },
      ],
    ],
  ),
  ev(
    'des_shop',
    [5],
    'des',
    'That racket in your bag. I strung it wrong on purpose last week to see if you would notice. Did you?',
    [
      ['"Obviously."', 'You did not. He knows. He restrings it, beautifully.', { xp: { smash: 0.5 }, f: 4 }],
      ['"You did WHAT?"', '"Character building." It is, slightly.', { f: -3, xp: { timing: 0.6 } }],
    ],
    { need: { flag: 'des_full' } },
  ),
  ev(
    'frog',
    [4, 5],
    'ruth',
    'Postcard from the coast. "Saw you on a screen in a chip shop. Do you still have the frog?"',
    [
      ['Send a photo of the frog', 'She replies with a photo of a marrow.', { f: 12, flag: 'kept_frog' }],
      [
        'Visit her',
        'A whole day of tea, and one correction to your grip.',
        { e: -6, f: 15, xp: { footwork: 0.4 }, flag: 'kept_frog' },
      ],
    ],
    { need: { flag: 'frog_key' } },
  ),
  ev(
    'ruth_note',
    [4, 5],
    'mum',
    'You asked me to remind you what your old coach said. "Ring your mother." Convenient.',
    [
      ['Stay on for an hour', 'You hear about every neighbour. Bliss.', { fam: 18, f: 8, e: 5 }],
      ['Five minutes', 'Five good ones.', { fam: 6 }],
    ],
    { need: { flag: 'ruth_note' } },
  ),
  ev(
    'family_move',
    [3, 4],
    'mum',
    'Your dad got the job. Four hours away. We have kept your posters. We have not kept the beanbag.',
    [
      ['Help them pack', 'You find your first racket. Nobody speaks for a bit.', { e: -15, fam: 20, f: 5 }],
      ['Stay and train', '"Of course, love." The beanbag is definitely gone.', { fam: -15, xp: { stamina: 0.6 } }],
    ],
  ),
  ev(
    'open_day',
    [1, 2],
    'priya',
    'Hillcrest open day. Come and play doubles with me against two parents who think they are very good.',
    [
      [
        'Destroy them kindly',
        'They are delighted to lose to you. Priya commentates.',
        { f: 8, fr: 3, e: -8, flag: 'priya_pal' },
      ],
      ['Skip it', 'She sends you the score anyway, with diagrams.', { e: 6 }],
    ],
  ),
  ev(
    'priya_serve',
    [3, 4, 5],
    'priya',
    'I have a new serve. I need a victim. In return, I will run you until you see colours.',
    [
      ['Deal', 'You see several.', { e: -16, xp: { stamina: 0.7, speed: 0.4 }, fr: 3 }],
      [
        'Only the victim part',
        'The serve is illegal in at least two ways. You tell her.',
        { e: -5, xp: { timing: 0.4 } },
      ],
    ],
    { need: { flag: 'priya_pal' } },
  ),
  ev(
    'anton_tea',
    [4, 5],
    'anton',
    'I retire when my knees say so, and they are clearing their throats. Tea? I will tell you the thing about finals.',
    [
      [
        'Hear the thing',
        '"At nine-all, do something boring." That is the thing.',
        { xp: { control: 0.5, timing: 0.5 }, e: -4, flag: 'boring' },
      ],
      [
        'Ask him to play instead',
        'Ninety minutes. He teaches without saying one word.',
        { e: -16, xp: { stamina: 0.8 } },
      ],
    ],
  ),
  ev('press_nico', [4, 5], 'press', 'Is Nico Vale all talk?', [
    ['"He is the best I have played."', 'He screenshots it and tells nobody.', { n: 18, r: 2 }],
    ['"Ask him after I beat him."', 'Great television.', { n: -14, r: 7, f: 5 }],
    ['"Ask about badminton."', 'They ask about your shoes.', { f: 3, k: -3 }],
  ]),
  ev(
    'jetlag',
    [5],
    'jo',
    'It is 4 a.m. where you are. Why is your light on? I can see it on my phone and yes that is a normal thing to have.',
    [
      ['Lie in the dark', 'Eventually it works.', { e: 16, fr: 3 }],
      ['Go for a run', 'A beautiful empty city. A dreadful afternoon.', { e: -10, xp: { stamina: 0.6 }, k: 6 }],
    ],
  ),
  // ---- how tall you are
  ev(
    'door_frame',
    [1, 2],
    'mum',
    'That is the third time you have hit the kitchen lamp. Your dad wants to move the lamp. I want to move you.',
    [
      ['Learn to duck', 'You duck all week. Your knees learn something.', { xp: { footwork: 0.4 }, fam: 3 }],
      [
        'Reach over it',
        'You can now change every bulb in the street, and you do.',
        { xp: { smash: 0.3 }, c: 8, e: -6 },
      ],
    ],
    { need: { tall: 1 } },
  ),
  ev(
    'basketball',
    [1, 2, 3],
    'jo',
    'The basketball coach asked me for your number. I said you were a very tall plant. She said she could work with that.',
    [
      [
        'One session with them',
        'Two hours of jumping. You are useless at the rest of it.',
        { e: -14, xp: { jump: 0.6 }, r: 1 },
      ],
      ['"I have a sport."', 'Jo tells her. Jo tells everyone, in fact.', { f: 6, fr: 4 }],
    ],
    { need: { tall: 1 } },
  ),
  ev(
    'plane_seat',
    [4, 5],
    'anton',
    'Eleven hours, and your knees were in my back for all of them. I have a stretch for long people. It is not dignified.',
    [
      ['Do the stretch', 'On the floor of an airport, with an audience. It works.', { k: -8, e: 8 }],
      ['Swap seats with him', 'He sleeps. You read the safety card forty times.', { e: -6, r: 2, f: 4 }],
    ],
    { need: { tall: 1 } },
  ),
  ev(
    'too_small',
    [1, 2, 3],
    'jo',
    'A selector left her notes on a chair. Next to your name it says "too small". I have not kept the notes. I have kept the chair.',
    [
      [
        'Pin the words over your bed',
        'You read them every morning, and then you run.',
        { f: 6, xp: { speed: 0.5 }, e: -8 },
      ],
      [
        'Laugh it off',
        'Mostly. You also reach for everything a little earlier that week.',
        { xp: { timing: 0.4 }, fr: 4 },
      ],
    ],
    { need: { tall: -1 } },
  ),
  ev(
    'under_the_tape',
    [2, 3],
    'priya',
    'People our size get told to jump. Nobody tells them we are already there. Want to do my footwork ladder? It is horrible.',
    [
      ['Do the ladder', 'It is horrible. You are quicker on Thursday.', { e: -14, xp: { footwork: 0.6 } }],
      ['Teach her your jump instead', 'She lands on you once. She is thrilled.', { e: -8, xp: { jump: 0.4 }, f: 3 }],
    ],
    { need: { tall: -1 } },
  ),
  ev(
    'pocket_rocket',
    [4, 5],
    'press',
    'The commentators have called you a pocket rocket eleven times this week. How do you feel about that?',
    [
      ['"Rockets go up."', 'It is on a T-shirt by the evening.', { r: 7, c: 20 }],
      ['"Ask the people I beat."', 'They do. The people you beat are quite polite about it.', { f: 6, r: 3 }],
    ],
    { need: { tall: -1 } },
  ),
  ev(
    'average',
    [1, 2, 3],
    'jo',
    'I measured everyone in the hall for a project. You are exactly the average. To the centimetre. I have never been so proud.',
    [
      ['Ask for a certificate', 'She laminates it.', { fr: 6, f: 3 }],
      [
        '"Average height. Nothing else."',
        'She writes that down too, and underlines it.',
        { f: 6, xp: { control: 0.25 } },
      ],
    ],
    { need: { tall: 0 } },
  ),
];
export const EVENT = Object.fromEntries(EVENTS.map(e => [e.id, e]));
