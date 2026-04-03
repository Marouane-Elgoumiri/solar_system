import * as THREE from 'three';

export function createKuiperBelt(innerRadius = 300, outerRadius = 550, count = 5000) {
  const geometry = new THREE.IcosahedronGeometry(0.06, 0);
  const material = new THREE.MeshStandardMaterial({
    color: 0x8899bb,
    roughness: 0.9,
    metalness: 0.1
  });

  const instancedMesh = new THREE.InstancedMesh(geometry, material, count);
  const dummy = new THREE.Object3D();
  const color = new THREE.Color();

  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const radius = innerRadius + Math.random() * (outerRadius - innerRadius);
    const height = (Math.random() - 0.5) * 16;
    const scale = 0.2 + Math.random() * 1.2;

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

    const shade = 0.3 + Math.random() * 0.35;
    const tint = Math.random();
    if (tint < 0.4) {
      color.setRGB(shade * 0.8, shade * 0.85, shade * 1.1);
    } else if (tint < 0.7) {
      color.setRGB(shade * 0.9, shade * 0.9, shade * 0.95);
    } else {
      color.setRGB(shade * 0.75, shade * 0.8, shade * 1.0);
    }
    instancedMesh.setColorAt(i, color);
  }

  instancedMesh.instanceMatrix.needsUpdate = true;
  if (instancedMesh.instanceColor) instancedMesh.instanceColor.needsUpdate = true;

  return instancedMesh;
}
