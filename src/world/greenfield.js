// Anime Kingdom — Greenfield world foundation.
// Lightweight authored terrain forms and a shallow river for the first playable region.
// All geometry is original procedural game geometry, not a final hero asset pack.
export function createGreenfieldWorld(THREE, scene, materialFactory) {
  const mat = (color, roughness = 0.92) => materialFactory(color, roughness);

  // Low rolling terrain forms frame the playable meadow without obstructing the village.
  const hillSpecs = [
    [-48, -38, 22, 8, 18], [48, -52, 26, 11, 24],
    [-61, 18, 25, 9, 22], [66, 12, 28, 10, 24],
    [-35, -105, 35, 15, 30], [42, -112, 38, 17, 32]
  ];
  for (const [x, z, radius, height, depth] of hillSpecs) {
    const hill = new THREE.Mesh(
      new THREE.SphereGeometry(1, 18, 12),
      mat(0x668c70)
    );
    hill.scale.set(radius, height, depth);
    hill.position.set(x, height * 0.12 - 1.2, z);
    hill.receiveShadow = true;
    hill.castShadow = true;
    scene.add(hill);
  }

  // River on the eastern edge of the meadow; transparent, mobile-friendly material.
  const riverMaterial = new THREE.MeshStandardMaterial({
    color: 0x4d9fbd, roughness: 0.24, metalness: 0.04,
    transparent: true, opacity: 0.82
  });
  const river = new THREE.Mesh(new THREE.PlaneGeometry(13, 150, 1, 1), riverMaterial);
  river.rotation.x = -Math.PI / 2;
  river.position.set(31, 0.09, -49);
  river.receiveShadow = true;
  scene.add(river);

  // Simple stone crossing over the river. This is a walkable visual bridge,
  // not yet a transport or interaction system.
  const bridge = new THREE.Mesh(
    new THREE.BoxGeometry(17, 0.55, 4.2),
    mat(0xaaa99d)
  );
  bridge.position.set(31, 0.32, -39);
  bridge.castShadow = true;
  bridge.receiveShadow = true;
  scene.add(bridge);
  for (const side of [-1, 1]) {
    const rail = new THREE.Mesh(
      new THREE.BoxGeometry(17, 0.55, 0.22),
      mat(0x786f66)
    );
    rail.position.set(31, 0.88, -39 + side * 2.0);
    scene.add(rail);
  }

  // Distant ridge silhouettes provide depth while remaining inexpensive.
  const ridgeMaterial = mat(0x718ca1);
  for (let i = 0; i < 9; i++) {
    const peak = new THREE.Mesh(
      new THREE.ConeGeometry(10 + (i % 3) * 4, 20 + (i % 4) * 5, 7),
      ridgeMaterial
    );
    peak.position.set(-88 + i * 22, 7 + (i % 3) * 2, -132 - (i % 2) * 12);
    peak.castShadow = false;
    scene.add(peak);
  }

  return { river, bridge, hillCount: hillSpecs.length, ridgeCount: 9 };
}
