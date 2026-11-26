import * as THREE from 'three';

let cachedSoftwareGl: boolean | null = null;

export function detectSoftwareWebGL(): boolean {
  if (cachedSoftwareGl !== null) return cachedSoftwareGl;
  if (typeof document === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) {
      cachedSoftwareGl = true;
      return true;
    }
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    cachedSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    return cachedSoftwareGl;
  } catch {
    cachedSoftwareGl = true;
    return true;
  }
}

export function isWebGLAvailable(): boolean {
  if (typeof document === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return false;
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return true;
  } catch {
    return false;
  }
}

export function createCupBodyTexture(maxAnisotropy = 4): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  // Warm cream matte paper base
  const grad = ctx.createLinearGradient(0, 0, 0, 512);
  grad.addColorStop(0, '#F7EFE4');
  grad.addColorStop(0.5, '#EFE6DA');
  grad.addColorStop(1, '#E3D5C3');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 512);

  // Subtle organic paper grain
  ctx.fillStyle = 'rgba(61, 38, 28, 0.03)';
  for (let i = 0; i < 2400; i++) {
    const x = Math.random() * 1024;
    const y = Math.random() * 512;
    ctx.fillRect(x, y, 1.5, 1.5);
  }

  // Visible upper wall band above sleeve (pts[4]..pts[5] -> v ~ 0.5..0.625 -> y ~ 192..256)
  ctx.strokeStyle = '#C68642';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, 198);
  ctx.lineTo(1024, 198);
  ctx.moveTo(0, 250);
  ctx.lineTo(1024, 250);
  ctx.stroke();

  ctx.fillStyle = '#2B1D16';
  ctx.font = '700 15px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const rimLabel = 'NOTHING BEFORE COFFEE · GANDHINAGAR';
  ctx.fillText(rimLabel, 256, 224);
  ctx.fillText(rimLabel, 768, 224);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = maxAnisotropy;
  texture.wrapS = THREE.RepeatWrapping;
  return texture;
}

export function createCupSleeveTexture(maxAnisotropy = 4): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  // Deep roasted espresso sleeve
  ctx.fillStyle = '#1B110D';
  ctx.fillRect(0, 0, 1024, 512);

  // Fine vertical corrugated texture ribs
  for (let x = 0; x < 1024; x += 10) {
    ctx.fillStyle = x % 20 === 0 ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.22)';
    ctx.fillRect(x, 0, 4, 512);
  }

  // Gold foil border lines
  ctx.strokeStyle = '#C68642';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(0, 20);
  ctx.lineTo(1024, 20);
  ctx.moveTo(0, 492);
  ctx.lineTo(1024, 492);
  ctx.stroke();

  const drawCrest = (cx: number) => {
    ctx.save();
    ctx.translate(cx, 256);

    ctx.fillStyle = '#140C09';
    ctx.beginPath();
    ctx.arc(0, 0, 165, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#E5B869';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(0, 0, 165, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(198, 134, 66, 0.55)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, 0, 148, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = '#FAF6F0';
    ctx.font = '700 30px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('NOTHING', 0, -64);
    ctx.fillText('BEFORE COFFEE', 0, -26);

    ctx.strokeStyle = '#C68642';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-90, 4);
    ctx.lineTo(90, 4);
    ctx.stroke();

    ctx.fillStyle = '#E5B869';
    ctx.font = '700 20px sans-serif';
    ctx.fillText('KUDASAN · GANDHINAGAR', 0, 32);

    ctx.fillStyle = '#EFE6DA';
    ctx.font = '600 15px sans-serif';
    ctx.fillText('SIDDHRAJ Z SQUARE', 0, 62);

    ctx.fillStyle = '#C68642';
    ctx.font = '600 13px sans-serif';
    ctx.fillText('EST. 2017 · JAIPUR', 0, 90);
    ctx.restore();
  };

  // Front (x=256) & Back (x=768) crests visible straight on from camera
  drawCrest(256);
  drawCrest(768);

  // Side wordmarks at x=512 and seam x=0/1024 so every angle reads cleanly
  const drawSideWordmark = (cx: number) => {
    ctx.save();
    ctx.translate(cx, 256);
    ctx.fillStyle = '#E5B869';
    ctx.font = '700 18px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('NOTHING BEFORE', 0, -24);
    ctx.fillText('COFFEE', 0, 4);
    ctx.fillStyle = '#EFE6DA';
    ctx.font = '600 13px sans-serif';
    ctx.fillText('GANDHINAGAR', 0, 32);
    ctx.restore();
  };
  drawSideWordmark(512);
  drawSideWordmark(0);
  drawSideWordmark(1024);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = maxAnisotropy;
  texture.wrapS = THREE.RepeatWrapping;
  return texture;
}

export function createCremaTexture(maxAnisotropy = 4): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createRadialGradient(256, 256, 20, 256, 256, 256);
  grad.addColorStop(0, '#E9C496');
  grad.addColorStop(0.35, '#C68642');
  grad.addColorStop(0.75, '#7A4924');
  grad.addColorStop(1, '#2D170B');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);

  // Rosetta / swirl accents
  ctx.strokeStyle = 'rgba(250, 246, 240, 0.55)';
  ctx.lineWidth = 8;
  ctx.lineCap = 'round';
  for (let i = 0; i < 6; i++) {
    ctx.beginPath();
    ctx.arc(256, 256 - i * 18, 22 + i * 16, Math.PI * 0.15, Math.PI * 0.85);
    ctx.stroke();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = maxAnisotropy;
  return texture;
}

/**
 * Generates a realistic 3D roasted coffee bean BufferGeometry with natural
 * curved back and central crease along the flat side.
 */
export function createCoffeeBeanGeometry(): THREE.BufferGeometry {
  const geo = new THREE.SphereGeometry(0.14, 18, 14);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);

    // Elongate along Y, flatten along Z
    y *= 1.38;
    x *= 0.92;
    z *= 0.62;

    // Carve central crease along the front (+Z) face
    if (z > 0) {
      const crease = Math.exp(-Math.pow(x * 16, 2)) * (0.042 + 0.01 * Math.sin(y * 12));
      z -= crease;
    }

    pos.setXYZ(i, x, y, z);
  }
  geo.computeVertexNormals();
  return geo;
}
