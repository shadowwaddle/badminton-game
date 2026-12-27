// What opponents say around a match. Plain data. {score}, {where} and {name} are filled in.
// huge: before a final or a duel. ahead, behind: between games, when they lead or trail. won, lost: at the end, when they won or lost.
export const RIVAL_TALK = {
  nico: {
    huge: [
      'This is the one people will ask about. Try to be in it.',
      'My dad has cleared a space on the shelf. I told him to wait.',
      'I slept badly. That is a compliment. Do not reply to it.',
      'Everyone here came to see one of us. Let us find out which.',
    ],
    ahead: [
      'You are still thinking about the last point. I can see it from here.',
      'One more like that and I can have my tea.',
      'You are better than this. It is slightly annoying.',
    ],
    behind: [
      'Fine. That was warm-up.',
      'Enjoy it. I am about to be very unpleasant.',
      'Do not look at my dad. I am not looking at him either.',
    ],
    level: ['One each. Obviously.', 'This is the bit I train for. You?'],
    won: [
      'Good match. I mean it. Do not tell anyone.',
      'You had me at one point. I will remember which.',
      'Same time next season.',
      'I will be insufferable about this for a week. Sorry in advance.',
    ],
    lost: [
      'Say nothing. Just shake my hand.',
      'You earned that. I hate how much you earned that.',
      'I am going to go and hit a wall for three hours.',
      'My dad is going to want to talk to you about your backhand.',
    ],
  },
  priya: {
    huge: [
      'Big one! I am not nervous. I have only talked for eleven minutes.',
      'My whole family came. There are nineteen of them. That is them singing.',
      'If I win I am running a lap. If I lose I am also running a lap.',
    ],
    ahead: [
      'You all right? You look puffed. I could go again right now. We are, actually.',
      'That was so fun. For me. Was it fun for you?',
    ],
    behind: ['Okay. New plan. The plan is running.', 'I am not tired. I want that written down.'],
    level: ['One each, I love this, do you love this?', 'Last one! I had a banana. Did you have a banana?'],
    won: [
      'That was so close I forgot to breathe. Hug? Handshake? Hug.',
      'You nearly had me! I will tell everyone you nearly had me.',
      'Nan says you play beautifully and I should learn from it.',
    ],
    lost: [
      'Noooo. All right. Good. No! Good.',
      'I ran nine kilometres for that. You ran ten. Fair.',
      'Teach me that one at the end. Not today. Today I sulk.',
    ],
  },
  tomas: {
    huge: [
      'In my family we do not lose finals. We also do not usually reach them.',
      'I have brought two rackets. One of us will break one.',
      'Big day. I had six eggs.',
    ],
    ahead: ['You see? Hard is a tactic.', 'Do not be sad. The shuttle is sad. You are only losing.'],
    behind: ['My arm is not even awake yet.', 'You put it where I am not. This is rude but clever.'],
    level: ['Now we stop being polite.', 'One and one. My coach is praying. He is not religious.'],
    won: [
      'You are strong. I am stronger. This is only maths.',
      'Good fight. Come, I buy the pancakes.',
      'I felt that match in my teeth. Thank you.',
    ],
    lost: [
      'I hit it so hard. You sent it back so soft. This is unfair and I respect it.',
      'I will be honest. I am going to cry in the van.',
      'You win. I carry your bag to the door. Only the door.',
    ],
  },
  ines: {
    huge: [
      'I finished the page about you last night. There is one question left.',
      'You will want to look at my racket. Look at something else.',
      'I do not get nervous. I get quiet. This is me quiet.',
    ],
    ahead: ['You guess when you are worried. You are guessing a lot.', 'Hm. Page four.'],
    behind: ['Interesting. You did not do that last month.', 'I will need a new page.'],
    level: ['So. The question.', 'I know what you will do first. Do you?'],
    won: [
      'You were right to go left. You went a little too early.',
      'That was not easy. I dislike saying so.',
      'I will send you the page. You may find it useful.',
    ],
    lost: [
      'You held it. You held the shot. Who taught you that?',
      'I was fooled. It is a strange feeling. Rather nice.',
      'I will think about this one for a while. In a good way, I expect.',
    ],
  },
  anton: {
    huge: [
      'At my age every final might be the last one. So I bring a sandwich.',
      'I have lost eleven of these. One gets better at the handshake.',
      'Play well. I would like this one to be worth the ice bath.',
    ],
    ahead: ['You are hurrying. The clock is not playing.', 'Good rallies. Sit down a moment. I am going to.'],
    behind: ['Ah. You have done some homework.', 'My knees would like a word with you.'],
    level: ['The third game. I have a small flat in the third game.', 'Now it is only stubbornness. I have plenty.'],
    won: [
      'You won the pretty rallies. I won the dull ones. There are more dull ones.',
      'Stay out here a minute. Listen to the noise. You will want it later.',
      'Next time bring that backhand from the start.',
    ],
    lost: [
      'There it is. I wondered when you would find it.',
      'Beautiful. I am going to tell people I taught you.',
      'You did not hurry once. Well. Once.',
    ],
  },
};

// Somebody you meet once, and who does not always have something to say.
export const STRANGER_TALK = {
  before: [
    'Is this court always this cold?',
    'I have heard about you. Mostly good.',
    'Good luck. That is all I have prepared.',
    'My coach says do not talk to you. So. Hello.',
    'I warmed up for an hour. I may have overdone it.',
    'You are taller on the poster.',
    'I like your racket. I will like it less in a minute.',
    'Have we met? No? We will have.',
    'I drove four hours for this, so please miss a few.',
    'Whatever happens, there is cake in the foyer.',
    'New shoes. If you hear squeaking, that is confidence.',
    'I am told I should look at your left foot. Is that a trick?',
  ],
  won: [
    'Well played. You will get the next one.',
    'I have no idea how I got that last one back.',
    'You had better shots. I had better luck.',
    'Phew. I thought you had me at the start.',
    'I am going to ring my mum.',
    'That was the best match I have played all year.',
  ],
  lost: [
    'Too good. Go and win the thing.',
    'I had a plan. You did not care for it.',
    'Can you do that every time? Really?',
    'Fine. There is still cake.',
    'Good hands. Annoyingly good hands.',
    'I am going to tell people it was closer.',
  ],
};

// What you can say back to a rival before a match that matters. What each does is shown on the button.
export const REPLIES = {
  warm: ['Good luck. I mean it.', 'Glad it is you.', 'Whoever wins, chips after?', 'You have been playing well.'],
  cool: ['See you out there.', 'Let us just play.', 'Hm.', 'I have a plan. That is all I will say.'],
  fire: ['Hope you packed a second plan.', 'I came here to win this.', 'Not today.', 'Watch closely. It goes quickly.'],
};

// Under the pictures at the end of a final.
export const LAST_WORDS = {
  won: [
    'Every early morning was for this.',
    'Somebody in the stand is crying. It is your mum.',
    'They are saying your name.',
    'You will remember the noise.',
  ],
  lost: [
    'So close. Remember how it felt.',
    'Nobody claps harder than the ones who saw how near it was.',
    'There will be another one. You will be better.',
    'You shake hands, and mean most of it.',
  ],
};

// When one of you is clearly the taller. up: you are, down: they are. Anybody without lines of their own uses `stranger`.
export const HEIGHT_TALK = {
  nico: {
    up: ['Everyone looks up to you. I am simply looking.', 'You are blocking the light. Is that the tactic?'],
    down: [
      'Can you see over the net from there? Just checking.',
      'I will hit it over you. Nothing personal. It is geometry.',
    ],
  },
  priya: {
    up: [
      'How is the weather up there? Sorry. I promised myself I would not.',
      'You get the high ones. I get everything else.',
    ],
    down: [],
  },
  tomas: {
    up: [],
    down: [
      'You are very small and very fast. It is like playing a bee.',
      'I will smash down. You are already down. This is a problem for me.',
    ],
  },
  ines: {
    up: ['Long arms. Long way to turn round.', 'You reach. I will put it where you have just been.'],
    down: ['You are closer to the floor. So is my drop shot.'],
  },
  anton: {
    up: ['More of you to turn round. I shall be asking you to turn round.'],
    down: ['Quick little thing, are you not. I was quick. I remember it well.'],
  },
  stranger: {
    up: [
      'Nobody mentioned that you were this tall.',
      'Do you play basketball as well? Sorry. You must get that a lot.',
    ],
    down: [
      'They said look out for the small one. So: hello.',
      'You are quicker than you look, I am told. You look quick.',
    ],
  },
};
// What a coach adds when the other player is not of ordinary height.
export const HEIGHT_TIPS = {
  tall: [
    'Long arms, slow to turn. Go in front, then behind.',
    'Do not lift short to someone that tall. Deep, or not at all.',
    'Keep it low and keep them moving. Height is no use at the ankles.',
  ],
  short: [
    'Quick feet, short arms. Put it over their head and into the corners.',
    'You will not outrun that one. Send it deep and make them jump for it.',
    'They will get there. Make sure they get there stretched.',
  ],
};
