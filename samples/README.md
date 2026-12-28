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
