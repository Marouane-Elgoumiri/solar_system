# Solar System 3D

An interactive, web-based 3D visualization of the Solar System built with Three.js and vanilla JavaScript. Explore the Sun, all 8 planets, 12 major moons, 4 dwarf planets, the asteroid belt, and the Kuiper Belt — all rendered in real-time in your browser.

![Solar System 3D](https://img.shields.io/badge/Three.js-r160-blue) ![Vite](https://img.shields.io/badge/Vite-5.4-purple) ![Vanilla JS](https://img.shields.io/badge/JS-Vanilla-yellow)

## Features

### Celestial Bodies
- **Sun** with multi-layered emissive glow effect
- **8 Planets** — Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune
- **12 Major Moons** — Earth's Moon, Phobos, Deimos, Io, Europa, Ganymede, Callisto, Titan, Enceladus, Titania, Oberon, Triton
- **4 Dwarf Planets** — Pluto (with Charon, Nix, Hydra), Haumea, Makemake, Eris
- **Saturn's Rings** with translucent ring geometry
- **Asteroid Belt** — 3,000 instanced particles between Mars and Jupiter
- **Kuiper Belt** — 5,000 icy particles beyond Neptune
- **5,000-star background** with color variation

### Visual Effects
- **Atmospheric Glow** — Fresnel rim-light shaders on Earth, Venus, Uranus, and Neptune
- **Dynamic Lighting** — Point light from the Sun with linear falloff for realistic illumination
- **Elliptical Orbits** — Pluto's orbit uses real eccentricity (e=0.2488)
- **Orbital Inclination** — Dwarf planets orbit on tilted planes matching real inclinations
- **Orbit Lines** — Visible orbital paths for all planets, dwarf planets, and moons

### Interactivity
- **Orbit Controls** — Drag to rotate, scroll to zoom, right-click to pan
- **Click to Select** — Click any body for smooth camera fly-to animation
- **Hover Effects** — Emissive glow highlight on mouse hover
- **Floating Labels** — CSS2D labels above every celestial body
- **Info Panels** — Click any body to view name, type, diameter, distance, and description
- **Time Controls** — Play/pause with adjustable speed (0x to 1000x)
- **Simulated Date** — Real-time date display tracking simulation progress
- **Region Navigation** — Quick-jump between Inner System, Asteroid Belt, Outer Planets, Kuiper Belt, and Full View
- **Planet Sidebar** — Click any body name for instant navigation

## Tech Stack

| Technology | Purpose |
|---|---|
| [Three.js r160](https://threejs.org/) | 3D rendering engine |
| [Vite 5.4](https://vitejs.dev/) | Dev server and build tool |
| Vanilla JavaScript | Application logic |
| CSS2DRenderer | Floating HTML labels |
| Custom GLSL Shaders | Atmospheric Fresnel glow |
| InstancedMesh | Efficient particle systems (asteroid + Kuiper belts) |

## Project Structure

```
solar_system/
├── index.html                  # Entry point with UI elements
├── package.json                # Dependencies and scripts
├── vite.config.js              # Vite configuration
├── css/
│   └── style.css               # All UI styling
└── src/
    ├── main.js                 # Application bootstrap
    ├── animation/
    │   └── loop.js             # Orbital mechanics, time system
    ├── core/
    │   ├── scene.js            # Scene, camera, WebGL renderer
    │   ├── lighting.js         # Sun point light + ambient
    │   ├── controls.js         # OrbitControls configuration
    │   └── labelRenderer.js    # CSS2DRenderer for labels
    ├── data/
    │   └── celestialData.js    # All celestial body parameters
    ├── interaction/
    │   ├── raycaster.js        # Click detection
    │   ├── selection.js        # Camera fly-to animation
    │   └── hover.js            # Hover glow effects
    ├── objects/
    │   ├── sun.js              # Sun with multi-layer glow
    │   ├── planet.js           # Reusable planet factory
    │   ├── moon.js             # Reusable moon factory
    │   ├── atmosphere.js       # Fresnel glow shader
    │   ├── orbits.js           # Orbital path lines
    │   ├── starfield.js        # Background star particles
    │   ├── asteroidBelt.js     # Main asteroid belt
    │   └── kuiperBelt.js       # Kuiper Belt particles
    └── ui/
        ├── infoPanel.js        # Body info overlay
        ├── navigation.js       # Planet sidebar
        ├── planetLabels.js     # Floating label creation
        └── regionSelector.js   # Region quick-jump bar
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or later
- npm (included with Node.js)

### Installation

```bash
# Clone or download the repository
cd solar_system

# Install dependencies
npm install
```

### Development

```bash
# Start the dev server with hot reload
npm run dev

# Open http://localhost:5173 in your browser
```

### Production Build

```bash
# Build optimized production assets
npm run build

# Preview the production build locally
npm run preview
```

## Controls

| Action | Input |
|---|---|
| Rotate view | Left-click + drag |
| Zoom | Scroll wheel |
| Pan | Right-click + drag |
| Select body | Left-click on a planet/moon |
| Hover highlight | Mouse over any body |

## Data Accuracy

Orbital distances use a compressed logarithmic scale to keep all bodies visible on screen. Orbital speeds maintain correct relative proportions based on real Keplerian periods. Key parameters sourced from NASA planetary fact sheets:

- Planet radii are proportionally scaled for visibility
- Orbital distances use AU-based scaling (1 AU = 10 scene units)
- Orbital inclinations match real values (Pluto: 17.16°, Eris: 44.04°)
- Pluto's orbital eccentricity (0.2488) produces a true elliptical path

## Extending the Project

### Adding a New Celestial Body

Add an entry to `src/data/celestialData.js`:

```js
{
  name: 'NewBody',
  type: 'Planet Type',
  radius: 0.5,              // Visual radius in scene units
  orbitRadius: AU * 10,     // Distance from Sun
  orbitSpeed: 0.1,          // Relative orbital speed
  color: 0x888888,          // Hex color
  inclination: 0,           // Orbital tilt in degrees (optional)
  eccentricity: 0,          // Orbital eccentricity 0-1 (optional)
  description: '...',
  facts: { 'Key': 'Value' },
  moons: [                  // Optional moon array
    { name: 'Moon1', radius: 0.1, orbitRadius: 1.0, orbitSpeed: 5, color: 0xcccccc }
  ]
}
```

The body will automatically appear in the scene, sidebar, labels, and animation loop.

### Adding Atmospheric Glow

Add the body name to `src/objects/atmosphere.js`:

```js
const atmospherePlanets = {
  // existing entries...
  NewBody: { color: new THREE.Color(0x888888), intensity: 0.7 }
};
```

### Customizing Visuals

- **Colors**: Edit hex values in `celestialData.js`
- **Lighting**: Adjust intensity/decay in `src/core/lighting.js`
- **Camera**: Modify default position in `src/core/scene.js`
- **Region views**: Edit camera positions in `src/ui/regionSelector.js`

## License

MIT
