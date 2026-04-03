import * as THREE from 'three';
import { celestialData } from './data/celestialData.js';
import { createScene } from './core/scene.js';
import { setupLighting } from './core/lighting.js';
import { setupControls } from './core/controls.js';
import { createLabelRenderer } from './core/labelRenderer.js';
import { createSun } from './objects/sun.js';
import { createPlanet } from './objects/planet.js';
import { createMoon } from './objects/moon.js';
import { createOrbitLine } from './objects/orbits.js';
import { createStarfield } from './objects/starfield.js';
import { createAsteroidBelt } from './objects/asteroidBelt.js';
import { createKuiperBelt } from './objects/kuiperBelt.js';
import { createAnimationSystem } from './animation/loop.js';
import { createRaycaster } from './interaction/raycaster.js';
import { createSelectionSystem } from './interaction/selection.js';
import { createHoverSystem } from './interaction/hover.js';
import { createLabel } from './ui/planetLabels.js';
import { createNavigation } from './ui/navigation.js';
import { createRegionSelector } from './ui/regionSelector.js';
import { showInfoPanel, hideInfoPanel } from './ui/infoPanel.js';

const { scene, camera, renderer } = createScene();
const labelRenderer = createLabelRenderer();
const controls = setupControls(camera, renderer);
setupLighting(scene);

const starfield = createStarfield();
scene.add(starfield);

const asteroidBelt = createAsteroidBelt();
scene.add(asteroidBelt);

const kuiperBelt = createKuiperBelt();
scene.add(kuiperBelt);

const sunData = celestialData.sun;
const sun = createSun(sunData);
const sunLabel = createLabel(sunData.name, '#ffcc00');
sunLabel.position.y = sunData.radius + 1;
sun.add(sunLabel);
scene.add(sun);

const planets = [];
const dwarfPlanets = [];
const clickableObjects = [];
const orbitLines = [];

function addBodyToScene(body, data, isDwarf = false) {
  if (isDwarf && data.inclination) {
    const orbitGroup = new THREE.Group();
    orbitGroup.rotation.x = THREE.MathUtils.degToRad(data.inclination);
    orbitGroup.add(body);
    scene.add(orbitGroup);
    body.userData.orbitGroup = orbitGroup;
  } else {
    scene.add(body);
  }

  const label = createLabel(data.name, '#' + new THREE.Color(data.color).getHexString());
  label.position.y = data.radius + 0.6;
  body.add(label);

  if (data.orbitRadius) {
    const orbitLine = createOrbitLine(data.orbitRadius, isDwarf ? 0x445566 : 0x334466);
    if (isDwarf && data.inclination) {
      orbitLine.rotation.x = THREE.MathUtils.degToRad(data.inclination);
    }
    scene.add(orbitLine);
    orbitLines.push(orbitLine);
  }
}

celestialData.planets.forEach(planetData => {
  const planet = createPlanet(planetData);
  planets.push(planet);
  clickableObjects.push(planet);
  addBodyToScene(planet, planetData);

  planetData.moons.forEach(moonData => {
    const moon = createMoon(moonData);
    planet.add(moon);
    clickableObjects.push(moon);

    const moonLabel = createLabel(moonData.name, '#aaaaaa');
    moonLabel.position.y = moonData.radius + 0.3;
    moon.add(moonLabel);

    const moonOrbit = createOrbitLine(moonData.orbitRadius, 0x223344);
    planet.add(moonOrbit);
  });
});

celestialData.dwarfPlanets.forEach(dwarfData => {
  const dwarf = createPlanet(dwarfData);
  dwarfPlanets.push(dwarf);
  clickableObjects.push(dwarf);
  addBodyToScene(dwarf, dwarfData, true);

  dwarfData.moons.forEach(moonData => {
    const moon = createMoon(moonData);
    dwarf.add(moon);
    clickableObjects.push(moon);

    const moonLabel = createLabel(moonData.name, '#aaaaaa');
    moonLabel.position.y = moonData.radius + 0.3;
    moon.add(moonLabel);

    const moonOrbit = createOrbitLine(moonData.orbitRadius, 0x223344);
    dwarf.add(moonOrbit);
  });
});

const animationSystem = createAnimationSystem(scene, planets, dwarfPlanets, sun, controls);
const selectionSystem = createSelectionSystem(camera, controls, renderer);
const { getIntersects } = createRaycaster(camera, renderer);
const hoverSystem = createHoverSystem(renderer, clickableObjects);
hoverSystem.setCamera(camera);
const regionSelector = createRegionSelector(camera, controls, selectionSystem);

function findBodyByName(name) {
  if (name === 'Sun') return sun;
  const planet = planets.find(p => p.userData.name === name);
  if (planet) return planet;
  const dwarf = dwarfPlanets.find(d => d.userData.name === name);
  if (dwarf) return dwarf;
  return null;
}

function handleSelect(data, isReset) {
  if (isReset) {
    selectionSystem.deselectObject();
    hideInfoPanel();
    nav.setActive(null);
    return;
  }

  const target = data === null ? sun : findBodyByName(data.name);

  if (target) {
    selectionSystem.selectObject(target);
    showInfoPanel(target.userData);
    nav.setActive(data ? data.name : 'Sun');
  }
}

const nav = createNavigation(scene, handleSelect);

renderer.domElement.addEventListener('click', (event) => {
  const intersects = getIntersects(event, clickableObjects);

  if (intersects.length > 0) {
    let target = intersects[0].object;
    while (target.parent && !target.userData.name) {
      target = target.parent;
    }

    if (target.userData.name) {
      selectionSystem.selectObject(target);
      showInfoPanel(target.userData);
      nav.setActive(target.userData.name);
    }
  }
});

const playPauseBtn = document.getElementById('play-pause');
playPauseBtn.addEventListener('click', () => {
  const isPlaying = animationSystem.togglePlay();
  playPauseBtn.textContent = isPlaying ? '⏸' : '▶';
});

const speedSlider = document.getElementById('speed-slider');
const speedValue = document.getElementById('speed-value');
let currentSpeed = 1;
speedSlider.addEventListener('input', () => {
  currentSpeed = animationSystem.setSpeed(parseInt(speedSlider.value));
  speedValue.textContent = currentSpeed >= 1 ? `${currentSpeed}x` : currentSpeed.toFixed(1) + 'x';
});

const simDateEl = document.getElementById('sim-date');
simDateEl.textContent = animationSystem.getSimDate();

document.getElementById('loading').classList.add('hidden');

const clock = new THREE.Clock();

function animate() {
  requestAnimationFrame(animate);
  const delta = clock.getDelta();

  animationSystem.update(delta);
  selectionSystem.update(delta);
  regionSelector.update(delta);
  controls.update();

  asteroidBelt.rotation.y += delta * 0.003 * currentSpeed;
  kuiperBelt.rotation.y += delta * 0.001 * currentSpeed;

  simDateEl.textContent = animationSystem.getSimDate();

  renderer.render(scene, camera);
  labelRenderer.render(scene, camera);
}

animate();
