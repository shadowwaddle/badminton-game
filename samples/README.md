# Samples

Small things to look at and decide about. Nothing in here is part of the game: the build leaves this folder out, and the samples only read your save.

Start them with `npx vite --host`, then open the address in a browser.

## `car/`: one conversation in Mum's car

`http://localhost:5173/samples/car/`, or the same on a phone with the computer's address.

About a minute, with one choice. It is a test of how story scenes could feel: camera, rain, faces, sound, and answers that fade while you think.
Saying nothing is an answer too. Tap to move on to the next line. It shows your own player: the career's first, or else the one for quick matches.

- `main.js`: `film()` is the script, line by line, and `SHOTS` are the camera angles
- `people.js`: the game's own players, sitting down, with night light and faces that blink and talk
- `set.js`: the car, the hall and the street
- `glass.js`: rain on the windows, wipers, and the film look
- `sound.js`: rain, engine and radio, all made in code

## `menus/`: ideas for the menus, letters and colours

`http://localhost:5173/samples/menus/`: six ideas and the menu as it is, on the front page, the set-up and the result. The arrows go through them, "Mix your own" puts any buttons,
letters and colours together, and a tap on the court hides the picker. The address keeps the choice. All letters are free to use (SIL Open Font License, in `fonts/`).

`menus/ink.html`: six ways to do the one that was chosen, Ink: Snow, Sumi, Ensō, Noren, Woodblock and Moon. The characters are 羽 feather, 試合 match, 道 the way, 対戦 versus, 勝 win;
they can be hidden under "Mix your own".

## `people/`: how the characters could look

`http://localhost:5173/samples/people/`: one person at a time. Drag to turn them round, tap a name for the next, and a button to see the face.

Finished pictures are in `people/pictures/`; start with `faces.jpg` and `everyone.jpg`. Flat colour, one clean edge between light and shade, ink where shapes meet,
and ordinary people of different ages, heights and builds. Nothing here is in the game yet.

- `make/people.py`: who they are: face, build, colours, hair, clothes and pose, a few lines each
- `make/face.py`, `hair.py`, `body.py`: eyes, lids, brows and lips; hair sculpted lock by lock; clothes, shoes and racket
- `look.js`: how they are drawn. `turn.js`: the page. `draw.html` with `main.js`: for making pictures

The shapes are too big for the repository. To make them again: `LITE=1 MH_DATA=<folder> python3 make/people.py`, then the same with `one` at the end (needs numpy and scipy).
Bodies start from MakeHuman's base mesh and shape files, which are in the public domain (CC0); `MH_DATA` is a folder with its `3dobjs`, `rigs` and `targets`.

## `rally/`: how a match could look and feel

`http://localhost:5173/samples/rally/`: you and Nico at nine all, one rally, written beforehand. Tap to play; the buttons change the view and play it again.

An ordinary sports hall: block walls with timber panels, high windows, banners, a scoreboard, a steel roof with lamps. Ocean colours are in the paint and the light, nowhere else.
The mood is all lighting: daylight across the floor while the rally is gentle, a dark hall around a lit court when it gets fierce. The line under the score turns coral towards whoever is on top.
A shot leaves one brushstroke, broad and coral for a smash, and nothing is ever drawn over the birdie. The flight and the sounds are the game's own; the movement was written for this sample only.

- `rally.js`: the shots, one line each. `moves.js`: footwork and strokes, as a few key moments. `puppet.js`: joints worked out from where hands, feet and eyes should be
- `hall.js`: walls, court, net and people, with the two moods in `MOOD`. `stroke.js`: the brushstroke. `main.js`: camera, score and sound
- `pictures/`: finished pictures

The two bodies are too big for the repository. To make them again: `LITE=2 MH_DATA=<folder> python3 people/make/people.py moving you nico`.

`menus/fit.html`: pictures of three ways to make the front page and the hall behind it belong together.

## `sounds/`: everything you can hear

`http://localhost:5173/samples/sounds/`

A button for every piece of music, every short signal and the sounds of the court, to listen to them one at a time.

## `shots/`: every shot, slowly

`http://localhost:5173/samples/shots/`

Each shot as the game plays it: the way there, the stroke, and the way back. Half speed, single pictures, from any side. "Mark this moment" writes
down what looks wrong and when; "Copy all" puts the list on the clipboard.
