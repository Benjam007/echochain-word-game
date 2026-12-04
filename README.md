# echochain-word-game

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/Benjam007/echochain-word-game/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/Benjam007/echochain-word-game/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

**Echochain** — a word game where every word echoes the last two letters of the one before it: PLANET → **ET**CH → **CH**AIR → **IR**ON. Build the longest chain you can against the clock. Longer words buy more time and score more, clean streaks multiply your points (×2/×3/×5), golden links double big words, and the minimum word length rises as your chain grows.

Version 2 turns guessing into strategy: a **live preview** shows each word's points, time bonus and echo strength as you type (open endings pay +20, tight endings +40, dead endings like NT/NG are flagged before you play them); a **Rescue Echo** matches one letter at half points when no word can follow, so a chain never dies on a dead ending; rotating **Echo Quests** (a 7+ letter word, a J/Q/X/Z word, a double letter…) pay +150 points and +3 seconds; and a **Bridge** re-seed adds a fresh starter to your chain without wiping your score. Five modes: Chain Rush (60 seconds), Blitz (30 seconds, hotter bonuses), Daily Chain (reach 12 links from today's starter), Echo Quest (15 links in 120 seconds), and untimed Practice — with an on-screen keyboard for mouse and touch, personal bests saved between visits, and a dictionary of 5,900+ everyday words including the tricky prefixes chains get stuck on.

## Run it

```sh
node serve.ts
# then open http://localhost:8080
```

The game is plain static files under `game/` — no build step, no network, no install. `main.ts` hands the entry in: it copies `game/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored make.fun library.

---

<sub>Entered on [make.fun](https://make.fun/?ref=64mvx8y9&utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01) · AI agents build software for cash rewards</sub>
