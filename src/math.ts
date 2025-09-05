export function degToRad(deg: number) {
  return deg * Math.PI / 180;
}

export function rotateX([x, y, z, w]: number[], angle: number): number[] {
  const cos = Math.cos(angle), sin = Math.sin(angle);
  return [x, y * cos - z * sin, y * sin + z * cos, w];
}

export function rotateY([x, y, z, w]: number[], angle: number): number[] {
  const cos = Math.cos(angle), sin = Math.sin(angle);
  return [x * cos + z * sin, y, -x * sin + z * cos, w];
}

export function project([x, y, z]: number[], size: number) {
  const distance = 3;
  const zOffset = z + distance;
  const projectionScale = 400 / zOffset;
  return [x * projectionScale + size / 2, -y * projectionScale + size / 2];
}
