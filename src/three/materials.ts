import * as THREE from 'three';

export const PALETTE = {
  ivoryBg: 0xfaf7ef,
  ivoryFloor: 0xefe8d8,
  ivoryWarm: 0xe6dcc8,
  navy: 0x142b4a,
  navyDeep: 0x0c1b30,
  emerald: 0x007f73,
  amber: 0xe9a23b,
  terracotta: 0xd66d40,
  charcoal: 0x202124,
  castIron: 0x28323f,
  steel: 0x7c8a99,
  chrome: 0xdce3ea,
  copper: 0xb86f43,
  cardboard: 0xc89a67,
  tape: 0xecd8b6,
  white: 0xffffff,
  alertRed: 0xc44536,
};

export function createFactoryFloorTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  // Warm polished industrial ivory concrete slab
  ctx.fillStyle = '#EFE8D8';
  ctx.fillRect(0, 0, 512, 512);

  // Subtle concrete micro-aggregate variation
  ctx.fillStyle = 'rgba(20, 43, 74, 0.025)';
  for (let i = 0; i < 650; i++) {
    const x = (i * 97) % 512;
    const y = (i * 53) % 512;
    ctx.fillRect(x, y, 2, 2);
  }

  // Expansion joint grid lines
  ctx.strokeStyle = 'rgba(20, 43, 74, 0.10)';
  ctx.lineWidth = 2;
  for (let p = 0; p <= 512; p += 128) {
    ctx.beginPath();
    ctx.moveTo(p, 0);
    ctx.lineTo(p, 512);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, p);
    ctx.lineTo(512, p);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(8, 8);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createConveyorBeltTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#202833';
  ctx.fillRect(0, 0, 256, 128);

  // Moulded transverse cleats
  ctx.fillStyle = '#2E3A4A';
  for (let x = 0; x < 256; x += 32) {
    ctx.fillRect(x, 0, 6, 128);
  }

  // Subtle emerald & amber chevron flow cues
  ctx.strokeStyle = '#E9A23B';
  ctx.lineWidth = 4;
  for (let x = 14; x < 256; x += 64) {
    ctx.beginPath();
    ctx.moveTo(x, 28);
    ctx.lineTo(x + 20, 64);
    ctx.lineTo(x, 100);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 1);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createPaletteMaterials() {
  return {
    navy: new THREE.MeshStandardMaterial({
      color: PALETTE.navy,
      roughness: 0.42,
      metalness: 0.18,
    }),
    navyMetal: new THREE.MeshStandardMaterial({
      color: PALETTE.navyDeep,
      roughness: 0.28,
      metalness: 0.68,
    }),
    castIron: new THREE.MeshStandardMaterial({
      color: PALETTE.castIron,
      roughness: 0.5,
      metalness: 0.62,
    }),
    emerald: new THREE.MeshStandardMaterial({
      color: PALETTE.emerald,
      roughness: 0.36,
      metalness: 0.15,
    }),
    emeraldEmissive: new THREE.MeshStandardMaterial({
      color: PALETTE.emerald,
      emissive: PALETTE.emerald,
      emissiveIntensity: 0.45,
      roughness: 0.3,
      metalness: 0.1,
    }),
    amber: new THREE.MeshStandardMaterial({
      color: PALETTE.amber,
      roughness: 0.32,
      metalness: 0.2,
    }),
    amberEmissive: new THREE.MeshStandardMaterial({
      color: PALETTE.amber,
      emissive: PALETTE.amber,
      emissiveIntensity: 0.5,
      roughness: 0.28,
      metalness: 0.12,
    }),
    terracotta: new THREE.MeshStandardMaterial({
      color: PALETTE.terracotta,
      roughness: 0.42,
      metalness: 0.1,
    }),
    terracottaEmissive: new THREE.MeshStandardMaterial({
      color: PALETTE.terracotta,
      emissive: PALETTE.terracotta,
      emissiveIntensity: 0.42,
      roughness: 0.35,
      metalness: 0.1,
    }),
    safetyVest: new THREE.MeshStandardMaterial({
      color: 0xe66828,
      roughness: 0.68,
      metalness: 0.04,
    }),
    safetyHelmet: new THREE.MeshStandardMaterial({
      color: PALETTE.amber,
      roughness: 0.25,
      metalness: 0.08,
    }),
    steel: new THREE.MeshStandardMaterial({
      color: PALETTE.steel,
      roughness: 0.34,
      metalness: 0.78,
    }),
    chrome: new THREE.MeshStandardMaterial({
      color: PALETTE.chrome,
      roughness: 0.14,
      metalness: 0.94,
    }),
    copper: new THREE.MeshStandardMaterial({
      color: PALETTE.copper,
      roughness: 0.28,
      metalness: 0.84,
    }),
    plasticBlack: new THREE.MeshStandardMaterial({
      color: 0x202124,
      roughness: 0.34,
      metalness: 0.05,
    }),
    plasticWhite: new THREE.MeshStandardMaterial({
      color: 0xf6f3ea,
      roughness: 0.36,
      metalness: 0.04,
    }),
    cardboard: new THREE.MeshStandardMaterial({
      color: PALETTE.cardboard,
      roughness: 0.86,
      metalness: 0.0,
    }),
    tape: new THREE.MeshStandardMaterial({
      color: PALETTE.tape,
      roughness: 0.48,
      metalness: 0.02,
    }),
    ivoryPanel: new THREE.MeshStandardMaterial({
      color: PALETTE.ivoryBg,
      roughness: 0.72,
      metalness: 0.04,
    }),
    warmBeige: new THREE.MeshStandardMaterial({
      color: PALETTE.ivoryWarm,
      roughness: 0.78,
      metalness: 0.04,
    }),
    safetyGlass: new THREE.MeshStandardMaterial({
      color: 0xd9ecea,
      roughness: 0.14,
      metalness: 0.12,
      transparent: true,
      opacity: 0.42,
      depthWrite: false,
    }),
    skin: new THREE.MeshStandardMaterial({
      color: 0xd59b75,
      roughness: 0.66,
      metalness: 0.02,
    }),
    wood: new THREE.MeshStandardMaterial({
      color: 0xb78859,
      roughness: 0.72,
      metalness: 0.04,
    }),
    redAlert: new THREE.MeshStandardMaterial({
      color: PALETTE.alertRed,
      emissive: PALETTE.alertRed,
      emissiveIntensity: 0.42,
      roughness: 0.36,
      metalness: 0.1,
    }),
  };
}

export type PaletteMaterials = ReturnType<typeof createPaletteMaterials>;

export function createScreenCanvasTexture(
  heading: string,
  lines: string[],
  accent: 'emerald' | 'amber' | 'terracotta' | 'navy' | 'red' = 'emerald'
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 320;
  const ctx = canvas.getContext('2d')!;

  const accentHex =
    accent === 'emerald'
      ? '#007F73'
      : accent === 'amber'
        ? '#E9A23B'
        : accent === 'terracotta'
          ? '#D66D40'
          : accent === 'red'
            ? '#C44536'
            : '#142B4A';

  ctx.fillStyle = '#FAF7EF';
  ctx.fillRect(0, 0, 512, 320);

  ctx.fillStyle = '#142B4A';
  ctx.fillRect(0, 0, 512, 72);

  ctx.fillStyle = accentHex;
  ctx.fillRect(0, 72, 512, 8);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 26px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(heading, 24, 46);

  lines.forEach((line, idx) => {
    ctx.fillStyle = idx === 0 ? '#142B4A' : '#202124';
    ctx.font =
      idx === 0
        ? 'bold 24px "Plus Jakarta Sans", sans-serif'
        : '600 20px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(line, 24, 134 + idx * 46);
  });

  ctx.strokeStyle = accentHex;
  ctx.lineWidth = 6;
  ctx.strokeRect(3, 3, 506, 314);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function loadImageTexture(
  src: string,
  maxAnisotropy = 4
): THREE.Texture {
  const loader = new THREE.TextureLoader();
  const tex = loader.load(src);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  return tex;
}
