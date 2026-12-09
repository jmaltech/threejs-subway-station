/* CSCI 4250 Project 4 Part 1- Rolando Medina.
    AI Statement: I used Google Gemini to help develop and refine my Three.js
    implementation for our subway station concept. I designed the composite
    platform bench and custom damaged concrete wall section, and used Gemini to 
    verify the order of the BoxGeometry parameters, validate counter-clockwise triangle
    winding on the custom polygonal mesh, and align the orthographic
    viewer controls with my partner's display framework.

    Verification status: Code reviewed, tested in browser using local server, and
    verified for scale, normals, and module exports.
*/

import * as THREE from 'three';

export function createPlatformBench() {
    const benchGroup = new THREE.Group();
    benchGroup.name = 'PlatformBench';

    const woodMaterial = new THREE.MeshStandardMaterial({
        color: 0x8b5a2b,
        roughness: 0.7,
        metalness: 0.1
    })

    const metalMaterial = new THREE.MeshStandardMaterial({
        color: 0x2c3539,
        roughness: 0.4,
        metalness: 0.7
    })

    const brassCapMaterial = new THREE.MeshStandardMaterial({
        color: 0xb58938,
        roughness: 0.3,
        metalness: 0.8
    })

    const benchLength = 2.4;
    const slatThickness = 0.04;
    const seatSlatDepth = 0.15;
    const seatHeight = 0.45;

    const seat2Positions = [-0.14, 0.03, 0.20];
    const seatSlatGeo = new THREE.BoxGeometry(benchLength, slatThickness, seatSlatDepth);

    seat2Positions.forEach((ZPos, index) => {
        const slat = new THREE.Mesh(seatSlatGeo, woodMaterial);
        slat.name = `SeatSlat_${index + 1}`;
        slat.position.set(0, seatHeight, ZPos);
        slat.castShadow = true;
        slat.receiveShadow = true;
        benchGroup.add(slat);
    });

    const backSlatHeight = 0.11;
    const backSlatGeo = new THREE.BoxGeometry(benchLength, backSlatHeight, slatThickness);
    const backTilt = -0.14;

    const lowerBackSlat = new THREE.Mesh(backSlatGeo, woodMaterial);
    lowerBackSlat.name = 'BackrestSlat_Lower';
    lowerBackSlat.position.set(0, 0.6, -0.23);
    lowerBackSlat.rotation.x = backTilt;
    lowerBackSlat.castShadow = true;
    lowerBackSlat.receiveShadow = true;
    benchGroup.add(lowerBackSlat);

    const upperBackSlat = new THREE.Mesh(backSlatGeo, woodMaterial);
    upperBackSlat.name = 'BackrestSlat_Upper';
    upperBackSlat.position.set(0, 0.75, -0.25);
    upperBackSlat.rotation.x = backTilt;
    upperBackSlat.castShadow = true;
    benchGroup.add(upperBackSlat);

    const legXOffsets = [-0.95, 0.95];
    const legRadius = 0.03;

    const frontLegHeight = 0.44;
    const frontLegGeo = new THREE.CylinderGeometry(legRadius, legRadius, frontLegHeight, 16);

    const rearPostHeight = 0.82;
    const rearPostGeo = new THREE.CylinderGeometry(legRadius, legRadius, rearPostHeight, 16);

    const crossbarLength = 0.46;
    const crossbarGeo = new THREE.CylinderGeometry(0.022, 0.022, crossbarLength, 12);

    legXOffsets.forEach((xPos, index) => {
        const side = index === 0 ? 'Left' : 'Right';

        const frontLeg = new THREE.Mesh(frontLegGeo, metalMaterial);
        frontLeg.name = `FrontLeg_${side}`;
        frontLeg.position.set(xPos, frontLegHeight / 2, 0.2);
        frontLeg.castShadow = true;
        benchGroup.add(frontLeg);

        const rearPost = new THREE.Mesh(rearPostGeo, metalMaterial);
        rearPost.name = `RearPost_${side}`;
        rearPost.position.set(xPos, rearPostHeight / 2, -0.22);
        rearPost.castShadow = true;
        benchGroup.add(rearPost);

        const crossbar = new THREE.Mesh(crossbarGeo, metalMaterial);
        crossbar.name = `Crossbar_${side}`;
        crossbar.rotation.x = Math.PI / 2;
        crossbar.position.set(xPos, 0.36, -0.01);
        crossbar.castShadow = true;
        benchGroup.add(crossbar);

    });

    const finialGeo = new THREE.SphereGeometry(0.045, 16, 12);

    legXOffsets.forEach((xPos, index) => {
        const side = index === 0 ? 'Left' : 'Right';
        const finial = new THREE.Mesh(finialGeo, brassCapMaterial);
        finial.name = `FinialCap_${side}`;
        finial.position.set(xPos, rearPostHeight + 0.02, -0.22);
        finial.castShadow = true;
        benchGroup.add(finial);
    })
    
    return benchGroup;
}

export function createDamagedWall() {
    const geometry = new THREE.BufferGeometry();

    const vertices = new Float32Array([
        -1.5, 0.0, 0.0,
        1.5, 0.0, 0.0,
        1.5, 2.2, 0.0,
        -1.5, 2.2, 0.0,

        -1.5, 0.0, 0.45,
        1.5, 0.0, 0.45,
        1.5, 2.2, 0.45,
        -1.5, 2.2, 0.45,

        -1.5, 0.95, 0.45,
        -0.35, 2.2, 0.45,
        0.25, 0.0, 0.45,
        1.5, 1.35, 0.45,

        -0.46, 1.25, 0.18,
        0.35, 0.85, 0.14,

    ]);

    const indices = [
        0, 2, 1,
        0, 3, 2,

        0, 1, 5,
        0, 5, 4,

        3, 6, 2,
        3, 7, 6,

        0, 4, 7,
        0, 7, 3,

        1, 2, 6,
        1, 6, 5,

        8, 9, 7,

        10, 5, 11,

        8, 12, 9,
        9, 12, 6,
        12, 13, 6,
        13, 11, 6,

        4, 10, 8,
        8, 10, 12,
        10, 13, 12,
        10, 11, 13
    ];

    geometry.setAttribute('position', new THREE.BufferAttribute(vertices, 3));
    geometry.setIndex(indices);

    const flatGeometry = geometry.toNonIndexed();
    flatGeometry.computeVertexNormals();

    const concreteMaterial = new THREE.MeshStandardMaterial({
        color: 0x7d807d,
        roughness: 0.92,
        metalness: 0.05,
        flatShading: true
    });

    const wallMesh = new THREE.Mesh(flatGeometry, concreteMaterial);
    wallMesh.name = 'DamagedConcreteWall';
    wallMesh.castShadow = true;
    wallMesh.receiveShadow = true;

    return wallMesh;
}