# ISEKAI — Player Soul, v0.1

First opening asset only. The player has no body, face, clothing, or race at this point. A small white-blue light floats at a controllable position; the slight golden sparks are a provisional artistic choice.

- `soul.glb`: static 3D mesh, centered at origin, Y up, units meters; 0.44 m outer diameter. Emissive PBR core and translucent aura shells. Static preview material appearance varies by renderer. The GLB does not contain animation or particles.
- `soul-effect.js`: dependency-injected Three.js module with a procedural emissive core, additive soft halo, animated particles and point light. Use this module INSTEAD OF loading the GLB in the browser game; the GLB is an editable reference or alternative base. No external textures needed. `createSoul(THREE)` returns `{root,update,dispose}`. Add root to scene, set root position from the player controller, and call update(elapsedSeconds) in the render loop. Apply floating/bobbing offset to a parent or visual child if desired; don't move the collision controller with the animation.
- `soul-preview.html`: standalone artistic motion preview, no dependencies, using a projected particle field. This previews the look and movement, not actual GLB rendering.

Opening flow: black screen “You Died” -> Start Your New Life -> awaken as soul -> God dialogue -> choose and confirm skills -> God asks desired appearance -> body forms and character creator opens -> reincarnation. No humanoid before that point. Only the soul asset is being reviewed; no changes to Codex project have been made.

Validation: GLB exported and reloaded using trimesh; JS syntax checked using Node. In-engine visual and performance testing still needed. Bloom optional; avoid excessive brightness and keep soul visible against light backgrounds.
