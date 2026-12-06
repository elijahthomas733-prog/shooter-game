# Project rules

- Build this original third-person isekai anime RPG one playable section at a time. Browser is the first release target. Steam follows later.
- For the current section, work only on Phase 1, the Reincarnation Chamber. Get the user's explicit approval before starting the fantasy world or any later gameplay systems.
- Each section must be playable, tested, and visually reviewed before advancing. Record verification and unresolved issues in DEVELOPMENT.md.
- Treat all art as placeholder until the user approves the final art direction. The target is high-quality stylized 3D anime art with original characters, settings, and assets.
- Treat gameplay details without explicit approval as provisional. Record them in DEVELOPMENT.md and avoid assuming that prototypes are approved designs.
- Preserve any existing prototype behavior when source is available. Keep the Three.js scene, interface flow, and character data separate. Keep saves versioned and validate them when loading.
- Keep repository changes scoped to the active section. Update launch instructions when the development workflow changes.

## Approved Phase 1 update 1.1

- A new journey follows this order: black “You Died” screen, “Start Your New Life,” soul awakening, God's introduction and offer, reincarnation mode and ability selection, ability confirmation, return to God and appearance response, manifestation, character creation, appearance confirmation, then reincarnation readiness.
- Keep the player bodiless until the appearance response. Preserve the supplied soul package in `src/assets/soul/` and apply renderer adaptations outside those source files.
- Keep one starting ability per character under the current save rules. Retain the chosen ability through appearance edits and preserve compatibility with existing saves.
- The current chamber, God, and physical previews are placeholders. Keep the manifestation system independent of humanoid anatomy. Future gameplay, external AI, and paid services require separate user approval.

## Approved Phase 1 update 1.2.1

- Aeloria is the Goddess of Love and Rebirth. Her warmth is nurturing, playful, respectful of the player’s choices, and never presumed to be romantic.
- The approved eight-scene conversation includes question and reassurance branches, a divine gifts explanation, ability review, appearance, confirmation, and farewell. Skills remain confirmed before manifestation. The final portal beat ends at Reincarnation Ready.
- Preserve authored dialogue in structured locale files with stable line IDs and expression and gesture cues. Keep neutral fallbacks for the static Aeloria model. Final rig, facial shapes, and voice work belong to separate updates.

## Approved Phase 1 update 1.3

- Aeloria's Celestial Sanctuary is an open-air ivory, rose, and gold sanctuary suspended above an eternal sunrise cloudscape.
- Preserve the approved `celestial-sanctuary.glb` in `public/assets/environments/divine/celestial-sanctuary/`. Apply runtime staging, batching, and lighting separately from the source model.
- Keep Aeloria, the soul, gifts, manifestation, and farewell in their approved order. Keep player placement fixed to the sanctuary floor and orbit within the central area. Stop at Reincarnation Ready.
- Keep the heavenly sky, clouds, distant forms, petals, and motes browser-friendly, with reduced-motion support. Ambient audio awaits a separate approved update.
