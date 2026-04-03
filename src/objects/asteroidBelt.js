import * as THREE from 'three';

export function createAsteroidBelt(innerRadius = 18, outerRadius = 48, count = 3000) {
  const geometry = new THREE.IcosahedronGeometry(0.08, 0);
  const material = new THREE.MeshStandardMaterial({
    color: 0x888888,
    roughness: 0.95,
    metalness: 0.05
  });

  const instancedMesh = new THREE.InstancedMesh(geometry, material, count);
  const dummy = new THREE.Object3D();
  const color = new THREE.Color();

  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const radius = innerRadius + Math.random() * (outerRadius - innerRadius);
    const height = (Math.random() - 0.5) * 1.5;
    const scale = 0.3 + Math.random() * 1.5;

    dummy.position.set(
      Math.cos(angle) * radius,
      height,
      Math.sin(angle) * radius
    );
    dummy.rotation.set(
      Math.random() * Math.PI,
      Math.random() * Math.PI,
      Math.random() * Math.PI
    );
    dummy.scale.setScalar(scale);
    dummy.updateMatrix();
    instancedMesh.setMatrixAt(i, dummy.matrix);

    const shade = 0.3 + Math.random() * 0.4;
    const tint = Math.random();
    if (tint < 0.3) {
      color.setRGB(shade * 1.1, shade * 0.9, shade * 0.7);
    } else if (tint < 0.6) {
      color.setRGB(shade * 0.9, shade * 0.9, shade * 0.9);
    } else {
      color.setRGB(shade * 0.8, shade * 0.75, shade * 0.7);
    }
    instancedMesh.setColorAt(i, color);
  }

  instancedMesh.instanceMatrix.needsUpdate = true;
  if (instancedMesh.instanceColor) instancedMesh.instanceColor.needsUpdate = true;

  return instancedMesh;
}
