import * as THREE from 'three';

export function createMoon(data) {
  const group = new THREE.Group();

  const geometry = new THREE.SphereGeometry(data.radius, 16, 16);
  const material = new THREE.MeshStandardMaterial({
    color: data.color,
    roughness: 0.9,
    metalness: 0.05
  });
  const mesh = new THREE.Mesh(geometry, material);
  group.add(mesh);

  group.userData = {
    name: data.name,
    orbitRadius: data.orbitRadius,
    orbitSpeed: data.orbitSpeed
  };

  return group;
}
