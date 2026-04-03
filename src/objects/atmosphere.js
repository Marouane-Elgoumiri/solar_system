import * as THREE from 'three';

const atmospherePlanets = {
  Earth: { color: new THREE.Color(0x4488ff), intensity: 1.0 },
  Venus: { color: new THREE.Color(0xe8cda0), intensity: 0.6 },
  Uranus: { color: new THREE.Color(0x88ccdd), intensity: 0.7 },
  Neptune: { color: new THREE.Color(0x3355ff), intensity: 0.8 }
};

const atmosphereVertexShader = `
  varying vec3 vNormal;
  varying vec3 vPosition;
  void main() {
    vNormal = normalize(normalMatrix * normal);
    vPosition = (modelViewMatrix * vec4(position, 1.0)).xyz;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const atmosphereFragmentShader = `
  uniform vec3 glowColor;
  uniform float intensity;
  varying vec3 vNormal;
  varying vec3 vPosition;
  void main() {
    vec3 viewDir = normalize(-vPosition);
    float rim = 1.0 - max(dot(viewDir, vNormal), 0.0);
    rim = pow(rim, 3.0) * intensity;
    gl_FragColor = vec4(glowColor, rim * 0.8);
  }
`;

export function createAtmosphere(planetRadius, planetName) {
  const config = atmospherePlanets[planetName];
  if (!config) return null;

  const geometry = new THREE.SphereGeometry(planetRadius * 1.15, 32, 32);
  const material = new THREE.ShaderMaterial({
    uniforms: {
      glowColor: { value: config.color },
      intensity: { value: config.intensity }
    },
    vertexShader: atmosphereVertexShader,
    fragmentShader: atmosphereFragmentShader,
    transparent: true,
    side: THREE.FrontSide,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });

  return new THREE.Mesh(geometry, material);
}
