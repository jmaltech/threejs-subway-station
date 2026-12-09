# Three.js Subway Station

An interactive 3D subway station built by **Jamaal Abdi and Rolando Medina** for CSCI 4250 at Middle Tennessee State University. Explore the platform, animate the train with synthesized rail audio, and take a one-minute camera tour.

![Subway station overview](docs/scene.png)

[Watch the one-minute demo](docs/subway-station-demo.webm)

## Features

- Composite train and platform bench built from 3D primitives.
- Custom polygonal rock and damaged concrete wall meshes.
- Extruded station sign and a hollow trash can modeled with a surface of revolution.
- Ticket machine, route map board, platform clock, and emergency call pillar.
- Procedural canvas textures for the route map, clock dial, and brushed metal.
- Ambient, directional, and point lights with soft shadow mapping.
- Train animation with a rail rumble synthesized through the Web Audio API.
- Orthographic camera with orbit, pan, zoom, and scene restoration.
- Built-in 60-second camera tour and WebM recording with train audio.

## Run locally

Install Python 3, then run these commands from the project folder:

```bash
python3 -m http.server 8000
```

Open **http://localhost:8000/index.html** and leave the terminal running. Press **Control+C** in the terminal to stop the server.

Use a modern browser with WebGL enabled. Internet access is needed to load the pinned Three.js 0.160.0 modules from jsDelivr. No npm install or build step is required. Opening `index.html` directly with a `file://` URL is not supported.

## Controls

| Input | Action |
| --- | --- |
| A | Start or pause the train and its sound |
| B | Stop and reset the train and restore the overview |
| Drag | Orbit the camera |
| Scroll | Zoom |
| Right-drag | Pan |
| H | Hide or show the interface |
| Escape | Exit a camera tour when not recording |
| Save screenshot | Download a PNG of the current scene |
| Play 60-second tour | Start the guided camera tour |
| Record 60-second video | Download a WebM tour with synthesized train audio |

Audio starts after a key press or button click. The recorder captures the scene and generated train sound; it does not capture microphone narration. Recording support depends on the browser. Keep the tab visible while recording.

## Team contributions and AI assistance

| Contributor | Contribution |
| --- | --- |
| Jamaal Abdi | Subway scene concept; train-car composite and custom rock module developed with OpenAI Codex assistance |
| Rolando Medina | Platform bench composite and damaged-wall custom mesh; original module documents Google Gemini assistance |
| AI-assisted team integration | Scene framework, Stage II and III additions, textures, lighting, audio, controls, camera tour, recording, and supporting documentation |

This is a team academic project with substantial AI-assisted implementation. Original author comments are retained. See [AI_DISCLOSURE.txt](AI_DISCLOSURE.txt) for details. This repository does not claim that all code was independently written without AI assistance.

## Code guide

| File | Purpose |
| --- | --- |
| `index.html` | Launch page, import map, and controls |
| `main.js` | Scene assembly, lighting, camera, animation, audio, and recording |
| `objects.js` | Train and custom rock |
| `partner-objects.js` | Bench and damaged wall |
| `stage2-objects.js` | Extruded sign, revolved trash can, and ticket machine |
| `part3-objects.js` | Route map, clock, and emergency pillar |
| `textures.js` | Procedural canvas texture generation |
| `PRESENTATION_PART_III.txt` | Presentation notes and demonstration checklist |

## Scope and limitations

This project demonstrates computer graphics techniques rather than a full transit simulation. The train follows a looping track animation; the clock and emergency call pillar are visual props. Textures and sound are generated in the browser, so no external image or audio assets are required.

