import * as THREE from 'three';

export function createSun(data) {
  const group = new THREE.Group();

  const geometry = new THREE.SphereGeometry(data.radius, 64, 64);
  const material = new THREE.MeshBasicMaterial({
    color: data.color
  });
  const sun = new THREE.Mesh(geometry, material);
  group.add(sun);

  const glowGeometry = new THREE.SphereGeometry(data.radius * 1.4, 32, 32);
  const glowMaterial = new THREE.MeshBasicMaterial({
    color: data.emissive,
    transparent: true,
    opacity: 0.15,
    side: THREE.BackSide
  });
  const glow = new THREE.Mesh(glowGeometry, glowMaterial);
  group.add(glow);

  const outerGlowGeometry = new THREE.SphereGeometry(data.radius * 2, 32, 32);
  const outerGlowMaterial = new THREE.MeshBasicMaterial({
    color: data.emissive,
    transparent: true,
    opacity: 0.05,
    side: THREE.BackSide
  });
  const outerGlow = new THREE.Mesh(outerGlowGeometry, outerGlowMaterial);
  group.add(outerGlow);

  return group;
}
