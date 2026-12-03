# CINDER PEAK GP — SESSION v6

Implemented the requested additions locally; changes are uncommitted. No deploy, publication, or screenshot replacement was performed.

## Changes

- Shared live standings tower in the normal race HUD and cinematic cover: all eight drivers, leader-relative gaps formatted `+0.00s`, player highlight, car-colour markers, and recent up/down position changes. Seven named rivals also have small in-world name tags. Leader gap is explicitly `+0.00s`.
- Brief top-centre event banners and separate style points: nitro ignition +40, late braking near an authored corner +80, fast unbraked entry into Cinder's named crossover +150, and linked completed drifts +50 per chain level. Drift segments must last more than 0.35 seconds and link within four seconds. Position-change indicators expire after three seconds; banners after 2.2 seconds. These systems observe the existing physics and do not alter it or championship scoring.
- Dense, deterministic trackside festival scenery: grandstands with crowd dots, pit buildings, floodlight poles and light pools, lava/glow pools, banners, and parked trucks. Placement avoids a 92-unit radius around the sampled racing line. The original Cinder volcano, buildings, track geometry, and dusk palette remain.
- Five actual selectable tracks: original Cinder Peak, Coral Coast, Neon Docks, plus **Ashen Harbour**, an indented breakwater loop with water and freight dressing, and **Rift Canyon**, a ridgeline sprint-style circuit with alternating bends and rock terraces. All tracks retain the existing closed-circuit three-lap rules. Each track has eight authored named corners: 40 total. Both race HUDs show the upcoming corner from route progress.
- Six actual selectable GT cars: KESTREL, MAKO, BANTENG, KOMET, plus green **OSPREY** (7.1 speed / 8.5 grip / 7.8 boost) and ivory/red **VULCAN** (9.3 / 5.8 / 6.2). Both have distinct body polygons and retain the detailed glass, wheels, stripes, lamps, number roundels, and wings. Original four specs and body polygons are unchanged. Player assignment now uses the selected car directly rather than a modulo offset that would misassign it when the roster grows.
- Selection layout fits six car cards and five track previews. Left/Right or A/D selects the car; Up/Down or W/S selects the track. All five tracks are reachable. Cup length remains exactly three races independently of the chosen starting track, with the original garage intermissions and upgrades applied by the existing race factory.
- Title, selection, cinematic ONE RULE content strip, and README use the real five-track/six-car counts. Added repeatable checks in `checks/session-v6.mjs`.

## Capture compatibility

`shots.json` and all existing query names are unchanged. The canonical manifest cover remains `?shot=start&seed=1`, with the original mid-race pack pose and a frozen `NITRO BURN +40` event. The existing `?shot=cover` cinematic view remains available with a frozen `DRIFT CHAIN x3 +150` event, the shared populated standings tower, and its original camera and pack placement. Recent position arrows are seeded consistently with the staged order. Rendering reads this state without mutating it.

The cinematic timer is now 87.42 seconds, within the existing 180-second timeout, and the player's staged speed is capped at the selected car's real boosted maximum. Field gaps and the cover rival strip derive from the same standings as the tower. The canonical callout occupies the free top-centre area; speed and nitro sit at the lower right so the banner leaves the staged pack visible. External parent capture is still required; existing screenshot files were left untouched.

## Verification

- **Passed:** `node checks/session-v6.mjs` — all 30 track/car combinations; drive/reset; all 40 corner names; all four callouts through simulation ticks; boost ignition debounce; drift chain and banner expiry; all race/menu render paths through an instrumented Canvas API; eight names/gaps in both covers; identical draw commands and state across repeated staged frames; selection through actual keyboard handlers; cup ends after three races, including a fifth-track start.
- **Passed:** `node --check` for all ten game JavaScript modules.
- **Passed:** `git diff --check`.
- **Passed:** `MAKEFUN_OUTPUT_DIR=/tmp/cinder-v6-build node main.ts` — existing submission/dossier validator accepts the game and existing screenshots.
- **Preserved by diff:** `physics.js`, `ai.js`, `input.js`, `shots.json`, original three track point arrays, and original four car stats/body polygons. No new dependencies.
- **Independent read-only source review:** caught reset state retention, a corner/event landmark mismatch, and callout placement over the canonical pack. All three corrected before the passing verification run.
- **Unverified here:** browser pixels, visual cover competitiveness versus TINWIND/TIDEBREAK, animation at speed, real-device performance, audio, and live rank. Tests use a Canvas command recorder and simulated key dispatch, not a browser. Screenshots are deliberately reserved for the parent outside the sandbox. No claim that the top-100 band has been reached.
