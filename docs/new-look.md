# The new look: rules for everyone working on it

Branch `new-look`. The game moves from pixel art to clean drawn people in a real sports hall: flat colour, one clean edge between light and shade, dark ink lines.
See `samples/people/pictures/`, `samples/rally/pictures/` and `samples/README.md`. Ocean tones (deep teal, slate, foam white, sand, coral for what matters) set the mood; calm and drama come from light. Never waves, foam or sea. Menus and text are ink and snow: a dark blue night, Shippori Mincho letters, and one thin brush line under what is chosen (`src/stroke.js` slides it to the next choice). Behind the front page the hall is dark round a lit court (`EVENING` in `src/themes.js`); matches are in daylight. No Japanese characters.

## What must not change

Physics, timing, controls, difficulty, sounds and **every animation**. The game computes each pose as joint positions (`makePose` in `character.js`); the body only hangs on them. So these files are closed, not one character may change:
`game.js physics.js character.js strokes.js arm.js ai.js touch.js between.js camera.js audio.js strings.js swish.js crowd.js heights.js stats.js traits.js juice-logic.js rallies.js save.js` (one new default setting in `save.js` is allowed to the hall), `career/*.js`, `career/data/*`, `online/protocol.js wire.js peer.js session.js netgame.js`, `test/*` unless the file under test is yours.
`looks.js`: ids of all existing choices stay valid (old saves, online play); labels may improve, new choices may be added at the end.

## Who owns what

| Part         | Files                                                                                                                                                                                                                                         |
| ------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **body**     | `src/people/*` except the wardrobe's, `src/player.js`, `src/portrait.js`, `src/face.js`, `src/head.js`, `src/body.js`, `tools/people/bodies.py`, `public/people/body-*`, `face-*`; the 3D figure in `src/career/ui/figure.js`, `trophy.js`    |
| **wardrobe** | `tools/people/wardrobe.py`, `hair.py`, `src/people/wardrobe.js`, `src/people/print.js` (shirt patterns, name, number), `src/looks.js`, `src/skin.js`, `src/wear.js`, `src/hair.js`, `public/people/top-*`, `bottom-*`, `hair-*`, `worn-*`     |
| **hall**     | `src/room.js`, `scene.js`, `picture.js`, `surface.js`, `themes.js`, `effects.js`, `stage.js`, the drawing in `juice.js` (not its timing or sounds), `src/graphics.js`                                                                         |
| **menus**    | `index.html`, all `.css`, `src/maker.js`, `loading.js`, `clip.js` and `safe.js` screens, `career/ui/views.js scenes.js index.js room.js html.js editor.js`, `online/ui.js styles.js look.js`, `tutorial/ui.js`, texts and markup in `main.js` |

Nobody else's file is edited: ask through your report instead. If you must cross a border by a line or two, say so in the report.

## The shared space for bodies and clothes (`tools/people/core.py`)

One space for all shapes: MakeHuman's resting pose, metres, feet at y 0. Two bodies `f` and `m`, base build `athletic`, with `slim` and `strong` as extra offsets. Weights go to the game's 21 bones.
`core.write` makes a file, `part(name)` in `src/people/file.js` reads it. **Mesh files** (body, clothes, hair, shoes, hats) all have these arrays:

- `p` Int16 ×3 position in 0.1 mm; `n` Int8 ×3 normal (×127); `f` Uint16 or Uint32 triangles; `si`, `sw` Uint8 ×4 bones and shares (of 255)
- `d.slim`, `d.strong` Int16 ×3 offsets in 0.1 mm (left out where nothing changes; more may be added, such as `d.jaw-round`)
- `u` Int16 ×2, optional: for tops and dresses the flat cut, front in 0–4095 and back in 4096–8191 across, 0 at the hem to 8191 at the collar upwards
- `k` Uint8, optional: which colour a point takes, an index into `meta.colours` (names such as `shirt`, `second`, `shorts`, `sock`, `shoe`, `cuff`, `band`, `hair`, `dye`, `skin`, `white`, `dark`)
- `meta`: `joints` (from `core.joints`) for bodies only; `sex`; `hides`, a list of body regions that cannot be seen under it (`chest`, `belly`, `hips`, `thighs`, `shins`, `upperarms`, `forearms`, `feet`, `scalp`)

`src/people/wardrobe.js` exports `wardrobe(k)`: from a dressed look, `{ files: [{ name, kind: 'cloth'|'hair'|'hard'|'skin', colours: {…}, print: canvas texture or null }], hides: [...] }`. The body assembles all files into the figure.

Names: `body-f`, `top-<id>-<f|m>`, `bottom-<id>-<f|m>`, `hair-<style>` (made on one head; both heads share the skull space through `d.m`), `worn-<thing>`.

## Limits

Phones and iPads first, 60 pictures a second. One dressed player in a match: at most 30,000 triangles, 6 draw calls besides ink and shadow, 1.2 MB downloaded; everything together under 6 MB. A file is fetched when first needed, and a figure appears whole.

Clothes are real badminton and athletic wear for both sexes; skirts have shorts under them and a normal sports length; everybody is dressed, and no camera looks up at anyone.

## Working together

All work in this one folder on `new-look` at the same time. Do not commit, switch branches, stash or reset; the lead commits. Never leave the game broken: build beside the old code, switch at the end. The dev server already runs on port 5173 (do not start or stop one).
Temporary files go in your own folder under `$CLAUDE_JOB_DIR/tmp/<part>`. Keep slow commands short, not more than two heavy ones at a time. Prettier for JS (`npx prettier --write` your files only). Look at your own pictures critically before you say something is finished.
The repository is public: no story secrets in it, no personal details.
