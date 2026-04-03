import * as THREE from 'three';

const speedMap = {
  0: 0,
  10: 0.1,
  20: 1,
  30: 5,
  40: 10,
  50: 25,
  60: 50,
  70: 100,
  80: 250,
  90: 500,
  100: 1000
};

export function createAnimationSystem(scene, planets, dwarfPlanets, sun, controls) {
  let isPlaying = true;
  let speedMultiplier = 1;
  let elapsed = 0;
  const startDate = new Date(2024, 0, 1);
  const secondsPerDay = 86400;
  const simDaysPerSecond = 1;

  function getSpeedFromSlider(value) {
    const keys = Object.keys(speedMap).map(Number).sort((a, b) => a - b);
    if (value <= keys[0]) return speedMap[keys[0]];
    if (value >= keys[keys.length - 1]) return speedMap[keys[keys.length - 1]];

    for (let i = 0; i < keys.length - 1; i++) {
      if (value >= keys[i] && value <= keys[i + 1]) {
        const t = (value - keys[i]) / (keys[i + 1] - keys[i]);
        return speedMap[keys[i]] + t * (speedMap[keys[i + 1]] - speedMap[keys[i]]);
      }
    }
    return 1;
  }

  function updateBodyOrbit(body, data, elapsed) {
    const e = data.eccentricity || 0;
    const a = data.orbitRadius;
    const angle = elapsed * data.orbitSpeed * 0.01;

    if (e > 0) {
      const r = a * (1 - e * e) / (1 + e * Math.cos(angle));
      body.position.x = Math.cos(angle) * r;
      body.position.z = Math.sin(angle) * r;
    } else {
      body.position.x = Math.cos(angle) * a;
      body.position.z = Math.sin(angle) * a;
    }
  }

  function updateMoons(body, elapsed) {
    body.children.forEach(child => {
      if (child.userData && child.userData.orbitSpeed) {
        const moonAngle = elapsed * child.userData.orbitSpeed * 0.01;
        child.position.x = Math.cos(moonAngle) * child.userData.orbitRadius;
        child.position.z = Math.sin(moonAngle) * child.userData.orbitRadius;
      }
    });
  }

  function update(delta) {
    if (!isPlaying) return;

    elapsed += delta * speedMultiplier;

    planets.forEach(planet => {
      const data = planet.userData;
      updateBodyOrbit(planet, data, elapsed);
      updateMoons(planet, elapsed);
      planet.rotation.y += delta * 0.2;
    });

    dwarfPlanets.forEach(dwarf => {
      const data = dwarf.userData;
      updateBodyOrbit(dwarf, data, elapsed);
      updateMoons(dwarf, elapsed);
      dwarf.rotation.y += delta * 0.15;
    });

    sun.rotation.y += delta * 0.05;
  }

  function togglePlay() {
    isPlaying = !isPlaying;
    return isPlaying;
  }

  function setSpeed(value) {
    speedMultiplier = getSpeedFromSlider(value);
    return speedMultiplier;
  }

  function getSimDate() {
    const simDays = elapsed * simDaysPerSecond;
    const simDate = new Date(startDate.getTime() + simDays * 86400000);
    return simDate.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  }

  return { update, togglePlay, setSpeed, getSimDate };
}
