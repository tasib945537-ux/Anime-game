# Anime Kingdom

A mobile-first browser RPG prototype built with Three.js.

## Run
Open `index.html` from a static web server or enable GitHub Pages for the repository (Deploy from branch: `main`, folder: `/ (root)`).

## Current playable prototype
- Third-person 3D scene with a Greenfield village approach and distant royal-castle silhouette.
- Keyboard movement (WASD / arrow keys), mobile virtual joystick, jump, and run.
- Nearby NPC dialogue starts the first quest.
- Arcane Spark visual effect with a mana cost.
- Character, Inventory, Map, and Settings panels.
- Local save/load using browser localStorage (K = save, L = load).

## Honest scope
This is the first playable web foundation, not the finished game. Character and NPC visuals, buildings, and environment are procedural prototype meshes. Production-quality rigged models, full NPC schedules, gathering/crafting, real dungeon content, five-country streaming, audio, and Android packaging are not implemented yet.

## Technical notes
- Three.js is loaded from jsDelivr CDN; internet access is required.
- Progress is stored locally in the current browser and does not sync across devices.
- Test on the target Android device before making performance claims.

## Latest world-foundation stage
- Added a lightweight Greenfield environment module with rolling terrain forms, a river, a stone crossing, and distant ridge silhouettes.
- Added a data-only registry for the five planned connected countries, their settlements, dungeons, palette, and climate.
- The Map panel now distinguishes the Aurelia / Greenfield playable slice from regions that are still planned.
- World streaming is not implemented yet. The five-country registry is planning data, not five explorable maps.
- The river crossing is visual geometry only; transport, water interaction, and navigation AI are not implemented.
