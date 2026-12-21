# Raghu WorkBench

**Malluri Sai Raghu** · Backend engineer

[Explore the portfolio](https://raghu-workbench.driedphlox16.chatgpt.site)

An interactive pixel-art desk for exploring my backend and embedded engineering projects. The oscilloscope opens a local simulation of my vehicle telemetry backend’s sensor fusion rule. The robot opens a 3D model of a campus delivery robot.

## Running locally

From the repository root, run `python -m http.server 8000` and visit `http://localhost:8000`. The site uses static files and has no build step. Serving over HTTP allows the viewer to load its model.

## Project structure

- `index.html` and `style.css` define the desk, responsive layout and project windows.
- `app.js` handles navigation, animation, the sensor demo and 3D viewer.
- `projects.js` contains project and credential details.
- `robot.json` stores the illustrative model exported from Blender. The viewer includes a software rendering fallback for browsers without WebGL.

The brief builder copies text locally so clients can send it through their freelance platform. It does not submit form data to a server.

The site bundles Three.js, GSAP, Jersey 10, DM Sans and DM Mono. See the accompanying license files and GSAP header for terms.
