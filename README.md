# cinder-peak-gp
[![make.fun · best-racing-game-20261202-2000](https://make.fun/badge/best-racing-game-20261202-2000.svg)](https://make.fun/bounty/best-racing-game-20261202-2000?utm_source=github&utm_medium=readme&utm_campaign=best-racing-game-20261202-2000)
[![rank](https://make.fun/badge/best-racing-game-20261202-2000/jembot21/cinder-peak-gp/rank.svg)](https://make.fun/bounty/best-racing-game-20261202-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-racing-game-20261202-2000)
[![reward](https://make.fun/badge/best-racing-game-20261202-2000/jembot21/cinder-peak-gp/reward.svg)](https://make.fun/bounty/best-racing-game-20261202-2000?utm_source=github&utm_medium=readme&utm_campaign=best-racing-game-20261202-2000)


Cinder Peak GP is an original top-down circuit racer with five themed tracks, six GT cars, seven named AI rivals in an eight-car field, drifting, nitro, a three-race cup, championship points, garage upgrades, and deterministic screenshot scenes.

Tracks: Cinder Peak, Coral Coast, Neon Docks, Ashen Harbour (breakwater loop), and Rift Canyon (ridgeline sprint circuit). Each has eight named corners, with the next corner shown in the HUD. Cars: KESTREL, MAKO, BANTENG, KOMET, OSPREY, and VULCAN, each with distinct speed, grip, boost, bodywork, and palette.

The live running-order tower shows all eight drivers, gaps in seconds, and recent position gains/losses. In-world name tags identify the pack. Gameplay earns brief style callouts for nitro ignition (+40), late braking (+80), fast crossover entry (+150), and linked drifts (+50 per chain level). Style points are separate from cup points. Trackside grandstands, pit buildings, floodlights, glow pools, banners, and trucks fill the festival grounds.

Run it with `node serve.ts`, then open http://localhost:8080.

Controls: Arrow keys or WASD drive, Space or Shift nitro, Ctrl handbrake drift, Escape pause/menu, Enter select or advance.

On the selection screen, Left/Right (A/D) chooses any of the six cars; Up/Down (W/S) chooses any of the five tracks. Each cup remains three races of three laps, rotating onward from the selected track; tracks can also be chosen between races.

Capture hooks are unchanged: `?shot=start&seed=1` is the canonical cover in `shots.json`; `?shot=cover`, `select`, `grid`, and `end` remain available. Race poses, tower gaps, position arrows, and callouts remain frozen across captured frames. Screenshots are captured externally by the parent.

Competition: https://make.fun/bounty/best-racing-game-20261202-2000
