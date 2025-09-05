// Cube
export function getCubeVertices(size = 1) {
  return [
    [-size,-size,-size,1], [size,-size,-size,1],
    [size,size,-size,1],   [-size,size,-size,1],
    [-size,-size,size,1],  [size,-size,size,1],
    [size,size,size,1],    [-size,size,size,1]
  ];
}
export function getCubeEdges() {
  return [
    [0,1],[1,2],[2,3],[3,0],
    [4,5],[5,6],[6,7],[7,4],
    [0,4],[1,5],[2,6],[3,7]
  ];
}
export function getCubeFaces() {
  return [
    [0,1,2,3],[4,5,6,7],
    [0,1,5,4],[3,2,6,7],
    [1,2,6,5],[0,3,7,4]
  ];
}

// Sphere
export function getSphereVertices(segments = 12, radius = 1) {
  let verts: number[][] = [];
  for (let lat = 0; lat <= segments; ++lat) {
    let theta = lat * Math.PI / segments;
    let sinTheta = Math.sin(theta);
    let cosTheta = Math.cos(theta);
    for (let lon = 0; lon <= segments; ++lon) {
      let phi = lon * 2 * Math.PI / segments;
      let x = Math.cos(phi) * sinTheta * radius;
      let y = cosTheta * radius;
      let z = Math.sin(phi) * sinTheta * radius;
      verts.push([x, y, z, 1]);
    }
  }
  return verts;
}
export function getSphereEdges(segments = 12) {
  let edges: number[][] = [];
  let vertsPerLat = segments + 1;
  for (let lat = 0; lat < segments; ++lat) {
    for (let lon = 0; lon < segments; ++lon) {
      let idx = lat * vertsPerLat + lon;
      edges.push([idx, idx + 1]);
      edges.push([idx, idx + vertsPerLat]);
    }
  }
  return edges;
}
export function getSphereFaces(segments = 12) {
  let faces: number[][] = [];
  let vertsPerLat = segments + 1;
  for (let lat = 0; lat < segments; ++lat) {
    for (let lon = 0; lon < segments; ++lon) {
      let a = lat * vertsPerLat + lon;
      let b = a + 1;
      let c = a + vertsPerLat;
      let d = c + 1;
      faces.push([a, b, d, c]);
    }
  }
  return faces;
}

// Prism
export function getPrismVertices(edges = 6, height = 1) {
  let verts: number[][] = [];
  for (let i = 0; i < edges; i++) {
    let angle = (2 * Math.PI * i) / edges;
    verts.push([Math.cos(angle), -height, Math.sin(angle), 1]);
  }
  for (let i = 0; i < edges; i++) {
    let angle = (2 * Math.PI * i) / edges;
    verts.push([Math.cos(angle), height, Math.sin(angle), 1]);
  }
  return verts;
}
export function getPrismEdges(edges = 6) {
  let edgeList: number[][] = [];
  for(let i = 0; i < edges; i++) edgeList.push([i, (i+1)%edges]);
  for(let i = 0; i < edges; i++) edgeList.push([i+edges, ((i+1)%edges)+edges]);
  for(let i = 0; i < edges; i++) edgeList.push([i, i+edges]);
  return edgeList;
}
export function getPrismFaces(edges = 6) {
  let faces: number[][] = [];
  let bottomFace: number[] = [];
  for(let i = 0; i < edges; i++) bottomFace.push(i);
  faces.push(bottomFace);
  let topFace: number[] = [];
  for(let i = edges; i < 2*edges; i++) topFace.push(i);
  faces.push(topFace);
  for(let i = 0; i < edges; i++) {
    let next = (i + 1) % edges;
    faces.push([i, next, next + edges, i + edges]);
  }
  return faces;
}
