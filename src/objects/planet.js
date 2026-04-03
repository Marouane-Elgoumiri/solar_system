import * as THREE from 'three';
import { createAtmosphere } from './atmosphere.js';

export function createPlanet(data) {
  const group = new THREE.Group();

  const geometry = new THREE.SphereGeometry(data.radius, 32, 32);
  const material = new THREE.MeshStandardMaterial({
    color: data.color,
    roughness: 0.8,
    metalness: 0.1
  });
  const mesh = new THREE.Mesh(geometry, material);
  mesh.rotation.z = data.tilt || 0;
  group.add(mesh);

  const atmosphere = createAtmosphere(data.radius, data.name);
  if (atmosphere) {
    atmosphere.rotation.z = data.tilt || 0;
    group.add(atmosphere);
  }

  if (data.hasRings) {
    const ringGeometry = new THREE.RingGeometry(data.ringInner, data.ringOuter, 64);
    const ringMaterial = new THREE.MeshBasicMaterial({
      color: data.ringColor,
      transparent: true,
      opacity: 0.6,
      side: THREE.DoubleSide
    });
    const ring = new THREE.Mesh(ringGeometry, ringMaterial);
    ring.rotation.x = Math.PI / 2;
    ring.rotation.y = (data.tilt || 0);
    group.add(ring);
  }

  group.userData = {
    name: data.name,
    type: data.type,
    description: data.description,
    facts: data.facts,
    orbitRadius: data.orbitRadius,
    orbitSpeed: data.orbitSpeed,
    moons: data.moons || []
  };

  return group;
}
