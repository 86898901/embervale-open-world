# Embervale • The Five Lights

[![make.fun open world bounty](https://make.fun/badge/best-open-world-game-20261224-0000.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000)
[![Rank](https://make.fun/badge/best-open-world-game-20261224-0000/86898901/embervale-open-world/rank.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000)
[![Reward](https://make.fun/badge/best-open-world-game-20261224-0000/86898901/embervale-open-world/reward.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000)

![A rider approaching the bridge to Sunmill](screenshots/1-crossing.jpg)

Run `python3 -m http.server 8080 --directory game` and open [Embervale](http://localhost:8080/) in desktop Chrome. All scenery and characters are drawn locally on Canvas. The game uses no external resources or build step.

Meet Elder Ora in Hearth Village. Gather the five lights in any order at Sunmill, Tidewatch lighthouse, Old Arches, Foxwood and Honey Farm. Relight the Star Shrine, then return to Ora. You can keep exploring after the valley lights up. Reload to begin again.

| Control | Action |
| --- | --- |
| WASD | Move relative to the view and cancel automatic travel |
| Click the ground or map | Travel to a point using roads and bridges |
| Click an uncollected shard site on the map | Track it and travel there |
| Q | Turn the camera around |
| Shift | Sprint or gallop |
| M | Mount or dismount |
| E | Talk, collect, open a chest or light the shrine |
| Wheel | Zoom |

The gold dots lead to your quest target. Roads are faster than grass. Four hidden honey chests permanently increase speed for the current run.

## Packaging

Run `MAKEFUN_OUTPUT_DIR=/tmp/game-out node main.ts` with Node 22.18 or newer. The default destination is `/output`. The script copies the static game and captures and builds the dossier with the unmodified kit library.

The four URLs in [shots.json](shots.json) load playable scenes. The crossing shows two shards collected, the village and elder views show the opening quest, and the dawn view shows the shrine after victory. Screenshots were captured in Chromium at 1280 × 800.

Run `node tests/journey.mjs` to check the quest, bridge navigation and hidden chests on foot and horseback.
