import * as THREE from 'three';

// Three additional, reusable station objects. Textures are supplied by textures.js.
function addBox(group, size, position, material, name) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(...size), material);
  mesh.position.set(...position);
  mesh.name = name;
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  group.add(mesh);
  return mesh;
}

export function createRouteMapBoard(mapTexture, metalTexture) {
  const group = new THREE.Group();
  group.name = 'PartIII_RouteMapBoard';

  const frameMat = new THREE.MeshStandardMaterial({
    color: 0x263b46, map: metalTexture, metalness: 0.72, roughness: 0.32
  });
  const mapMat = new THREE.MeshStandardMaterial({
    map: mapTexture, roughness: 0.88, metalness: 0
  });

  addBox(group, [3.25, 2.35, 0.16], [0, 0, 0], frameMat, 'Route map metal frame');

  const face = new THREE.Mesh(new THREE.PlaneGeometry(3.02, 2.12), mapMat);
  face.name = 'Printed subway network map';
  face.position.set(0, 0, 0.091);
  face.castShadow = false;
  face.receiveShadow = true;
  group.add(face);

  addBox(group, [3.35, 0.12, 0.2], [0, -1.23, 0], frameMat, 'Map lower trim');
  return group;
}

export function createPlatformClock(clockTexture, metalTexture) {
  const group = new THREE.Group();
  group.name = 'PartIII_PlatformClock';

  const rimMat = new THREE.MeshStandardMaterial({
    color: 0x9aaeb2, map: metalTexture, metalness: 0.82, roughness: 0.25
  });
  const faceMat = new THREE.MeshStandardMaterial({
    map: clockTexture, roughness: 0.65, metalness: 0.05
  });

  const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.83, 0.83, 0.16, 64), rimMat);
  rim.name = 'Clock brushed metal housing';
  rim.rotation.x = Math.PI / 2;
  rim.castShadow = true;
  rim.receiveShadow = true;
  group.add(rim);

  const face = new THREE.Mesh(new THREE.CircleGeometry(0.75, 64), faceMat);
  face.name = 'Textured analog clock face';
  face.position.z = 0.091;
  face.castShadow = false;
  group.add(face);

  const handMat = new THREE.MeshStandardMaterial({color: 0x182a34, metalness: 0.25, roughness: 0.45});
  const hour = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.36, 0.025), handMat);
  hour.name = 'Clock hour hand';
  hour.position.set(0.04, 0.04, 0.115);
  hour.rotation.z = -0.55;
  group.add(hour);

  const minute = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.52, 0.025), handMat);
  minute.name = 'Clock minute hand';
  minute.position.set(-0.02, 0.12, 0.13);
  minute.rotation.z = 0.35;
  group.add(minute);

  const pin = new THREE.Mesh(new THREE.SphereGeometry(0.055, 16, 12), handMat);
  pin.position.z = 0.15;
  group.add(pin);
  return group;
}

export function createEmergencyCallPillar(metalTexture) {
  const group = new THREE.Group();
  group.name = 'PartIII_EmergencyCallPillar';

  const metal = new THREE.MeshStandardMaterial({
    color: 0xb4c2c4, map: metalTexture, metalness: 0.78, roughness: 0.3
  });
  const dark = new THREE.MeshStandardMaterial({color: 0x18303c, metalness: 0.45, roughness: 0.38});
  const red = new THREE.MeshStandardMaterial({
    color: 0xc83e36, emissive: 0x50100d, emissiveIntensity: 0.22, roughness: 0.42
  });
  const glass = new THREE.MeshStandardMaterial({
    color: 0x6ebac4, emissive: 0x16424b, emissiveIntensity: 0.35, metalness: 0.15
  });

  addBox(group, [0.78, 2.55, 0.68], [0, 1.275, 0], metal, 'Emergency pillar body');
  addBox(group, [0.9, 0.12, 0.78], [0, 0.06, 0], dark, 'Emergency pillar base');
  addBox(group, [0.62, 0.16, 0.055], [0, 2.16, 0.36], dark, 'Emergency label panel');
  addBox(group, [0.42, 0.42, 0.07], [0, 1.56, 0.37], glass, 'Emergency call speaker grille');
  addBox(group, [0.34, 0.28, 0.09], [0, 0.92, 0.39], red, 'Emergency call button');
  addBox(group, [0.2, 0.07, 0.04], [0, 0.48, 0.37], dark, 'Microphone slot');

  // Small geometric speaker perforations.
  const holeMat = new THREE.MeshStandardMaterial({color: 0x1c3038, roughness: 0.9});
  for (let x = -0.12; x <= 0.121; x += 0.08) {
    for (let y = 1.48; y <= 1.64; y += 0.08) {
      const hole = new THREE.Mesh(new THREE.CircleGeometry(0.018, 10), holeMat);
      hole.position.set(x, y, 0.411);
      group.add(hole);
    }
  }
  return group;
}
