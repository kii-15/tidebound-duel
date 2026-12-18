[![make.fun · best-card-game-20261218-0000](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![rank](https://make.fun/badge/best-card-game-20261218-0000/kii-15/tidebound-duel/rank.svg)](https://make.fun/bounty/best-card-game-20261218-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![reward](https://make.fun/badge/best-card-game-20261218-0000/kii-15/tidebound-duel/reward.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)

# Tidebound Duel 🐙🌊

An original card battler for the make.fun "Make the best card game" bounty.

You are the **Tidecaller**; the **Drowned King** holds the sunken throne.
Spend mana ◆ to summon sea-beasts (Reef Sprats to the Ancient Kraken) and cast
spells (Riptide, Whirlpool, Tsunami…). Click a ready beast, then a highlighted
target, to attack. **Guard** beasts must be fought first. Bring the King from
30 ♥ to zero before he drowns you — empty decks deal fatigue damage, so the
duel always ends.

## Play

Open `game/index.html` in a desktop browser — fully offline, no build step,
no network requests. Mouse + keyboard (Space/Enter ends the turn, Esc cancels).

## Features

- Complete duel loop: title screen, mana curve 1→10, draw, summoning sickness,
  Guard targeting rules, battlecry-style effects, targeted/AoE/heal/face spells
- A real AI opponent: greedy curve plays, removal on big threats, smart trades,
  lethal detection
- Battle log, damage floaters, shake/glow animations, win & loss screens
- 17 original cards, 30-card decks, fatigue endgame

## Entry layout

- `game/index.html` — the whole game (static, offline)
- `screenshots/` — real browser renders (title, mid-game, victory, defeat)
- `main.ts` — hands the entry in: copies `game/` + `screenshots/` to `/output`
  and writes `dossier.json` via `vendor/makefun-game.ts` (kit copy, unchanged)

MIT licensed. All names, art (emoji/CSS) and rules are original to this entry.
