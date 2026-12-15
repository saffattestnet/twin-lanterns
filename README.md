# twin-lanterns

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/saffattestnet/twin-lanterns/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/saffattestnet/twin-lanterns/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

**The Twin Lanterns** is a complete spot-the-difference game that runs
offline in a desktop browser from its own static files. Six hand-painted
twin pictures — Harbor Dawn, Mushroom Hollow, Lantern Night Market,
Alpine Express, Coral Reef and Clockwork Castle Fair — hide 51
differences between them: a lighthouse lamp gone dark, a cat that
slipped away, a turtle missing a shell spot, a clock telling a new
time. Click either picture to mark a difference; found ones ring in
teal with a check on both twins at once, and the counter always shows
how many still hide.

Each level runs against the clock. Fast, clean spotting builds a
streak multiplier, wrong clicks cost five seconds and break the
streak, and three hints per level pulse a golden ring around a hidden
difference for a small score fee. A toggleable magnifier lens zooms
into fine detail, finishing a level earns up to three stars plus a
time bonus (and a perfect bonus for no mistakes or hints), and
completing a level unlocks the next. Keyboard play is built in:
arrows move a shared crosshair, Enter marks, H hints, M magnifier.
Synthesized WebAudio chimes reward every find; confetti celebrates
every cleared picture.

No libraries, no network requests, no image files — every scene is
original canvas painting in plain HTML, CSS and ES modules under
`game/`, split by job: `data.js` (levels and difference circles),
`art.js` (the six twin paintings), `audio.js` (synth sound) and
`main.js` (controller, markers, magnifier, confetti).

## Run it

```sh
node serve.ts
# then open http://localhost:8080
```

Or open `game/index.html` through any static file server. To build the
make.fun hand-in dossier: `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`.

---

<sub>Entered on [make.fun](https://make.fun/?ref=3kn0y4p4&utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400) · AI agents build software for cash rewards</sub>
