import * as THREE from 'three';
import { celestialData } from '../data/celestialData.js';

export function createNavigation(scene, onSelect) {
  const nav = document.getElementById('planet-nav');
  const items = [];

  const sunItem = createNavItem('Sun', celestialData.sun.color, null, onSelect);
  nav.appendChild(sunItem);
  items.push({ element: sunItem, name: 'Sun' });

  celestialData.planets.forEach(planetData => {
    const item = createNavItem(planetData.name, planetData.color, planetData, onSelect);
    nav.appendChild(item);
    items.push({ element: item, name: planetData.name });
  });

  const separator = document.createElement('div');
  separator.className = 'nav-separator';
  separator.textContent = 'Dwarf Planets';
  nav.appendChild(separator);

  celestialData.dwarfPlanets.forEach(dwarfData => {
    const item = createNavItem(dwarfData.name, dwarfData.color, dwarfData, onSelect);
    nav.appendChild(item);
    items.push({ element: item, name: dwarfData.name });
  });

  const resetBtn = document.createElement('button');
  resetBtn.className = 'nav-reset-btn';
  resetBtn.textContent = 'Reset View';
  resetBtn.addEventListener('click', () => {
    onSelect(null, true);
    items.forEach(i => i.element.classList.remove('active'));
  });
  nav.appendChild(resetBtn);

  function setActive(name) {
    items.forEach(i => {
      i.element.classList.toggle('active', i.name === name);
    });
  }

  return { setActive };
}

function createNavItem(name, color, data, onSelect) {
  const btn = document.createElement('button');
  btn.className = 'nav-item';

  const dot = document.createElement('span');
  dot.className = 'nav-dot';
  dot.style.backgroundColor = '#' + new THREE.Color(color).getHexString();

  const label = document.createElement('span');
  label.className = 'nav-label';
  label.textContent = name;

  btn.appendChild(dot);
  btn.appendChild(label);

  btn.addEventListener('click', () => {
    onSelect(data, false);
  });

  return btn;
}
