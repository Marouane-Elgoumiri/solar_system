import * as THREE from 'three';

const regions = [
  {
    name: 'Inner System',
    icon: '☀️',
    cameraPos: { x: 0, y: 25, z: 30 },
    target: { x: 0, y: 0, z: 0 },
    minDist: 5,
    maxDist: 80
  },
  {
    name: 'Asteroid Belt',
    icon: '⚡',
    cameraPos: { x: 35, y: 30, z: 35 },
    target: { x: 0, y: 0, z: 0 },
    minDist: 10,
    maxDist: 100
  },
  {
    name: 'Outer Planets',
    icon: '🪐',
    cameraPos: { x: 0, y: 80, z: 150 },
    target: { x: 0, y: 0, z: 0 },
    minDist: 20,
    maxDist: 300
  },
  {
    name: 'Kuiper Belt',
    icon: '❄️',
    cameraPos: { x: 0, y: 120, z: 250 },
    target: { x: 0, y: 0, z: 0 },
    minDist: 50,
    maxDist: 600
  },
  {
    name: 'Full View',
    icon: '🌌',
    cameraPos: { x: 0, y: 150, z: 350 },
    target: { x: 0, y: 0, z: 0 },
    minDist: 5,
    maxDist: 900
  }
];

export function createRegionSelector(camera, controls, selectionSystem) {
  const container = document.getElementById('region-selector');
  let activeRegion = null;
  let isAnimating = false;
  let animProgress = 0;
  let animDuration = 2.0;
  let camStart = new THREE.Vector3();
  let camEnd = new THREE.Vector3();
  let ctrlStart = new THREE.Vector3();
  let ctrlEnd = new THREE.Vector3();

  regions.forEach(region => {
    const btn = document.createElement('button');
    btn.className = 'region-btn';
    btn.dataset.region = region.name;
    btn.innerHTML = `<span class="region-icon">${region.icon}</span><span class="region-label">${region.name}</span>`;
    btn.addEventListener('click', () => selectRegion(region));
    container.appendChild(btn);
  });

  function selectRegion(region) {
    if (isAnimating) return;

    activeRegion = region.name;
    isAnimating = true;
    animProgress = 0;

    camStart.copy(camera.position);
    ctrlStart.copy(controls.target);

    camEnd.set(region.cameraPos.x, region.cameraPos.y, region.cameraPos.z);
    ctrlEnd.set(region.target.x, region.target.y, region.target.z);

    controls.minDistance = region.minDist;
    controls.maxDistance = region.maxDist;

    document.querySelectorAll('.region-btn').forEach(b => {
      b.classList.toggle('active', b.dataset.region === region.name);
    });

    if (selectionSystem) {
      selectionSystem.deselectObject();
    }
  }

  function update(delta) {
    if (!isAnimating) return;

    animProgress += delta / animDuration;

    if (animProgress >= 1) {
      animProgress = 1;
      isAnimating = false;
      return;
    }

    const t = easeInOutCubic(animProgress);
    camera.position.lerpVectors(camStart, camEnd, t);
    controls.target.lerpVectors(ctrlStart, ctrlEnd, t);
  }

  function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function getActive() {
    return activeRegion;
  }

  return { update, selectRegion, getActive };
}
