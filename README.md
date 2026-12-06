# Astral Vow

A playable browser prototype of Phase 1, Aeloria’s Celestial Sanctuary, Update 1.4.2.

## Play locally

Use Node.js 22.12+ (or Node.js 24 LTS) and a browser with WebGL 2.

```sh
npm ci
npm run dev
```

Open http://localhost:5173/ on the same machine. In Codex Cloud, use an HTTP preview configured for port 5173 or forward that port over SSH.

Select **Begin Reincarnation**, then **Start Your New Life**. Aeloria begins speaking automatically. Choose a response at conversational pauses. Select **Reveal line** to finish the current line instantly, **Continue** to advance, or **Skip Dialogue** to move directly to the next required step during the two opening conversations. Drag the chamber to orbit and scroll to zoom. In the Library of Souls, drag the card wall or use its page controls. Search by name or filter by category. Select a card to inspect it, then choose **Acquire Gift** or **Release Gift**. Choose one Divine gift or up to three non-Divine gifts, then use **Review Gifts → Confirm Gifts**. The **Text list** works without pointing at 3D cards. A focused wall also supports arrow keys, Page Up/Down, and Enter. After confirming, respond to Aeloria to enter character creation. Use the rotation buttons to inspect your preview. Confirm your appearance to save, then complete the farewell and select **Begin Your New Life** to reach Reincarnation Ready.

**Continue Character Creation** restores confirmed gifts and resumes Aeloria’s conversation. **Continue** restores the last completed character. The browser stores one save per origin. Saving a new character replaces the slot.

## Export a downloadable browser build

```sh
npm run build
node scripts/export-standalone.mjs "Astral Vow - Update 1.4.2.html"
```

Open the exported HTML in a WebGL 2 browser. The sanctuary, Aeloria, and soul are embedded. No network connection is required.

## Validate

```sh
npm run build
npx playwright install chromium
npm test
```

To run with Chromium already installed, use `CHROMIUM_PATH=/path/to/chromium npm test`. The tests start Vite if needed and write scene captures under `test-results/`.

## Project layout

- `src/chamber.ts` owns the Three.js scene, rendering, and opening cameras. `src/sanctuary.ts` loads the approved environment, and `src/heavenly-background.ts` adds the sky and cloud ocean.
- `src/opening.ts` defines the approved dialogue and legal opening state transitions. `src/main.ts` connects those states to the interface and scene.
- `src/player-soul.ts` integrates the untouched GLB and effect module in `src/assets/soul/`.
- `src/manifestation.ts` and `src/preview-forms.ts` drive the transition and species previews.
- `src/character.ts` owns character options, validation, and save persistence.
- `src/style.css` owns the interface layout and visual treatments.
- `tests/chamber.spec.ts` covers the browser flow and save recovery.

## Preparing future Aeloria assets

The current GLB is a static derivative of the provided Meshy FBX and textures. The runtime recognizes morph targets named `expression.<id>` and animation clips named `gesture.<id>`, using the IDs in `src/dialogue/types.ts`. Keep the replacement model Y-up, facing +Z, with its ground contact at Y=0 and a height near 2.35 meters. English text and future localization or voice lookup keys live in `src/dialogue/aeloria.en.ts`.

## GitHub Pages

The Pages workflow builds the game on pushes to `main` and uploads only `dist/` for hosting. Configure the repository's **Settings → Pages → Source** to use **GitHub Actions**. The build uses relative paths so the game can load under the repository's URL path. It runs entirely in the visitor's browser and still needs WebGL 2.

The skill catalog, gift rules, and world-space display live in `src/skills/`. See `public/assets/skills/README.md` for local illustration slots and glyph fallbacks.
