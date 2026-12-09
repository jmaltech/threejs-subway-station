/* CSCI 4250 Project 4 Part 1 — Jamaal Abdi.
 *
 * AI Statement: I used OpenAI Codex to help develop a Three.js prototype
 * based on my subway-station concept. I selected the scene theme and
 * approved the proposed train-car and rock-mesh objects. AI assistance
 * included drafting the object geometry and scene framework, suggesting
 * an object split for discussion with my partner, adding comments and
 * example controls, and performing syntax and mesh-topology checks.
 *
 * Key requests (summarized): develop a small subway station with a train
 * that can move in a later stage; create the approved Part 1 objects;
 * explain the proposed object split for my partner to consider.
 *
 * Verification status: automated syntax and topology checks passed.
 * The browser display has not yet been verified in this session.
 * Student review, understanding, and verification are required before
 * submission. This draft does not assert those steps are complete.
 */
import * as THREE from 'three';

// Shared dimensions use arbitrary scene units; Y is up, X follows the track.
const material = (color, metalness = 0) => new THREE.MeshStandardMaterial({color, metalness, roughness: .5});

// Return one reusable composite object, with its origin at track level.
// Primitive types: BoxGeometry, CylinderGeometry, SphereGeometry.
export function createTrainCar() {
  const car = new THREE.Group();
  car.name = 'Jamaal_Composite_Train';
  const silver = material(0xa5b6c7, .6), blue = material(0x167aaf, .3);
  const dark = material(0x172637), glass = material(0x80c9dd, .4);
  const light = new THREE.MeshStandardMaterial({color:0xffe9b0,emissive:0xffc65b,emissiveIntensity:.7});
  function add(geometry, mat, x, y, z, name) {
    const part = new THREE.Mesh(geometry, mat);
    part.position.set(x,y,z); part.name=name; car.add(part); return part;
  }
  add(new THREE.BoxGeometry(10,2.6,3.1),silver,0,2.3,0,'body');
  add(new THREE.BoxGeometry(10.2,.28,3.25),dark,0,3.73,0,'roof');
  add(new THREE.BoxGeometry(9.3,.4,2.8),dark,0,.8,0,'undercarriage');
  for (const side of [-1,1]) {
    add(new THREE.BoxGeometry(9.9,.28,.045),blue,0,1.75,side*1.57,'blue stripe');
    for (const x of [-3.7,-2.2,2.2,3.7]) {
      add(new THREE.BoxGeometry(1.1,.9,.06),dark,x,2.8,side*1.58,'window frame');
      add(new THREE.BoxGeometry(.94,.73,.07),glass,x,2.8,side*1.62,'window');
    }
    for (const x of [-.48,.48]) {
      add(new THREE.BoxGeometry(.87,1.95,.06),blue,x,2.05,side*1.59,'sliding door');
      add(new THREE.BoxGeometry(.6,.75,.07),glass,x,2.55,side*1.63,'door window');
    }
    for (const x of [-3.2,3.2]) {
      const wheel=add(new THREE.CylinderGeometry(.52,.52,.28,20),dark,x,.54,side*1.35,'wheel');
      wheel.rotation.x=Math.PI/2;
    }
  }
  for (const end of [-1,1]) {
    add(new THREE.BoxGeometry(.06,.95,2),glass,end*5.04,2.75,0,'end windshield');
    for (const z of [-.98,.98]) {
      add(new THREE.SphereGeometry(.18,16,12),light,end*5.06,1.48,z,'headlight');
    }
    add(new THREE.BoxGeometry(.55,.2,.4),dark,end*5.2,.88,0,'coupler');
  }
  return car;
}

// Explicit vertex and face lists for an irregular, closed rock outcrop.
// Unlike an extrusion, the upper ring is neither a translated nor scaled
// copy of the lower ring. The asymmetric summit creates distinct planes.
export const rockVertices = [
  [-2.3,0,-1.2],[-.4,0,-1.9],[1.8,0,-1.1],[2.2,0,.7],
  [.5,0,1.7],[-1.8,0,1.3],
  [-1.6,1.8,-.9],[-.2,2.6,-1.1],[1.2,1.5,-.5],
  [1.4,1.9,.6],[.1,2.2,1.1],[-1.3,1.1,.7],[-.4,3.3,.2]
];
// Six lower sides, six summit faces, and a bottom: 13 polygonal faces.
// Each side is split into two planar triangles: 19 distinct planar faces
// including the bottom (four triangles), 22 rendered triangles in total.
export const rockFaces = [
  [0,1,7,6],[1,2,8,7],[2,3,9,8],[3,4,10,9],[4,5,11,10],[5,0,6,11],
  [6,7,12],[7,8,12],[8,9,12],[9,10,12],[10,11,12],[11,6,12],
  [5,4,3,2,1,0]
];

// Triangulate each convex face fan; orient every triangle outward using
// an interior reference point. Flat normals make the facets visible.
export function createRockMesh() {
  const positions=[], colors=[];
  const center=new THREE.Vector3(0,1,0);
  rockFaces.forEach((face,faceIndex)=>{
    for(let i=1;i<face.length-1;i++) {
      const points=[face[0],face[i],face[i+1]].map(j=>new THREE.Vector3(...rockVertices[j]));
      const normal=new THREE.Vector3().subVectors(points[1],points[0]).cross(new THREE.Vector3().subVectors(points[2],points[0]));
      const midpoint=points[0].clone().add(points[1]).add(points[2]).divideScalar(3);
      if(normal.dot(midpoint.sub(center))<0) [points[1],points[2]]=[points[2],points[1]];
      const color=new THREE.Color().setHSL(.08,.08,.31+(faceIndex%4)*.045);
      points.forEach(p=>{positions.push(p.x,p.y,p.z);colors.push(color.r,color.g,color.b)});
    }
  });
  const geometry=new THREE.BufferGeometry();
  geometry.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
  geometry.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
  geometry.computeVertexNormals();
  const mesh=new THREE.Mesh(geometry,new THREE.MeshStandardMaterial({vertexColors:true,flatShading:true,roughness:1}));
  mesh.name='Jamaal_Custom_Rock';
  return mesh;
}
