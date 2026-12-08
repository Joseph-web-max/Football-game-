# eFootball 2027 — private reference recreation build

**Version:** 0.3.0  
**Target:** landscape-first Android browser / GitHub Pages prototype  
**Runtime:** static HTML, CSS and JavaScript; no backend required

This update uses the two videos supplied in this conversation as the visual reference. It replaces the previous generic dashboard style with the black / deep-blue background, top currency strip, rounded Home / Shop / Academy / Extras tabs, featured-event carousel, six coloured home shortcuts, Game Plan pitch arrangement, Set Formation panel, Play Settings rows, virtual-control layout and match-result presentation visible in those recordings.

## What's included in v0.3.0

- Home screen with the three featured banners cropped from the supplied first recording.
- Home / Shop / Academy / Extras navigation.
- Match mode cards for Tournament, Events, eFootball League and First Pitch.
- My Team menu with Game Plan, Match History, Event Settings and Advice.
- Game Plan screen using the 5-2-1-2 lineup layout visible in the supplied recording.
- Player-card images and the manager/club images cropped from the supplied Game Plan reference frame.
- Clickable player-card details, player position swapping, drag-to-reposition, mirror positions and Auto-Pick action.
- Set Formation screen with Fluid Formation toggle and separate Formation / Attacking Formation / Defensive Formation selectors.
- Play Settings with the visible Basic Controls options: Smart Assist, Control Type, Directional Stick, Cursor Change, Movement Input Range and Vibration.
- Attacking / Defending virtual-control layout preview.
- A 16-second gameplay reference clip extracted from the second supplied recording, including its source audio and kept at its native 1600×720 aspect ratio.
- Match result screen transcribed from the supplied recording.
- Local persistence for formation and control settings.

## Run locally

1. Extract the ZIP.
2. Keep the `assets`, `css` and `js` folders beside `index.html`.
3. Open `index.html` in a modern browser, preferably in landscape mode.
4. For Android testing, publish to a private repository and enable GitHub Pages if the repository/account plan allows it, or use a local HTML preview app.

## GitHub upload

Upload the **contents** of this folder to the root of a private GitHub repository. Keep the full folder structure and ensure `index.html` stays at the repository root.

## Source media and permissions

The app includes small image crops and a 16-second preview clip extracted from the two videos uploaded by the user in this conversation. The user stated that they hold the necessary licences and rights for the relevant players, clubs, teams, coaches and materials. Rights are not independently verified by this build process. Keep the repository private and only share it with authorised reviewers unless the rights holder's licence permits wider distribution.

## Important accuracy and implementation notes

This is a **reference-matched interface prototype**, not a complete executable copy of the original commercial game. The recordings document a limited set of screens and a short match sequence; they do not expose all menus, every state, network protocols, internal game logic, asset files or the complete match simulation.

The in-match screen currently plays a short segment from the user's supplied match recording as a visual reference. It does not simulate player movement, AI, collisions, ball physics, refereeing, networking or controller input. A full live 3D football engine still needs a separate Godot/Unity-class implementation, licensed 3D player/stadium assets, detailed match rules and extensive testing.

Some displayed values (e.g. the currency balances and team strength) are read from the reference footage. Interactive formation/control settings are local prototype state, not connected to any official game account or server.

## Main project structure

```text
.
├── index.html
├── README.md
├── CHANGELOG.md
├── PROJECT_STATUS.md
├── css/
│   └── styles.css
├── js/
│   └── app.js
└── assets/
    ├── club-mdc.jpg
    ├── club-mdc-results.jpg
    ├── club-cordoba.jpg
    ├── manager-mourinho.jpg
    ├── players/
    ├── promos/
    ├── reference/
    ├── reference-match-poster.jpg
    └── reference-match.mp4
```
