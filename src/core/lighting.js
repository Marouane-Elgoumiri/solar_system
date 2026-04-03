import * as THREE from 'three';

export function setupLighting(scene) {
  const sunLight = new THREE.PointLight(0xffffff, 200, 500);
  sunLight.decay = 1;
  sunLight.position.set(0, 0, 0);
  scene.add(sunLight);

  const ambientLight = new THREE.AmbientLight(0x333355, 0.15);
  scene.add(ambientLight);
}
