import { CSS2DObject } from 'three/examples/jsm/renderers/CSS2DRenderer.js';

export function createLabel(text, color = '#ffffff') {
  const div = document.createElement('div');
  div.className = 'planet-label';
  div.textContent = text;
  div.style.color = color;

  const label = new CSS2DObject(div);
  label.layers.set(0);

  return label;
}
