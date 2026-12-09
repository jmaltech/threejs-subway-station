CSCI 4250 — PROJECT 4 PART III

FILES
- index.html: launch page and controls
- main.js: scene setup, animation, sound, shadows, keyboard controls, camera tour and recording
- objects.js, partner-objects.js: original Stage I object modules
- stage2-objects.js: Stage II station sign, revolved trash can and ticket machine
- part3-objects.js: three new Part III objects
- textures.js: procedural CanvasTexture generators
- AI_DISCLOSURE.txt: AI assistance disclosure
- PRESENTATION_PART_III.txt: one-minute tour and final demonstration notes

RUN
1. Keep all files in the same folder.
2. Start a local web server in this folder (for example: `python3 -m http.server 8000`).
3. Open http://localhost:8000 in a modern browser with WebGL enabled.
4. Internet access is needed to load Three.js from the jsDelivr import map in index.html.

CONTROLS
- A: start/pause the moving train. The synthesized rail sound plays while it moves.
- B: stop the train, return it to its initial track position, and restore the original overview camera.
- Drag: orbit; scroll: zoom; right-drag: pan.
- H: hide/show the interface.
- Record 60-second video: records the camera tour. Audio is included where browser MediaRecorder supports the combined stream.

PART III FEATURES
- Three new objects: route map board, platform clock, emergency call pillar.
- Procedural route-map, clock-face and brushed-metal textures.
- Directional-light shadow mapping, soft shadows and tone mapping.
- Web Audio synthesized rail rumble during train movement.
- A-key animation and B-key scene restoration.

NOTES
The original Stage I files are retained. stage2-objects.js is included because
the original main.js imports it; it was supplied by the user in the earlier
conversation. The browser rendering and final video should be tested on the
submission computer before Dropbox upload.

For the portfolio overview, team credits, and file guide, see README.md.
