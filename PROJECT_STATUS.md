# Project status — v0.3.0

## What was inspected

Two uploaded recordings were reviewed:
- Application walkthrough: 10 minutes 9 seconds, 1600×720.
- Match recording: 5 minutes 29 seconds, 1600×720.

The app walkthrough shows the top coin / GP balances, friends / gift / notification shortcuts, Home / Shop / Academy / Extras tabs, featured event banners, six Home shortcuts, Match mode selection, My Team menu, Game Plan with a 5-2-1-2 formation, Set Formation / Fluid Formation settings, manager and team details, pack details, inbox and badges.
The match recording shows pre-match team presentation, First Pitch mode, Play Settings (Smart Assist, Control Type, Directional Stick, Cursor Change and Movement Input Range), attacking and defending virtual controls, mobile match HUD and controls, match events, and the full-time statistics screen.

## Implementation status

| Area | Status | Notes |
|---|---|---|
| Header and main tabs | Reference-matched prototype | Coin / GP and top action icons; Home / Shop / Academy / Extras |
| Home | Reference-matched prototype | Cropped promo strips and six shortcuts |
| Match modes | Prototype | Four visible mode cards |
| My Team menu | Reference-matched prototype | Game Plan, Match History, Event Settings, Advice |
| Game Plan | Reference-matched prototype | Recorded 5-2-1-2 geometry and extracted card artwork |
| Formation settings | Functional prototype | Fluid toggle, main / attacking / defensive selections |
| Play Settings | Functional prototype | Local option selection and persistence |
| Virtual control layout | Visual prototype | Attacking / defending button layout |
| Gameplay | Reference footage playback | 16-second clip from the supplied recording; no live 3D simulation |
| Match result | Reference transcription | Values shown in the supplied full-time screen |
| Backend / accounts / online multiplayer | Not implemented | No server/API integration |
| Full 3D match engine | Not implemented | Requires separate game-engine development |

## Known limitations

- The footage is a finite sample of the application and does not reveal all screens or hidden interaction states.
- Small card images and promo art are crops from a compressed screen recording. They remain at their source aspect ratio; they are not substitutes for original-resolution licensed asset files.
- The match view is a short video playback preview, not a live match.
- Some controls are illustrative local interactions. The build is not connected to the original game's server or account systems.
- To validate pixel-level accuracy, compare the build and original application on the same device, screen size, orientation, UI scale and game version.

## Next engineering steps

1. Collect source-resolution licensed player-card art, club crests, kits, manager images, icons, fonts and event artwork from the rights holder.
2. Capture the remaining screen states and tap sequences from the original app.
3. Calibrate each screen at the target Android device dimensions.
4. Implement full squad data, player details, fluid formation transition rules and every observed menu behaviour.
5. Start a separate 3D match-engine project, beginning with pitch, player movement, ball physics, camera and match clock.
6. Add backend / online services only after specifications, APIs and test access are supplied.
