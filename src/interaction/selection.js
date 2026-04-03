import * as THREE from 'three';

export function createSelectionSystem(camera, controls, renderer) {
  let selectedObject = null;
  let isAnimating = false;
  let animationProgress = 0;
  let cameraStartPos = new THREE.Vector3();
  let cameraTargetPos = new THREE.Vector3();
  let controlsStartTarget = new THREE.Vector3();
  let controlsTargetPos = new THREE.Vector3();
  const animationDuration = 1.5;

  function selectObject(object) {
    if (isAnimating) return;

    selectedObject = object;
    isAnimating = true;
    animationProgress = 0;

    cameraStartPos.copy(camera.position);
    controlsStartTarget.copy(controls.target);

    const worldPos = new THREE.Vector3();
    object.getWorldPosition(worldPos);
    controlsTargetPos.copy(worldPos);

    const radius = object.userData.orbitRadius ? 5 : 3;
    const offset = new THREE.Vector3(radius * 2, radius * 1.5, radius * 2);
    cameraTargetPos.copy(worldPos).add(offset);
  }

  function deselectObject() {
    if (isAnimating) return;
    selectedObject = null;
  }

  function update(delta) {
    if (!isAnimating) return;

    animationProgress += delta / animationDuration;

    if (animationProgress >= 1) {
      animationProgress = 1;
      isAnimating = false;
      return;
    }

    const t = easeInOutCubic(animationProgress);

    camera.position.lerpVectors(cameraStartPos, cameraTargetPos, t);
    controls.target.lerpVectors(controlsStartTarget, controlsTargetPos, t);
  }

  function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function getSelected() {
    return selectedObject;
  }

  return { selectObject, deselectObject, update, getSelected };
}
