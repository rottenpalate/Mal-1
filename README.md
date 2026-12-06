# Pocket Pets

Chibi pets for [Lumiverse](https://github.com/prolix-oc/Lumiverse). They roam your whole screen, chat in speech bubbles, and love being dragged and petted.
A Spindle **frontend-only** extension: no permissions, no backend, no network, no image downloads for the built-in pets.

- 🐺 Husky and 🐕 Golden, sticker-style chibi art drawn as SVG at runtime
- Roam anywhere on screen, nap, zoom
- Quips: random chatter plus reactions to being poked, petted, dropped, woken, and to Lumiverse replies
- Import your own pet as a **GIF / PNG / WebP** or a **ZIP** of animations
- Sheer edge half-circle: tap to stop or free roaming, adjustable down to fully transparent

## Install

Lumiverse → **Settings → Extensions → Install from URL**, then paste this repo's GitHub URL.
`dist/frontend.js` is committed, so no build step is needed on install.

## Controls

| Do this | Get this |
| --- | --- |
| Hold a pet (about 0.2 s) and move, or drag fast | Picks it up. It dangles and swings with your motion. It stays where you drop it |
| Flick and release | It glides and bounces off the screen edges, then settles |
| Swipe left-right-left across a pet | Petting: hearts, happy wiggle, sometimes a quip. Mouse users can also just stroke over it |
| Tap | Poke: squash, heart, quip |
| Double-tap or right-click a pet | Settings panel |
| Half-circle: tap | Stop or free roaming (pets still nap, chat and can be dragged) |
| Half-circle: hold | Settings panel |
| Half-circle: drag | Move it along either edge |

Half-circle opacity goes from 0 to 100%. At 0 it is invisible but still works.

## Quips

Built-in pets have their own voices (the husky is dramatic, the golden is thrilled about everything). Frequency: off, rare, normal, chatty. In settings you can add **your own quips** per pet, one per line. Packs can ship quips too.

## Import a pet

In the settings panel press **Import GIF / ZIP**. Imported pets are stored in your browser (IndexedDB) and can be removed there.

**Single image:** one GIF/PNG/WebP/SVG is used for every state. Motion (waddle, squash, tilt) is added in code.

**ZIP:** name files by state. Any of these work, and you can mix them:

```
idle.gif   walk.gif   drag.gif   happy.gif   sleep.gif     # one animated image per state
walk_1.png walk_2.png walk_3.png                            # numbered frames
walk/1.png walk/2.png                                       # frames in a folder
pack.json                                                   # optional
quips.txt                                                   # optional, one quip per line
```

State names (aliases in brackets): `idle` (stand), `walk` (run), `drag` (held, grab), `happy` (pet, petted, love), `sleep` (nap, rest). Missing states fall back to `idle`.

```json
{
  "name": "Mochi",
  "flip": true,
  "fps": { "walk": 8, "happy": 6 },
  "quips": { "idle": ["Hi!"], "poke": ["Boop!"], "pet": ["More!"], "drop": ["Whee!"],
             "wake": ["Huh?"], "start": ["Ooh?"], "end": ["New message!"],
             "lock": ["Staying."], "unlock": ["Free!"] }
}
```

- Draw the pet **facing right**; `flip` (default true) mirrors it when it walks left. Use `false` for front-facing pets
- Transparent backgrounds, roughly square images, up to 24 frames per state, 40 MB unpacked
- Images 96 px or smaller render with crisp pixel scaling
- Press **Sample pack** in settings to download a working zip to start from

## Performance

One `requestAnimationFrame` loop. Motion is CSS `transform`. Frames are stacked images toggled with `visibility`, so there is no decode flicker. When every pet is idle or asleep the loop drops to about 10 updates per second and it stops while the tab is hidden. Particles are capped at 18 nodes.

## Develop

```
bun build src/frontend.ts --outdir dist --target browser --format esm
```
(`npm run build:tsc` also works.) Lumiverse caches frontend code by `identifier:version`, so **bump `version` in `spindle.json` with every change**. Pushing a version bump to `main` runs the release workflow, which attaches `pocket-pets.zip` to a GitHub release.

Before publishing, set `author`, `github` and `homepage` in `spindle.json` to your own repo.

## License

MIT
