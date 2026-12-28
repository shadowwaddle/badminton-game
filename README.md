# Feather

A badminton game for phones, drawn like a serious animated film. Left thumb runs, right thumb plays the shot.

**Play it:** https://shadowwaddle.github.io/badminton-game/ (hold the phone sideways)

```sh
npm install
npm run dev      # play on this computer
npm run phone    # play on a phone on the same Wi-Fi
npm test         # all the tests
npm run build    # the version that gets published
```

## Rules we do not break

These came out of playtesting. Every new feature has to respect them.

1. **Smooth comes first.** 60 frames a second on a phone. An effect that costs frames gets cut.
2. **The stick is always obeyed at once.** A weak player is slower, never laggier.
3. **The game runs at one speed.** Harder opponents are better players, not a faster game.
4. **Movement is real badminton.** Split step, lunge, recover. Dashes are a choice, not the way to get around.
5. **It looks like a real sports hall**, crisp and with no haze, and the people in it are anime characters.
6. **Everything is original** or licensed for a commercial app.
7. **The game is free.** Nothing is sold; coins are only earned by playing.
8. **Career is fully offline.** Online 1v1 is an exhibition and never touches career progress.

## Roadmap

Do the phases in order unless noted. Tick things off here. A phase is finished when its "Done when" line is true.

### 0. Groundwork

Small, but everything after it is easier and can then be built side by side.

- [ ] Play the current version on a real iPhone and a real Android phone for ten minutes each. Note frame rate and heat
- [x] Format the code. Many lines are hundreds of characters long, so two people (or agents) editing one file will collide
- [x] Give each player their own **stats** (`stats.js`), from 1 to 10, where 6 plays exactly like the game did before
- [x] Five **heights**, 160 to 192 cm (`heights.js`): tall reaches further and higher and hits harder, short is quicker to everything and better at keeping out a fast smash (`guard`), which very tall players have to fold up for. Short players also jump and dash for much less energy (16 jumps on a full bar, where others have 9), fly a little further and are back on their feet sooner. In a match with the computer, a friend and the career alike; in a career it is chosen at the start and stays, and rivals, coaches and the story know it. `node tools/heights.js` plays them all against each other; with all stats at 6 and at 8 (`County 8`) each wins 48 to 52% of the points
- [x] Split `main.js` into match, menus, camera and settings
- [x] One **save file** with a version number, so later updates never wipe someone's progress
- [x] **Cooler devices**: menus and paused matches draw far fewer frames, matches at most 60 a second, and Settings has a Picture choice (Best, Balanced, Battery saver)
- [x] **Left-handed players**: rules, strokes and footwork are an exact mirror image
- [x] A **backup code** for the whole save (Settings, Save), to bring it back on any phone or browser, and a **reset** to start from scratch, both with an undo
- [x] **Arms** only do what arms can (`arm.js`): limits for shoulder, elbow and wrist, the hand never goes through the body, and the elbow takes the easiest way. `node tools/arms.js` plays matches and lists every arm out of joint
- [x] Plays from the Home Screen like an app; phones are asked once, before a career starts
- [x] Run the tests automatically on every push

**Done when:** with standard stats the game plays exactly as it does now, and the tests prove it.

### 1. Juice

Same gameplay, much more reward. The game already announces every hit, jump, dash, dive, landing and point, so effects can hang off those without touching the rules.

| Moment         | See                                                               | Hear                                | Feel            |
| -------------- | ----------------------------------------------------------------- | ----------------------------------- | --------------- |
| Hard smash     | A few frames of freeze, camera kick, shuttle streak, speed pop-up | Layered crack that grows with speed | Strong buzz     |
| Perfect timing | Flash on the strings, bright trail                                | Clean ping that rises with a streak | Short tick      |
| Jump           | Dust ring, slight camera lift                                     | Shoe squeak, breath, landing thump  | Tick on landing |
| Dash or lunge  | Dust kick, a faint after-image                                    | Push-off scuff                      | Light tick      |
| Dive save      | Slide marks, slow moment if it comes off                          | Slide, crowd gasp                   | Long buzz       |
| Long rally     | Rally counter grows, crowd stands up                              | Crowd noise builds with every shot  |                 |
| Match point    | Lights dim round the court                                        | Hush, heartbeat                     |                 |

- [x] Effects system with one strength setting, and a "reduced motion" option
- [x] Effects for each row above (except slow motion on a dive save and a camera lift on jumps)
- [x] New sound set: several versions of each hit so none repeats, shoes, crowd, umpire calls, menu sounds, music
- [x] The shuttle on the strings: five recordings of real hits, cut out and evened (`src/sounds/`), and a version worked out in `strings.js` that plays until they are loaded. All from Freesound, in the public domain (CC0): 324244 by PerMagnusLindborg, 418533 by 14FPanskaBubik_Lukas, 379325 by 13FPanska_Marval_Lukas, 734893 by lastraindrop, 629922 by kyles. Hits go round the compressor, which would flatten the crack. `tools/listen.html` on the dev server compares them
- [x] A hard shot starts with the whip of the racket, a few hundredths of a second, quiet, and part of the hit (`swish.js`). A full smash is crack first: the strings, their top again a hair later, a short bright burst and the walls throwing it back, with only a small punch underneath, while everything else steps back for a moment. The crowd draws its breath as somebody loads and jumps, and is cut off by the hit
- [x] Settings, Sound: a slider each for everything, racket, smash blast, movement, crowd reactions, crowd chatter, music, chimes, heartbeat and buttons (`VOLUMES` in `save.js`)
- [x] The crowd has several ways to take everything (nine for a smash) and never uses the last three again; it also answers a smash that comes back, and fills the silence between points
- [x] A crowd made of voices, hands and drums that reacts differently to a smash, a save, a long rally, a mistake and a win, and is as big as the hall
- [x] Point-won and match-won celebrations

The freeze must be visual only or very short, and must not eat the player's input. Online matches cannot stop the clock.

**Done when:** someone watching with no explanation can tell a great smash from an ordinary one, and the frame rate has not dropped.

- [x] Loading screens: from the first moment of the page, and over anything slow to put up (`src/loading.js`, drawn in `index.html`)
- [x] Clip mode: a good rally as a tall video with sound, to share (`src/clip.js`, `src/rallies.js`). Still to try on an iPhone and an iPad

### 2. Career

A whole playing life, from a 14-year-old at tryouts to the national team at the Games. Works with no connection at all.

**The loop:** each week brings a story and two things to do (train, lesson, rest, physio, study or work, friends, family, scout) → play the match or tournament → the story answers to what happened.

| Chapter             | Where                                    | What is at stake                                            |
| ------------------- | ---------------------------------------- | ----------------------------------------------------------- |
| 1. Freshman year    | Riverside High                           | Tryouts, junior varsity, a varsity place, the district meet |
| 2. Senior year      | Riverside High                           | Captaincy, district and state championships, scouts         |
| 3. Crossroads       | College, national academy or turning pro | Three different calendars, coaches, money and rivals        |
| 4. Breaking through | National circuit                         | First trips abroad, the national championships              |
| 5. World tour       | World                                    | Ranking, World Championships, the Concord Games             |

| Stat     | What it changes                         |
| -------- | --------------------------------------- |
| Speed    | Running speed                           |
| Footwork | First step, recovery, running backwards |
| Jump     | Height, and how often                   |
| Smash    | Shot power                              |
| Control  | How close to the aim shots land         |
| Timing   | Size of the "perfect" window            |
| Stamina  | How long all of it lasts                |

- [x] Stats from 1 to 10. New players start low; 6 is today's feel
- [x] **No fast way up.** Every season has a level: practice counts for more on a stat that lags behind it and for less on one that is ahead, each chapter has a highest value, and coins buy at most two points a season (`growth.js`). `test/progress.test.js` plays careers that try every trick and must end level with the opponents
- [x] **Points are never enough for everything.** Each chapter has a budget for all stats together (26, 33, 41, 47, then 52 of a possible 70). With all of them spent, one can be given up to move it (`growth.js`)
- [x] **Seven traits, three at most** (`traits.js`): one for each stat, each with a gain and a cost. The ends of chapters 1, 2 and 4 offer those of your three best stats, two after a wildcard. One can be swapped, once, from chapter 4. Opponents have them too
- [x] **Trophy room** (`career/trophies.js`, `ui/room.js`, `ui/trophy.js`): a shelf with all 17 cups, won or still in the dark, the score against every rival, records, and everybody who ever had a career with the ending they found. It is shared by all careers: a new one moves the old one there instead of deleting it, and backup codes carry it. College, academy and turning pro have cups of their own, so no single career wins them all
- [x] Every upgrade says what it does in real units, worked out from the rules (`career/numbers.js`)
- [x] Finish high enough in the table to move on, or play the season again. A wildcard comes in the end, so nobody is stuck
- [x] Leaving a match can be done once; the second time it is lost
- [x] Energy, form, strain, grades, reputation and relationships, each with an effect that the screen explains. Form and tiredness shift a match slightly, never how fast the controls answer
- [x] Six coaches with their own speciality, price, conditions, trust and perk, who set a tactical goal for each match
- [x] One main rival and four recurring ones, with head-to-head records and lines that remember the score
- [x] Decisions with consequences that come back later, a phone of messages, brackets, team ties, ranking tables, several endings
- [x] Smash, footwork and timing drills, each under a minute and always skippable
- [x] Saves from the earlier five-stage ladder carry over name, kit, stats and coins
- [x] Rackets and shoes with small trade-offs; sponsors for the racket and the shirt who give gear and weekly coins, ask for something, and drop you if you fall short (`data/gear.js`)
- [x] Things to save for from chapter 3: special kits and racket paint (only for show), a home gym (training counts 3% more a level, inside the season limit) and a physio paid by the week (`data/extras.js`)
- [x] Opponents think more from chapter 3, and most on the world tour: they choose the shot that makes you run, and wait where you keep hitting (`wits` in `ai.js`). Smash nearly every high shuttle and they expect it: they start earlier, stand a step deeper and stop lifting to you, and the screen says "They expect the smash". A few drops and clears make them forget. `node tools/spam.js 4` measures it: on the national circuit a County player with a full smash wins 88% of games by mixing shots and about half by only smashing (it was all of them). They are no faster or stronger for it, and quick matches have none
- [x] Character maker: face, 20 hairstyles, fringes, dye, marks, build, tops, bottoms, socks, wristbands, bows, earrings, arm sleeves and 20 ready-made outfits, with a live view and a portrait, for career and quick matches
- [x] **Every match has a weight** (`stakes.js`): ordinary, big or huge. Huge is a final, a duel with a rival who is level with you (one a season) or a must-win. Before a match the screen says what a win and a loss mean, afterwards what moved and what is next. A huge loss costs form, trust and a week of sponsor coins; the next win gives some of it back. Nothing here trains a stat
- [x] **Best of three** in finals and duels. Every finished game is saved, so you can stop between games and carry on another day; a lost game stays lost. In the break the coach offers three small, even trades for the next game (`tactics.js`)
- [x] **Easy, medium, hard** (`difficulty.js`), chosen at the start and again before each season. It changes how well opponents play and think, never the speed or the controls. Medium opponents are what everybody had before; hard ones are County to Elite from the first match
- [x] Short scenes for matches that matter (the walk on, the break, the end of a final), skipped by a tap; a coach beside the court; rivals who comment and can be answered (`talk.js`)
- [ ] Daily challenge

Best (10) against worst (1) in one stat, share of points won by computer players: speed 65%, control 64%, smash 63%, footwork 61%, timing 57%, stamina 57%, jump 56% (`node tools/balance.js`).

`node tools/ladder.js` plays whole careers with a middling computer player and sensible weekly choices; `builds` does it for nine ways of spending the points. They win about 65% of their matches in chapter 1, 55% in chapter 2, 23 to 55% in chapters 3 and 4 and 12 to 42% on the world tour (five careers each, so roughly). Never training wins almost nothing after chapter 2. `node tools/traits.js` measures traits: against the same points spread evenly and no traits, the strongest set of three wins about 56% of the points and the weakest about 48%. A person is not the computer, so real playtests decide the rest.

`node tools/ladder.js diff` plays each difficulty. Matches won in chapters 1 to 5, six careers each: easy by a Club player 85, 86, 90, 84, 82%; medium by a Club player 61, 55, 58, 34, 12%; hard by a County player 42, 52, 29, 35, 22%. A Club player on hard wins about one in twenty.

Balance is tested by simulation: `tools/simulate.js` plays matches without graphics, so thousands of computer matches can check that each upgrade helps, none is a must-buy, and there is no wall where players get stuck.

**Watch out:** a weak starting player must still feel good to control. Lower the top speed and power, never the response.

**Done when:** a new player wants "one more match" for an hour, and the simulations show no broken build.

### 3. Abilities (replaced by traits for now)

The career has traits instead (above). An earlier idea, kept in case it is wanted, was **signature skills** that are real badminton, pushed a little past real life:

- **Jump smash:** a full-power smash from the very back
- **Tumbling net shot:** the shuttle wobbles and has to be taken late
- **Double action:** a longer hold that sends the opponent the wrong way
- **Second wind:** once a game, recover stamina
- **Chinese split:** one impossible save

Equip two. Charge them with perfect timing and long rallies, so they reward good play.

- [ ] Prototype two skills behind a switch
- [ ] Play ten matches with and ten without, then **keep or bin the idea**

**Done when:** that decision is made.

### 4. Online 1v1

The prototype can start any time after phase 0. It is the riskiest part, so find the problems early.

**How it works:** each phone runs the whole game with its own player on the near side, so movement never feels delayed. The other player is a puppet, drawn a fraction of a second in the past. Whoever hits sends the whole flight, and the shuttle's own time bends a little so that it meets both rackets. The host calls the points; the player a shuttle flies to says whether they reached it. The phones share a clock and connect directly (WebRTC). The free public [PeerJS](https://peerjs.com) server only introduces them.

- [x] Let the view and controls work from either side of the net (everything received is turned half a turn, so player 0 is always you)
- [x] Two players in two browser windows, with fake delay and dropped messages
- [x] Play a friend with a link or room code
- [x] Disconnects, rejoining, app sent to the background (25 seconds to come back, then the rally is replayed)
- [x] Rematch and quick emotes (no open chat, which would need moderation)
- [ ] Try it between two real phones: same Wi-Fi, two homes, mobile data
- [ ] A relay for networks that block direct connections. Without one, some pairs of phones cannot connect. It costs money: `ice` in `online/peer.js` is the place for it
- [ ] Quick match with strangers, if friends-only turns out not to be enough

It is an **exhibition**: evenly matched players, no ranks, no rewards, nothing carried to or from career.

- [x] Five ready-made styles (all-rounder, smasher, wall, trickster, runner). Each has the same total of 42, every stat from 5 to 7
- [x] You play as your own player from the character maker, with a name and a face

**Done when:** two people on different mobile networks can finish a match that feels fair to both.

### 5. iPhone and Android apps

**On hold (December 2026):** the game stays on the web for now, because the store accounts cost money.

**Suggested approach:** wrap this same game with [Capacitor](https://capacitorjs.com), so there is one codebase and no rewrite.

- [ ] First build running on a real iPhone and Android phone (try this right after phase 0: it shows speed problems early)
- [ ] Real vibration. iPhones do not offer it to web pages, so it needs the app
- [ ] Save in the phone's own storage, then cloud save
- [ ] Notch, rotation lock, phone calls, sound on silent, low battery
- [x] First visit: make your player, then a short tutorial with a coach. It can be played again from Settings
- [ ] Icon, launch screen, screenshots, privacy policy, age rating
- [ ] Check that the name "Feather" is free in both stores
- [ ] TestFlight and Google Play test groups, then release

Needs a paid Apple developer account and a Google Play account. Check both stores' current fees, review rules and testing requirements before setting a date: Google can require a long test with real testers for new personal accounts.

**Done when:** it is in both stores.

## Decisions

Made: free for now; career offline only; 1v1 is an exhibition with free choice of character and one of five even styles.

Still open:

- Do abilities stay? Decide after the phase 3 test
- Should this code stay public? Decide before release. Free hosting on GitHub Pages depends on it

## Career editor

The menu has an **Editor** button while developing (`npm run dev`). A published build does not contain it. It jumps to any week, chapter, crossroads or ending, sets every stat, coin and relationship, changes coach and traits, wins or loses a match without playing it, sets the difficulty, and jumps to the next final or to one game each in it. It has its own save, so a real career is never changed.

## How the code is laid out

| Files in `src/`                           | Job                                                                                                                                                                                                                                     |
| ----------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `game.js`, `physics.js`, `between.js`     | Rules, movement, shuttle flight, between points. No graphics                                                                                                                                                                            |
| `traits.js`                               | The seven traits: what each gives and costs                                                                                                                                                                                             |
| `stats.js`                                | What each stat from 1 to 10 does to a player                                                                                                                                                                                            |
| `career/`                                 | Career: `data/` is the story (chapters, people, events, messages), the files beside it are the rules (no graphics), `ui/` is the screens                                                                                                |
| `looks.js`, `maker.js`                    | Every choice of face, hair and kit; the character maker                                                                                                                                                                                 |
| `online/`                                 | Playing a friend: `netgame.js` the match, `wire.js` messages and clock, `session.js` lobby, `peer.js` connection, `ui.js` screens                                                                                                       |
| `portrait.js`                             | The portraits: the same figures as on court, photographed in a small studio                                                                                                                                                             |
| `ai.js`                                   | Computer opponents                                                                                                                                                                                                                      |
| `character.js`, `strokes.js`, `shapes.js` | Player poses; the stroke bank: every shot in five playing styles                                                                                                                                                                        |
| `people/`                                 | The figures: `figure.js` puts body, clothes and hair together, `bones.js` the skeleton at rest, `paint.js` the drawn face, `draw.js` light, ink lines and hair, `wardrobe.js` and `print.js` the kit, `gear.js` racket and small things |
| `player.js`                               | The body that follows those joints                                                                                                                                                                                                      |
| `public/people/`, `tools/people/`         | The shapes of bodies, clothes and hair, and the Python scripts that make them (from the free MakeHuman data)                                                                                                                            |
| `themes.js`                               | The six arenas: school, club, college, academy, national, world                                                                                                                                                                         |
| `scene.js`, `room.js`                     | Court, hall, crowd                                                                                                                                                                                                                      |
| `surface.js`, `picture.js`                | Materials, reflections, glow, automatic quality                                                                                                                                                                                         |
| `graphics.js`, `settings.js`              | Graphics presets and floor finish; the Settings page                                                                                                                                                                                    |
| `touch.js`                                | Thumb controls                                                                                                                                                                                                                          |
| `audio.js`, `strings.js`, `crowd.js`      | Sound, all generated in code; the people in the hall: their voices, and what they do at a smash, a save, a point, by size of hall                                                                                                       |
| `effects.js`, `juice.js`                  | What you see, hear and feel when something happens, and its settings. Juice goes here                                                                                                                                                   |
| `juice-logic.js`                          | The sums behind the effects (streaks, volume, match point), tested without graphics                                                                                                                                                     |
| `camera.js`, `stage.js`                   | Camera; renderer, hall and picture quality                                                                                                                                                                                              |
| `tutorial/`, `front.css`                  | The first visit and the lessons (`lessons.js` has the rules, `ui.js` the screens); the front page                                                                                                                                       |
| `save.js`, `state.js`                     | Saved progress; what the current match is doing                                                                                                                                                                                         |
| `backup.js`, `safe.js`                    | The backup code; the Save page and the Home Screen card                                                                                                                                                                                 |
| `stroke.js`                               | The white brush stroke under what is chosen, and how it slides to the next choice                                                                                                                                                       |
| `main.js`                                 | Ties it together: match loop, menu, keyboard                                                                                                                                                                                            |

Rules stay separate from graphics. That is what lets the tests, the simulations and online play work, so please keep it that way.

## Finishing a change

1. `npm test` passes, with a new test if the rules changed. `npm run format` tidies the code
2. Still 60 frames a second, and tried on a phone if it touches graphics or controls
3. Tick the box above
