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

## `people/`: how the characters could look

`http://localhost:5173/samples/people/`: one person at a time. Drag to turn them round, tap a name for the next, and a button to see the face.

Finished pictures are in `people/pictures/`; start with `faces.jpg` and `everyone.jpg`. Flat colour, one clean edge between light and shade, ink where shapes meet,
and ordinary people of different ages, heights and builds. Nothing here is in the game yet.

- `make/people.py`: who they are: face, build, colours, hair, clothes and pose, a few lines each
- `make/face.py`, `hair.py`, `body.py`: eyes, lids, brows and lips; hair sculpted lock by lock; clothes, shoes and racket
- `look.js`: how they are drawn. `turn.js`: the page. `draw.html` with `main.js`: for making pictures

The shapes are too big for the repository. To make them again: `LITE=1 MH_DATA=<folder> python3 make/people.py`, then the same with `one` at the end (needs numpy and scipy).
Bodies start from MakeHuman's base mesh and shape files, which are in the public domain (CC0); `MH_DATA` is a folder with its `3dobjs`, `rigs` and `targets`.
