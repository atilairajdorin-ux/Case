# ROG Hyperion Ultimate Workstation — Interactive 3D Showcase

React + TypeScript + Three.js + React Three Fiber + Drei + Tailwind CSS.
Every part is procedural 3D geometry (no images, no external model or HDRI downloads), so it runs offline once installed.

## Run
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run typecheck  # optional strict TypeScript check
```

## What is modelled (each its own selectable mesh group)
Case (ROG Hyperion GR701, white) · tempered-glass side panel · MSI MEG X870E GODLIKE X · Ryzen 9 9950X3D ·
TRYX Panorama SE 360 AIO (pump head, hoses, radiator, 3 ARGB fans) · G.Skill Trident Z5 Neo RGB ×4 ·
RTX PRO 6000 Blackwell WS · Sabrent Rocket 4 Plus 8TB · Mushkin Source HC 16TB · ROG THOR 1600T2 ·
Lian Li UNI FAN SL Wireless LCD ×4 · 24-pin / EPS / 12V-2x6 / SATA cables.

## Controls
- Drag = rotate 360°, wheel/pinch = zoom, right-drag / two-finger = pan
- Click a part (or use the list) → info panel, glowing selection box
- Views: Front / Back / Glass side / Tray side / Top / Iso · Reset camera
- Glass ON/OFF · per-component visibility (eye icons) · Explode / Assemble
- RGB on/off, colour swatches + custom picker, effects (static, breathing, wave, rainbow)
- Gallery: 8 camera+lighting+RGB presets; 4 lighting presets (Studio, Neon, Ice, Noir)
- Bloom toggle (turn off on weak GPUs); auto-rotate toggle

## Structure
```
src/data/hardware.ts      component data (specs, positions, explode offsets, camera focus)
src/store.ts              zustand state (selection, visibility, RGB, camera commands)
src/three/                Scene, Lights, CameraRig, RGBDriver, Part (select/explode), SelectionBox
src/three/parts/          one file per hardware model
src/ui/                   Nav, Controls, ComponentList, InfoPanel, Sections (5 pages)
```
Scene units: 1 unit = 10 cm. Front of case = +Z, glass side = −X.
To use a real GLB for a part, load it with `useGLTF` inside the matching `src/three/parts/*.tsx` and keep it wrapped in `<Part id="…">`.
