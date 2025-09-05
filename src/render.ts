import { rotateX, rotateY, project } from "./math";
import { getCubeVertices, getCubeEdges, getCubeFaces,
         getSphereVertices, getSphereEdges, getSphereFaces,
         getPrismVertices, getPrismEdges, getPrismFaces } from "./shapes";

let canvas: HTMLCanvasElement;
let ctx: CanvasRenderingContext2D;
let currentShape: 'cube'|'sphere'|'prism' = 'cube';
let edgeCount = 6;
let scale = 0.8;
let rotX = 0;
let rotY = 0;
const size = 300;
const faceColors = ['#b084cc', '#ff8da1', '#ffc2ba', '#d8b4fe', '#e0a199', '#9563bb'];
let wireframeMode = false;

export function initRenderer(c: HTMLCanvasElement) {
  canvas = c;
  ctx = canvas.getContext("2d")!;
  canvas.width = size;
  canvas.height = size;
}

export function setShape(shape: 'cube'|'sphere'|'prism') {
  currentShape = shape;
}
export function setEdgeCount(count: number) { edgeCount = count; }
export function setScale(s: number) { scale = s; }
export function rotate(dx: number, dy: number) {
  rotY += dx * 0.01;
  rotX += dy * 0.01;
}

function drawLine(p1: number[], p2: number[], color="#9563bb", width=2) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.beginPath();
  ctx.moveTo(p1[0], p1[1]);
  ctx.lineTo(p2[0], p2[1]);
  ctx.stroke();
}
function drawPolygon(points: number[][], fillColor: string, strokeColor="#9563bb") {
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for(let i=1;i<points.length;i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  ctx.fillStyle = fillColor;
  ctx.fill();
  ctx.strokeStyle = strokeColor;
  ctx.lineWidth = 1.5;
  ctx.stroke();
}
export function setWireframeMode(enabled: boolean) {
  wireframeMode = enabled;
}
function updateVolume(shape: 'cube' | 'sphere' | 'prism') {
  let volume = 0;

  if (shape === 'cube') {
    // Cube side length = scale * 2 (because vertices range from -scale to +scale)
    const side = scale * 2;
    volume = Math.pow(side, 3);
  } else if (shape === 'sphere') {
    // Sphere radius = scale
    const radius = scale;
    volume = (4 / 3) * Math.PI * Math.pow(radius, 3);
  } else if (shape === 'prism') {
    // Prism: base = regular polygon, height = 2*scale
    const edges = edgeCount;
    const radius = 1 * scale;   // circumradius
    const height = 2 * scale;

    // Area of regular polygon (with circumradius R)
    const baseArea = 0.5 * edges * radius * radius * Math.sin((2 * Math.PI) / edges);
    volume = baseArea * height;
  }

  const volumeElement = document.getElementById("volumeValue");
  if (volumeElement) {
    volumeElement.textContent = volume.toFixed(2);
  }
}


export function render() {
  ctx.clearRect(0,0,size,size);
  ctx.lineJoin='round'; ctx.lineCap='round';

  let vertices: number[][]; let edges: number[][]; let faces: number[][];

  if(currentShape==='cube') {
    vertices = getCubeVertices(0.8*scale);
    edges = getCubeEdges();
    faces = getCubeFaces();
  } else if(currentShape==='sphere') {
    vertices = getSphereVertices(edgeCount,0.8*scale);
    edges = getSphereEdges(edgeCount);
    faces = getSphereFaces(edgeCount);
  } else {
    vertices = getPrismVertices(edgeCount,0.8*scale);
    edges = getPrismEdges(edgeCount);
    faces = getPrismFaces(edgeCount);
  }

  const rotated = vertices.map(v=>rotateY(rotateX(v,rotX),rotY));
  const projected = rotated.map(v=>project(v,size));

   if (!wireframeMode) {
    // draw filled faces
    faces.forEach((face, i) => {
      const facePoints = face.map(idx => projected[idx]);
      drawPolygon(facePoints, faceColors[i % faceColors.length] + "cc", "#b084cc");
    });
  }
 // draw edges (always in both modes)
  edges.forEach(([i1, i2]) => {
    drawLine(projected[i1], projected[i2], "#7c4d96", 2.0);
  });

updateVolume(currentShape);
  
}
