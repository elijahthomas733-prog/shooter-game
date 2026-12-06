# Development progress

## Phase 1 — The Reincarnation Chamber

### Completed

- Opening title with a live Three.js view of the chamber.
- Three-part Earth death and afterlife prologue, with a skip option.
- Explorable celestial observatory with a stylized third-person avatar, orbit and zoom controls, touch movement controls, and perimeter bounds.
- Proximity interaction and dialogue with the Astral Guardian.
- Reincarnation mode, identity and teenage age, race, starting gift, and death difficulty selection.
- Character review and a versioned browser save, with a Continue action that restores the saved record.
- Vite development server, TypeScript build, and browser smoke tests.

### Approved direction

- Develop a browser-first, third-person isekai RPG in individually reviewed sections.
- Phase 1 ends with character confirmation and persistence. The user reviews the chamber before any fantasy world or later gameplay work starts.
- Phase 1 includes a teenage starting age and race, starting skill, and death difficulty choices.
- Use Three.js, TypeScript, and Vite where compatible. No HTML prototype was present in the Cloud checkout or GitHub refs, so Phase 1 started from the supplied requirements. Existing prototype behavior still needs comparison if its source is provided.

### Provisional and pending approval

- Astral Vow title, the prologue and Guardian dialogue, celestial observatory art direction, and all procedural models and effects.
- Ages 13–19 with a default of 16, two reincarnation modes, five races, four starting skills, three death presets, and one browser-local save slot.
- Race, gift, and death difficulty are saved choices. Their gameplay effects belong to later phases.
- User play-through and art direction review.

### Visual review

Reviewed rendered Chromium captures of the title, exploration camera, orbit, and Guardian dialogue. The review led to a wider default exploration view, clearer lanterns, a corrected cape silhouette, and a CSS-drawn action arrow for reliable rendering.

### Verification

- Clean `npm ci` from the dependency manifests.
- `npm run build` passed TypeScript and Vite. Vite reported a bundle-size advisory for the Three.js client.
- Both Chromium Playwright tests passed. Coverage includes the prologue, walking to the Guardian, keyboard interaction, all creation steps, back navigation, blank-name rejection, save restoration after reload, invalid-save handling, and skipping the prologue.
- Reviewed the race selection render with Wisp selected and the scene visible behind the controls.

## Phase 1 — Update 1.1

### Approved sequence and delivered changes

- The title's new journey action leads to a black “You Died” screen. “Start Your New Life” appears after two seconds, then the screen fades into the divine realm.
- The player awakens as the approved luminous soul. The original archive files are preserved under `src/assets/soul/`. The GLB supplies the energy core and transparent shells, and the original Three.js effect supplies particles, illumination, and halo.
- God starts the supplied conversation automatically. Players may reveal the current line immediately and advance each line manually. The player response unlocks reincarnation mode, one starting ability, and ability review and confirmation.
- After confirmation, God asks about appearance. The response triggers manifestation and unlocks identity, teenage age, species, rotatable physical preview, death difficulty, and final confirmation. A nonhumanoid Wisp preview uses the same manifestation architecture.
- Reincarnation readiness follows a successful save. Version 1 browser saves retain the original schema and key. Continue restores a completed character. An unfinished opening starts over on reload.

### Limitations and pending review

- The chamber and God use the existing placeholder art. Physical forms are provisional meshes. Detailed body, facial, hair, eye, and outfit customization belongs to a later character creation update.
- Soul movement is stationary during this scripted introduction. The camera can orbit and zoom during conversation. There are no humanoid controls in the soul sequence.
- The existing ability catalog contains four options and allows one choice. Categories, rarities, search, and a points budget were absent from the earlier build.
- The opening uses no audio because the supplied package contains no audio. Reincarnation readiness is the end of the playable section.

### Modified source and project files

- `index.html`, `src/main.ts`, `src/opening.ts`, and `src/style.css` implement the opening interface and its state transitions.
- `src/chamber.ts`, `src/player-soul.ts`, `src/manifestation.ts`, and `src/preview-forms.ts` implement the camera, supplied soul, manifestation, and race previews.
- `src/assets/soul/` contains the supplied GLB, JS effect, asset README, and motion preview, plus a TypeScript declaration alongside the unchanged effect. `src/assets.d.ts` types the inline GLB import.
- `tests/chamber.spec.ts` exercises the updated opening and save compatibility. `AGENTS.md`, `README.md`, and this document record the new scope and launch instructions.

### Update 1.1 verification

- `npm run build` passed. Vite reports a size advisory for the combined Three.js client and embedded GLB.
- All three Chromium tests passed. They cover the full opening, ability gating and selection persistence, manifestation and appearance flow, version 1 saves, and revealing the current dialogue line without advancing it.
- Reviewed captured renders of the death screen, soul from two angles, ability selection, and nonhumanoid creation preview. Adjusted the soul core shading, dialogue framing, and horizontal preview clearance.
- The self-contained HTML export was exercised at 430 × 850 with networking disabled, including creation and save reload. The managed browser blocks direct file navigation, so the HTML was served to Chromium through a local test route.
- Confirmed that all four files copied from the approved soul ZIP match the original bytes.

## Phase 1 — Update 1.2.1

- Integrated the user-supplied Meshy Aeloria FBX as a textured browser GLB. Blender 4.3.2 preserved the mesh and reduced the supplied material textures to 1024 px for playback. Original delivery remains in the uploaded ZIP.
- Replaced the old dialogue with all 103 quoted lines across eight scenes. Added player choice branches, branch-specific convergence for title and death information, and actual skill reactions. Mending Light uses the healing reaction and Embercraft uses the magic reaction. Appraisal and Windstep use the general continuation. Other authored reactions are ready for matching abilities without expanding the current catalog.
- Added Aeloria’s farewell, rose petals, golden motes, a brighter portal, and the final `Begin Your New Life` transition. Appearance confirmation still saves a version 1 character. Continue restores a completed save at Reincarnation Ready.
- The uploaded model has a neutral T-pose and no rig, shape keys, animation clips, or audio. Expression and gesture cues are ready for a future export. Facial and body motions fall back to the supplied neutral pose. Voice acting remains a future asset.

### Changed files

- `src/dialogue/` contains the English script, localized line IDs, cue types, and conversation progression.
- `src/aeloria.ts`, `src/assets/aeloria/aeloria.glb`, `src/rebirth-effects.ts`, and `src/chamber.ts` integrate the model, animation hooks, camera, and farewell.
- `src/main.ts`, `src/opening.ts`, and `src/style.css` implement branching responses and the final portal sequence.
- `tests/chamber.spec.ts` covers the playable opening and save rules. `tests/dialogue.spec.ts` exercises the dialogue graph and all reaction and farewell alternatives.

### Update 1.2.1 verification

- TypeScript and Vite production build passed. The self-contained export is approximately 5 MB, including both GLBs. Vite reports its bundle-size advisory.
- Six Playwright tests passed with the final downloadable HTML routed into Chromium offline. Coverage includes the full opening to the final portal, save restoration, invalid-save recovery, line reveal, all 81 early choice combinations, all reaction nodes, and all three farewell replies.
- Inspected rendered captures of Aeloria and the soul from multiple views and of the farewell with Wisp and petals. Adjusted the soul and appearance framing to clear Aeloria's gown.
- The repository contained Update 1.1 when work began. Update 1.2.1 preserves the available Phase 1 mechanics and implements the supplied revision. A separate Update 1.2 source or specification was unavailable for comparison.

## Phase 1 — Update 1.3

- Integrated the approved `celestial-sanctuary.glb` directly from the provided preview's embedded bytes. The source package ZIP was referenced in the brief and the provided HTML contained the full GLB. The public asset preserves the arches, ivory platform, dais, heart emblem, balustrades, crystals, and gardens. SHA-256 is `307497ae0ed71ca85e26ce5c400d5dd64270975e8047c22b34cee503bbf1ef38`.
- Replaced the old chamber geometry and night sky with the approved environment, a warm sunrise sky dome, an in-engine cloud ocean with drifting layers and billow banks, aerial fog, and low-detail distant floating ruins.
- Added warm sunlight and soft fill, contact shadows, and ambient petals and motes. During the farewell, the existing emblem frames the portal glow. No full-screen bloom, dynamic shadow maps, or volumetric ray marching are required.
- The sanctuary uses its original Y-up orientation and floor height. Aeloria stands on the measured .62-unit dais, with the soul above the central rose inlay and manifestation at floor height. The orbit stays inside the platform's central area. Free player movement and collision-based world traversal remain out of scope.
- The loader batches the static, untextured GLB by material. Runtime materials preserve the authored palette and gloss cues with lower-cost direct highlights. The renderer can reduce the 3D buffer size while keeping text and controls at display resolution.
- The eight-scene conversation, starting ability selection, body creation, save format, and Reincarnation Ready endpoint are unchanged. Aeloria still uses the supplied static model. The distant ruins are atmospheric placeholders. Ambient audio remains future work.

### Modified files

- `public/assets/environments/divine/celestial-sanctuary/celestial-sanctuary.glb` contains the approved model bytes.
- `src/sanctuary.ts`, `src/heavenly-background.ts`, and `src/sanctuary-portal.ts` implement environment loading, atmosphere, and portal rendering.
- `src/chamber.ts`, `src/aeloria.ts`, `src/rebirth-effects.ts`, `src/main.ts`, and `src/style.css` place the characters and update lighting, camera framing, particles, and sanctuary presentation.
- `scripts/export-standalone.mjs` packages the browser build with the supplied GLB embedded. `tests/chamber.spec.ts` captures the updated cinematic views.

### Update 1.3 verification

- TypeScript and Vite production build passed. The 8.6 MiB downloadable HTML embeds all three GLBs. The Vite chunk-size advisory remains.
- All six Playwright tests passed against the exported build with network access disabled. They exercised the approved opening, character choices, farewell, save/reload, and dialogue branches.
- Inspected the rendered wide title, soul and orbit views, ability selection, manifestation, farewell, and 430 × 850 dialogue layout. The final browser checks reported no console errors.
- Verified that the embedded preview GLB, public GLB, and standalone GLB match byte for byte.
- A short animated dialogue sample at 960 × 600 reached about 5.3 animation callbacks per second in Chromium SwiftShader after automatic canvas scaling. The Cloud environment has no hardware GPU, so hardware frame rates and device coverage remain unverified. Reduced-motion mode redraws only on scene changes and camera input.

## Phase 1 — Update 1.4.2

- Replaced the old initial gift input with a panoramic Three.js wall. The 112-record V0.3 JSON is preserved byte for byte. Rank color, card focus, and gold acquisition marks are separate.
- The library displays a page-sized working set of up to 18 cards (12 on narrow screens). Search, categories, page buttons, horizontal drag, stage keyboard controls, and a text list all share the same items and selection.
- Inspection shows the current description and rank, with a larger glyph or approved local image. All 112 IDs have local WebP slots. The supplied glyph artwork fills each slot until final illustrations are installed.
- The free-choice rules are one Divine or one to three non-Divine gifts. No points or class or race restrictions apply. Memorybound and New Soul retain their existing memory descriptions and use the same gift rules, since the previous build shared one gift system and specified no mode-specific gift rules.
- Acquisition adds a gold outline and sends a light trail to the existing soul. Confirmation dissolves the cards and restores Aeloria's dialogue and camera. Reduced-motion settings skip the timed particles and transitions.
- A confirmed gift checkpoint resumes at Aeloria's post-selection conversation after reload. Completed characters store an array of exact stable IDs in version 2 of the existing slot. Version 1 saves retain their exact original gift and display name, including any retired gift. Confirming an appearance clears the checkpoint; partially entered appearance details are not checkpointed.
- No supplied concept imagery, hidden progression data, or preliminary gameplay effects were included in the public assets.

### Changed files

- `src/skills/` owns the public catalog, rank metadata, artwork slots, the visible card wall, inspection and review UI, and pure selection rules.
- `src/main.ts`, `src/opening.ts`, and `src/character.ts` connect the library to the existing opening, draft persistence, and versioned saves.
- `src/chamber.ts`, `src/player-soul.ts`, `src/style.css`, and `src/dialogue/` integrate camera, lighting, effects, and the new Aeloria lines.
- `tests/skills.spec.ts`, `tests/chamber.spec.ts`, and `tests/dialogue.spec.ts` cover the catalog, the restrictions, the full opening, and save continuity.

### Update 1.4.2 verification

- Built the GitHub Pages and standalone HTML versions with TypeScript and Vite. The embedded GLBs still trigger the existing Vite bundle-size advisory.
- Nine Playwright tests passed against the standalone build with networking disabled. Browser coverage includes raycast inspection, drag paging without acquiring a gift, search, the text list, mode and gift persistence, rejecting mixed and double-Divine choices, canceling review, resuming with confirmed IDs, and completing Aeloria's appearance and farewell scenes.
- Verified three Mythical gifts and fourth-gift rejection through the browser controls and selection tests. Verified all 112 unique IDs, exact rank totals, seven approved colors, and the absence of future-progression fields in the shipped catalog.
- Reviewed desktop and 430 × 850 screenshots, including all seven rank colors across views, glyph fallbacks, the separate gold acquisition mark, and the light trail traveling from a card to the soul. Exercised the animated confirmation dissolve without browser errors.
- A short 960 × 640 software-rendered Chromium sample reported about 2.4 animation callbacks per second while another browser test was running. Hardware GPU performance and device-specific frame rates remain unverified.

## Title screen and opening dialogue

- The home screen uses an optimized WebP generated from the requested citadel reference. The centered gold wordmark and start controls remain readable over the full-bleed art. Narrow screens crop toward the citadel. The title screen uses a static backdrop, so the Three.js scene does not draw behind it.
- **Skip Dialogue** is available during Aeloria's introduction and post-gift conversation. It advances to reincarnation mode selection or character manifestation, respectively. The Library of Souls, gift confirmation, saved gifts, and the farewell follow their existing paths.
