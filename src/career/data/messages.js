// The phone. Plain data. {nico} and friends are filled in; {score} is the last score, {name} is you, {cup} the event.
export const MESSAGES = {
  start: [['mum', 'Good luck at your new school. There is a banana in your bag. There has been since Tuesday.']],
  win: [
    ['jo', 'I filmed it. You do a little fist when you win. I have it in slow motion.'],
    ['mum', 'Your dad is telling the man at the petrol station. {score}, he says. He has added a backflip.'],
    ['dad', 'NICE ONE.'],
    ['coach', 'praise'],
    ['jo', '{score}. I screamed. A librarian has views.'],
  ],
  loss: [
    ['jo', '{score}. I have deleted the footage. I have not deleted the footage. I can if you like.'],
    ['mum', 'There is food. There is no conversation required with the food.'],
    ['coach', 'scold'],
    ['dad', 'Nice one anyway.'],
    ['jo', 'Unrelated: here is a picture of a very small goat.'],
  ],
  beatNico: [
    ['nico', 'The floor was slippery. Rematch.'],
    ['nico', '{score}. Fine. That was good. I will deny sending this.'],
    ['jo', 'You beat Nico. His dad folded his programme into a very small square.'],
  ],
  lostNico: [
    ['nico', 'Good game. I am required to say that.'],
    ['nico', '{score}. You were close for a bit. I did not enjoy the bit.'],
    ['jo', 'He did a lap. Who does a lap?'],
  ],
  title: [
    ['mum', 'You WON {cup}. I have cried in the car. Your father has cried near the car.'],
    ['jo', 'Champion of {cup}. I want it noted I was here before it was fashionable.'],
    ['coach', 'praise'],
    ['nico', 'Enjoy {cup}. Keep it dusted. I will want it.'],
  ],
  out: [
    ['jo', 'Out of {cup}. Chips? Chips.'],
    ['mum', '{cup} was lucky to have you, which I know is not how it works.'],
    ['coach', 'low'],
  ],
  goal: [['coach', 'You did what I asked. I am as surprised as you are.']],
  tired: [
    ['mum', 'You sent me a voice note that was just breathing. Please rest.'],
    ['coach', 'You look like a dropped coat. Rest before you train.'],
  ],
  grades: [['mum', 'Your school sent a letter with the serious font. Study, please.']],
  friendLow: [['jo', 'Do you still have this number? It is Jo. From your life.']],
  familyLow: [['dad', "Your mother says she is not waiting up to hear from you. She is in a chair, awake."]],
  injury: [['coach', 'Two weeks light. I mean light. I will know.']],
};

// Endings, the best first: the first whose test passes is yours. The tests are in legacy.js.
export const ENDINGS = {
  gold: {
    title: 'The Gold',
    text: 'Concord Games champion. Years later people still ask about the final, and you still cannot remember the last point, only the noise, and Nico saying your name.',
  },
  double: {
    title: 'Champion of the World',
    text: 'The Games slipped away, but nobody can take the world title. It sits on the shelf beside a very old banana your mother refuses to discuss.',
  },
  pair: {
    title: 'The Other Half',
    text: 'No gold, but the rivalry became the story. You and Nico open a hall together and argue about the booking system until you are both grey.',
  },
  coach: {
    title: 'Riverside Again',
    text: 'You go back to the school hall with the soft floorboard. A small child asks for the one where it goes really high. You have all afternoon.',
  },
  tour: {
    title: 'A Life on Tour',
    text: 'You never quite won the big one. You won plenty of others, saw forty cities and several of their airports, and would not trade a rally of it.',
  },
  quiet: {
    title: 'Sunday Player',
    text: 'The tour moved on without you. On Sunday mornings you play at the club, badly on purpose against beginners and not at all badly against anyone smug.',
  },
};

// Sentences on the legacy page for things you chose.
export const LEGACY = [
  ['captain', 'Captained Riverside High.'],
  ['nico_captain', 'Gave the captaincy to Nico, who never forgot it.'],
  ['honest', 'Once called a shuttle in when nobody would have known.'],
  ['owned_up', 'Owned up to the line call, years late.'],
  ['helped_sam', 'Taught a nine-year-old with a tennis racket.'],
  ['sam_racket', 'Sam still sleeps near that racket.'],
  ['sam_hit', 'Got lobbed, twice, by a boy you once coached.'],
  ['bao', 'Swept the corners.'],
  ['stood_by', "Stood by Nico through the summer of the elbow."],
  ['mended', 'Mended things with Jo.'],
  ['premiere', 'Starred, in a wig, in an award-nominated film.'],
  ['rehab', 'Finally looked after that ankle.'],
  ['repaid', 'Paid for a leaking caravan.'],
  ['graduate', 'Passed the resit.'],
  ['mentor', 'Talked a junior out of quitting.'],
  ['dropped_volt', 'Gave up the fizzy-drink money.'],
  ['flag_bearer', 'Carried the flag at the Concord Games.'],
  ['wristband', 'Played the Games in another man\'s damp wristband.'],
  ['kept_frog', 'Kept the rubber frog.'],
  ['peace', 'Told Nico the truth the night before the end.'],
  ['boring', 'Learned to do something boring at nine-all.'],
  ['anton_page', 'Read about a left knee, and was kind.'],
  ['tomas_drop', 'Taught Tomas Brandt a drop shot, or tried.'],
  ['dad_feeds', 'Turned your dad into the worst shuttle feeder in the county.'],
  ['own_way', 'Turned pro on marked-down bread.'],
  ['fairplay', 'Warned Owen before taking his place.'],
  ['hungry', 'Took a varsity place without a second thought.'],
  ['filmed', 'Studied Nico long before it was normal.'],
  ['varsity', 'Made varsity as a freshman.'],
  ['state_run', 'Went deep at the state championships.'],
  ['national_champ', 'National champion.'],
  ['world_champ', 'World champion.'],
  ['gold', 'Concord Games gold.'],
];
