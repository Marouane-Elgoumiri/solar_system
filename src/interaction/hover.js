import * as THREE from 'three';

export function createHoverSystem(renderer, clickableObjects) {
  const raycaster = new THREE.Raycaster();
  const mouse = new THREE.Vector2();
  let hoveredObject = null;
  let lastMoveTime = 0;
  const throttleMs = 50;

  const originalMaterials = new Map();

  function getIntersects(event) {
    mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
    mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
    raycaster.setFromCamera(mouse, renderer.domElement.ownerDocument.defaultView ? 
      (() => {
        const camera = raycaster.camera;
        return camera;
      })() : null);
    return raycaster.intersectObjects(clickableObjects, true);
  }

  function onMouseMove(event) {
    const now = Date.now();
    if (now - lastMoveTime < throttleMs) return;
    lastMoveTime = now;

    mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
    mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

    if (!raycaster.camera) return;
    raycaster.setFromCamera(mouse, raycaster.camera);

    const intersects = raycaster.intersectObjects(clickableObjects, true);

    if (intersects.length > 0) {
      let target = intersects[0].object;
      while (target.parent && !target.userData.name) {
        target = target.parent;
      }

      if (target !== hoveredObject) {
        clearHover();
        hoveredObject = target;
        applyHover(target);
        renderer.domElement.style.cursor = 'pointer';
      }
    } else {
      if (hoveredObject) {
        clearHover();
        hoveredObject = null;
        renderer.domElement.style.cursor = 'grab';
      }
    }
  }

  function applyHover(object) {
    object.traverse(child => {
      if (child.isMesh && !originalMaterials.has(child)) {
        originalMaterials.set(child, child.material);
        const newMat = child.material.clone();
        if (newMat.emissive) {
          newMat.emissive.set(0x444466);
          newMat.emissiveIntensity = 0.5;
        }
        child.material = newMat;
      }
    });
  }

  function clearHover() {
    originalMaterials.forEach((mat, child) => {
      child.material = mat;
    });
    originalMaterials.clear();
  }

  function setCamera(camera) {
    raycaster.camera = camera;
  }

  renderer.domElement.addEventListener('mousemove', onMouseMove);

  return { setCamera, clearHover };
}
