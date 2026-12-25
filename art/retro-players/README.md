# Retro badminton players

Two late-90s console style players for a normally rendered 3D scene. The retro effect sits on the character only, so the court, crowd and menus stay as they are.

| File | What it is |
| --- | --- |
| `player-blue.glb`, `player-red.glb` | Rigged, textured, animated models with a racket (about 1,450 triangles each) |
| `retro-character.js` | three.js helper that adds the corner wobble, limited colors and dithering |
| `texture-blue.png`, `texture-red.png` | Copies of the 128 x 128 textures, for repainting. The models already contain them |
| `preview.png` | What they look like |

## Use them in three.js

```js
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { applyRetroLook } from './retro-character.js';

const gltf = await new GLTFLoader().loadAsync('player-blue.glb');
applyRetroLook(gltf.scene);
scene.add(gltf.scene);

const mixer = new THREE.AnimationMixer(gltf.scene);
const ready = THREE.AnimationClip.findByName(gltf.animations, 'Ready');
mixer.clipAction(ready).play();
// every frame: mixer.update(deltaSeconds)
```

In Unity, Unreal, Godot or Blender, import the `.glb` files and set texture filtering to nearest (point). The helper file only works in three.js.

## Model facts

- Units are metres. The players are about 1.85 m tall in the T-pose, hair included, and stand on y = 0.
- They face +Z. Turn the near player by 180 degrees if they should face -Z.
- They hold the racket in the right hand.
- `Racket` is a separate mesh on the `RacketSocket` bone, so you can hide it and attach your own.
- `RacketHead` is an empty point in the middle of the strings. Use it for hit checks.
- Bones: `Hips`, `Spine`, `Neck`, `Head`, then `Left` and `Right` versions of `Arm`, `ForeArm`, `Hand`, `UpLeg`, `Leg` and `Foot`. The red player also has `Ponytail`. The rest pose is a T-pose.

## Animations

They play in place, so the game moves the player.

| Clip | Length | Loops | Racket meets shuttle at |
| --- | --- | --- | --- |
| Ready | 1.2 s | yes | |
| Run | 0.6 s | yes | |
| ShuffleLeft, ShuffleRight (player's own left and right) | 0.6 s | yes | |
| Smash | 1.2 s | no | 0.4 s |
| Lift | 1.2 s | no | 0.4 s |
| Backhand | 1.0 s | no | 0.4 s |
| Serve | 1.4 s | no | 0.6 s |
| Win | 1.0 s | yes | |

## Adjust the effect

`applyRetroLook(model, { wobble: 240, colorSteps: 31, dither: 1, pixelSize: 2 })`

- Lower `wobble` for shakier corners, or set it to 0 to turn it off.
- Lower `colorSteps` for fewer colors.
- Set `dither` to 0 for clean color bands.

## Prompt for Claude Code

> Replace the two player models in my badminton game with `player-blue.glb` (near player) and `player-red.glb` (far player) from this folder. Read `README.md` first. Apply `applyRetroLook` from `retro-character.js` to the players only, and leave the court, crowd, lighting and menus unchanged. Match the size and facing of my current players. Connect my existing movement and shot states to the included clips, and line up each shot so its contact time in the README lands when the shuttle is hit. Keep my hitboxes, shot timing and difficulty the same. If my game does not use three.js, tell me before changing anything. Show me a screenshot from the normal game camera when it works.
