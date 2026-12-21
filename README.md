# Raghu WorkBench

**Malluri Sai Raghu** · Backend engineer

[Open the portfolio](https://raghu-workbench.driedphlox16.chatgpt.site) · [Contact](https://raghu-workbench.driedphlox16.chatgpt.site/#contact) · [Try the telemetry demo](https://raghu-workbench.driedphlox16.chatgpt.site/#demo) · [Explore the robot](https://raghu-workbench.driedphlox16.chatgpt.site/#robot)

I built this interactive workbench to show how my backend projects connect to the devices that produce their data.

[![Pixel-art workbench at sunset with a computer, oscilloscope and tracked robot](assets/images/sunset.webp)](https://raghu-workbench.driedphlox16.chatgpt.site)

## Explore the desk

- **Computer** — Browse Python APIs, data pipelines and embedded systems projects.
- **Oscilloscope** — Compare two simulated sensor readings and see when the backend flags a mismatch.
- **Robot** — Rotate a Blender model and separate its components. The viewer uses Three.js with a software fallback.
- **Lamp** — Cycle through day, sunset and night. The browser remembers your selection when local storage is available.

The Contact panel links to email, GitHub, LinkedIn and a public résumé. The brief builder under Services copies a project description for use in a freelance platform chat. It runs locally and sends no form data to a server.

## Run locally

Clone the repository and start a static server with Python 3.

```sh
git clone https://github.com/sairaghu401-cloud/Sai-Raghu-WorkBench.git
cd Sai-Raghu-WorkBench
python -m http.server 8000 --bind 127.0.0.1
```

Open [localhost on port 8000](http://127.0.0.1:8000). Use HTTP so the browser can load JavaScript modules and the model data. No package installation, build step or credentials are required.

## Repository guide

| Path | Purpose |
| --- | --- |
| `index.html` | Page structure and interactive desk objects |
| `src/main.js` | Navigation, window lifecycle and focus |
| `src/desk.js` | Lighting, sound and ambient effects |
| `src/projects.js` | Project descriptions, services and credentials |
| `src/views.js` | Project windows and brief builder |
| `src/ui.js` | Shared controls and pixel icons |
| `src/telemetry.js` | Sensor simulation and chart |
| `src/robot.js` | Model loading, rendering and interaction |
| `src/style.css` | Responsive layout, themes and motion |
| `resume.pdf` | Public résumé for the Contact panel |
| `assets/` | Images, fonts, 3D model and bundled libraries |

## Deployment

Serve `index.html`, `resume.pdf`, `src/` and `assets/` together at the same level. Relative paths also support hosting under a repository subdirectory.

## Third-party assets

[Three.js license](assets/vendor/three-LICENSE.txt) · [GSAP license](https://gsap.com/standard-license/) · [Jersey 10](assets/fonts/jersey-10-OFL.txt) · [DM Sans](assets/fonts/dm-sans-OFL.txt) · [DM Mono](assets/fonts/dm-mono-OFL.txt)
