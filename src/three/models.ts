import * as THREE from 'three';
import {
  PaletteMaterials,
  createConveyorBeltTexture,
  createScreenCanvasTexture,
  loadImageTexture,
} from './materials';

export interface AnimatedWorker {
  group: THREE.Group;
  leftShoulder: THREE.Group;
  leftElbow: THREE.Group;
  rightShoulder: THREE.Group;
  rightElbow: THREE.Group;
  headGroup: THREE.Group;
  torsoGroup: THREE.Group;
  leftHip: THREE.Group;
  rightHip: THREE.Group;
}

export function createFactoryWorker(
  mats: PaletteMaterials,
  options?: {
    helmet?: boolean;
    seated?: boolean;
    vestVariant?: 'terracotta' | 'emerald' | 'amber';
    prop?: 'tablet' | 'clipboard' | 'caliper' | 'none';
  }
): AnimatedWorker {
  const helmet = options?.helmet ?? true;
  const seated = options?.seated ?? false;
  const vestMat =
    options?.vestVariant === 'emerald'
      ? mats.emerald
      : options?.vestVariant === 'amber'
        ? mats.amber
        : mats.safetyVest;
  const prop = options?.prop ?? 'none';

  const group = new THREE.Group();

  // Articulated Legs (Hip -> Thigh -> Knee Guard -> Shin -> Steel-Toe Boot)
  const makeLeg = (side: -1 | 1) => {
    const hip = new THREE.Group();
    hip.position.set(side * 0.13, seated ? 0.56 : 0.78, 0);

    const thigh = new THREE.Mesh(
      new THREE.CylinderGeometry(0.088, 0.072, 0.36, 12),
      mats.navy
    );
    thigh.position.y = -0.18;
    thigh.castShadow = true;
    hip.add(thigh);

    const kneePad = new THREE.Mesh(
      new THREE.BoxGeometry(0.13, 0.09, 0.09),
      mats.castIron
    );
    kneePad.position.set(0, -0.37, 0.04);
    hip.add(kneePad);

    const shinGroup = new THREE.Group();
    shinGroup.position.set(0, -0.37, 0);
    if (seated) {
      hip.rotation.x = -Math.PI / 2.2;
      shinGroup.rotation.x = Math.PI / 2.2;
    }

    const shin = new THREE.Mesh(
      new THREE.CylinderGeometry(0.072, 0.058, 0.35, 12),
      mats.navy
    );
    shin.position.y = -0.175;
    shin.castShadow = true;
    shinGroup.add(shin);

    const bootUpper = new THREE.Mesh(
      new THREE.BoxGeometry(0.145, 0.1, 0.23),
      mats.plasticBlack
    );
    bootUpper.position.set(0, -0.35, 0.04);
    bootUpper.castShadow = true;

    const bootToe = new THREE.Mesh(
      new THREE.CylinderGeometry(0.068, 0.072, 0.07, 10),
      mats.castIron
    );
    bootToe.position.set(0, -0.365, 0.12);
    shinGroup.add(bootUpper, bootToe);

    hip.add(shinGroup);
    return hip;
  };

  const leftHip = makeLeg(-1);
  const rightHip = makeLeg(1);
  group.add(leftHip, rightHip);

  // Pelvis & Utility Tool Belt
  const pelvis = new THREE.Mesh(
    new THREE.CylinderGeometry(0.21, 0.19, 0.16, 14),
    mats.navy
  );
  pelvis.position.y = seated ? 0.58 : 0.78;
  pelvis.castShadow = true;
  group.add(pelvis);

  const belt = new THREE.Mesh(
    new THREE.CylinderGeometry(0.222, 0.222, 0.065, 16),
    mats.castIron
  );
  belt.position.y = seated ? 0.65 : 0.85;
  const buckle = new THREE.Mesh(
    new THREE.BoxGeometry(0.08, 0.06, 0.03),
    mats.amber
  );
  buckle.position.set(0, seated ? 0.65 : 0.85, 0.215);
  group.add(belt, buckle);

  // Tapered Ergonomic Torso + Multi-Layer Safety Vest
  const torsoGroup = new THREE.Group();
  torsoGroup.position.set(0, seated ? 0.67 : 0.87, 0);

  const chest = new THREE.Mesh(
    new THREE.CylinderGeometry(0.24, 0.2, 0.48, 14),
    mats.navy
  );
  chest.scale.set(1.06, 1, 0.68);
  chest.position.y = 0.25;
  chest.castShadow = true;
  torsoGroup.add(chest);

  const vest = new THREE.Mesh(
    new THREE.CylinderGeometry(0.255, 0.215, 0.4, 14),
    vestMat
  );
  vest.scale.set(1.08, 1, 0.72);
  vest.position.y = 0.24;
  vest.castShadow = true;
  torsoGroup.add(vest);

  // Dual Reflective Safety Strips
  [0.14, 0.3].forEach((sy) => {
    const strip = new THREE.Mesh(
      new THREE.CylinderGeometry(0.26, 0.245, 0.038, 14),
      mats.chrome
    );
    strip.scale.set(1.09, 1, 0.74);
    strip.position.y = sy;
    torsoGroup.add(strip);
  });

  // Collar + Neck + Sculpted Head + Wraparound Safety Goggles + Hard Hat
  const collar = new THREE.Mesh(
    new THREE.CylinderGeometry(0.11, 0.13, 0.07, 12),
    mats.navy
  );
  collar.position.y = 0.51;
  torsoGroup.add(collar);

  const headGroup = new THREE.Group();
  headGroup.position.set(0, 0.54, 0);

  const neck = new THREE.Mesh(
    new THREE.CylinderGeometry(0.068, 0.075, 0.09, 12),
    mats.skin
  );
  neck.position.y = 0.04;
  headGroup.add(neck);

  const cranium = new THREE.Mesh(
    new THREE.SphereGeometry(0.148, 18, 14),
    mats.skin
  );
  cranium.scale.set(0.92, 1.08, 0.98);
  cranium.position.y = 0.18;
  cranium.castShadow = true;
  headGroup.add(cranium);

  // Safety Goggles / Visor
  const goggles = new THREE.Mesh(
    new THREE.BoxGeometry(0.22, 0.058, 0.08),
    mats.safetyGlass
  );
  goggles.position.set(0, 0.2, 0.125);
  const goggleFrame = new THREE.Mesh(
    new THREE.BoxGeometry(0.23, 0.07, 0.035),
    mats.castIron
  );
  goggleFrame.position.set(0, 0.2, 0.11);
  headGroup.add(goggleFrame, goggles);

  if (helmet) {
    const shell = new THREE.Mesh(
      new THREE.SphereGeometry(0.168, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.56),
      mats.safetyHelmet
    );
    shell.position.y = 0.22;
    shell.castShadow = true;
    const ridge = new THREE.Mesh(
      new THREE.BoxGeometry(0.045, 0.05, 0.28),
      mats.amber
    );
    ridge.position.set(0, 0.37, 0);
    const brim = new THREE.Mesh(
      new THREE.CylinderGeometry(0.175, 0.195, 0.024, 18),
      mats.safetyHelmet
    );
    brim.position.set(0, 0.22, 0.035);
    headGroup.add(shell, ridge, brim);
  } else {
    const hair = new THREE.Mesh(
      new THREE.SphereGeometry(0.155, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.54),
      mats.plasticBlack
    );
    hair.position.y = 0.2;
    headGroup.add(hair);
  }

  torsoGroup.add(headGroup);

  // Articulated 2-Segment Arms (Shoulder -> Upper Arm -> Elbow -> Forearm -> Glove)
  const makeArm = (side: -1 | 1) => {
    const shoulder = new THREE.Group();
    shoulder.position.set(side * 0.29, 0.45, 0);

    const shoulderJoint = new THREE.Mesh(
      new THREE.SphereGeometry(0.068, 10, 10),
      mats.navy
    );
    shoulder.add(shoulderJoint);

    const upperArm = new THREE.Mesh(
      new THREE.CylinderGeometry(0.06, 0.052, 0.25, 10),
      mats.navy
    );
    upperArm.position.y = -0.125;
    upperArm.castShadow = true;
    shoulder.add(upperArm);

    const elbow = new THREE.Group();
    elbow.position.set(0, -0.25, 0);

    const elbowJoint = new THREE.Mesh(
      new THREE.SphereGeometry(0.05, 10, 10),
      mats.navy
    );
    elbow.add(elbowJoint);

    const forearm = new THREE.Mesh(
      new THREE.CylinderGeometry(0.05, 0.042, 0.23, 10),
      mats.skin
    );
    forearm.position.y = -0.115;
    forearm.castShadow = true;
    elbow.add(forearm);

    const glove = new THREE.Mesh(
      new THREE.BoxGeometry(0.075, 0.095, 0.065),
      mats.castIron
    );
    glove.position.y = -0.25;
    elbow.add(glove);

    shoulder.add(elbow);
    return { shoulder, elbow };
  };

  const left = makeArm(-1);
  const right = makeArm(1);
  torsoGroup.add(left.shoulder, right.shoulder);

  // Optional Industrial Handheld Prop
  if (prop === 'tablet') {
    const tablet = new THREE.Mesh(
      new THREE.BoxGeometry(0.28, 0.025, 0.2),
      mats.navyMetal
    );
    tablet.position.set(0, -0.26, 0.08);
    const screen = new THREE.Mesh(
      new THREE.PlaneGeometry(0.24, 0.16),
      mats.emeraldEmissive
    );
    screen.rotation.x = -Math.PI / 2;
    screen.position.set(0, -0.245, 0.08);
    right.elbow.add(tablet, screen);
    right.shoulder.rotation.x = -0.55;
    right.elbow.rotation.x = -0.75;
  } else if (prop === 'clipboard') {
    const board = new THREE.Mesh(
      new THREE.BoxGeometry(0.22, 0.02, 0.28),
      mats.wood
    );
    board.position.set(0, -0.25, 0.08);
    const sheet = new THREE.Mesh(
      new THREE.BoxGeometry(0.18, 0.024, 0.22),
      mats.ivoryPanel
    );
    sheet.position.set(0, -0.247, 0.08);
    left.elbow.add(board, sheet);
    left.shoulder.rotation.x = -0.45;
    left.elbow.rotation.x = -0.8;
  } else if (prop === 'caliper') {
    const bar = new THREE.Mesh(
      new THREE.BoxGeometry(0.26, 0.025, 0.04),
      mats.chrome
    );
    bar.position.set(0, -0.25, 0.06);
    right.elbow.add(bar);
  }

  group.add(torsoGroup);

  return {
    group,
    leftShoulder: left.shoulder,
    leftElbow: left.elbow,
    rightShoulder: right.shoulder,
    rightElbow: right.elbow,
    headGroup,
    torsoGroup,
    leftHip,
    rightHip,
  };
}

export interface AnimatedMoulder {
  group: THREE.Group;
  movingPlaten: THREE.Mesh;
  safetyDoor: THREE.Group;
  robotShoulder: THREE.Group;
  robotForearm: THREE.Group;
  beacon: THREE.Mesh;
}

export function createInjectionMoulder(mats: PaletteMaterials): AnimatedMoulder {
  const group = new THREE.Group();

  // Stepped Heavy Cast-Iron Machine Base + Vibration Levelling Feet
  [-1.45, 0, 1.45].forEach((fx) => {
    [-0.55, 0.55].forEach((fz) => {
      const foot = new THREE.Mesh(
        new THREE.CylinderGeometry(0.09, 0.11, 0.08, 12),
        mats.castIron
      );
      foot.position.set(fx, 0.04, fz);
      group.add(foot);
    });
  });

  const lowerBed = new THREE.Mesh(
    new THREE.BoxGeometry(3.5, 0.56, 1.38),
    mats.navy
  );
  lowerBed.position.y = 0.36;
  lowerBed.castShadow = true;
  lowerBed.receiveShadow = true;
  group.add(lowerBed);

  const bedRim = new THREE.Mesh(
    new THREE.BoxGeometry(3.56, 0.09, 1.44),
    mats.castIron
  );
  bedRim.position.y = 0.66;
  group.add(bedRim);

  // Left Injection Barrel & Ceramic Heater Bands
  const sledBase = new THREE.Mesh(
    new THREE.BoxGeometry(1.25, 0.72, 1.18),
    mats.ivoryPanel
  );
  sledBase.position.set(-1.05, 1.06, 0);
  sledBase.castShadow = true;
  group.add(sledBase);

  const barrel = new THREE.Mesh(
    new THREE.CylinderGeometry(0.14, 0.14, 0.92, 16),
    mats.steel
  );
  barrel.rotation.z = Math.PI / 2;
  barrel.position.set(-0.62, 1.24, 0);
  barrel.castShadow = true;
  group.add(barrel);

  [-0.92, -0.68, -0.44].forEach((bx) => {
    const heaterBand = new THREE.Mesh(
      new THREE.CylinderGeometry(0.165, 0.165, 0.1, 16),
      mats.copper
    );
    heaterBand.rotation.z = Math.PI / 2;
    heaterBand.position.set(bx, 1.24, 0);
    group.add(heaterBand);
  });

  // Stepped Stainless Resin Hopper with Translucent Sight-Glass & Pellets
  const hopperThroat = new THREE.Mesh(
    new THREE.CylinderGeometry(0.15, 0.13, 0.25, 14),
    mats.chrome
  );
  hopperThroat.position.set(-0.98, 1.56, 0);
  const hopperBody = new THREE.Mesh(
    new THREE.CylinderGeometry(0.42, 0.15, 0.56, 18),
    mats.chrome
  );
  hopperBody.position.set(-0.98, 1.96, 0);
  hopperBody.castShadow = true;
  const pelletHeap = new THREE.Mesh(
    new THREE.SphereGeometry(0.32, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.5),
    mats.emerald
  );
  pelletHeap.position.set(-0.98, 2.15, 0);
  const hopperRim = new THREE.Mesh(
    new THREE.TorusGeometry(0.42, 0.03, 10, 20),
    mats.navy
  );
  hopperRim.rotation.x = Math.PI / 2;
  hopperRim.position.set(-0.98, 2.24, 0);
  group.add(hopperThroat, hopperBody, pelletHeap, hopperRim);

  // Hydraulic Cooling Manifold Tubes (Emerald & Copper)
  const pipeCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-1.4, 0.8, 0.62),
    new THREE.Vector3(-0.3, 0.8, 0.62),
    new THREE.Vector3(0.45, 0.92, 0.62),
    new THREE.Vector3(1.25, 0.92, 0.55),
  ]);
  const manifold = new THREE.Mesh(
    new THREE.TubeGeometry(pipeCurve, 24, 0.035, 8, false),
    mats.emerald
  );
  group.add(manifold);

  // Right Fixed Clamping Platen + Hydraulic Ram Cylinder
  const fixedClamp = new THREE.Mesh(
    new THREE.BoxGeometry(0.55, 1.18, 1.24),
    mats.navy
  );
  fixedClamp.position.set(1.25, 1.29, 0);
  fixedClamp.castShadow = true;
  group.add(fixedClamp);

  const ramBarrel = new THREE.Mesh(
    new THREE.CylinderGeometry(0.2, 0.2, 0.42, 16),
    mats.castIron
  );
  ramBarrel.rotation.z = Math.PI / 2;
  ramBarrel.position.set(1.62, 1.29, 0);
  group.add(ramBarrel);

  // 4 Precision Chrome Tie-Bars + Locknuts
  const barGeo = new THREE.CylinderGeometry(0.038, 0.038, 1.78, 10);
  barGeo.rotateZ(Math.PI / 2);
  [
    [0.95, 0.46],
    [0.95, -0.46],
    [1.64, 0.46],
    [1.64, -0.46],
  ].forEach(([y, z]) => {
    const bar = new THREE.Mesh(barGeo, mats.chrome);
    bar.position.set(0.35, y, z);
    const nut = new THREE.Mesh(
      new THREE.CylinderGeometry(0.065, 0.065, 0.07, 6),
      mats.steel
    );
    nut.rotation.z = Math.PI / 2;
    nut.position.set(1.56, y, z);
    group.add(bar, nut);
  });

  // Animated Moving Mould Platen
  const movingPlaten = new THREE.Mesh(
    new THREE.BoxGeometry(0.42, 0.94, 0.94),
    mats.terracotta
  );
  movingPlaten.position.set(0.32, 1.28, 0);
  movingPlaten.castShadow = true;
  group.add(movingPlaten);

  // Safety Interlock Sliding Door with Polycarbonate Window
  const safetyDoor = new THREE.Group();
  safetyDoor.position.set(0.35, 1.28, 0.61);
  const doorFrameTop = new THREE.Mesh(
    new THREE.BoxGeometry(1.42, 0.1, 0.06),
    mats.amber
  );
  doorFrameTop.position.y = 0.5;
  const doorFrameBot = new THREE.Mesh(
    new THREE.BoxGeometry(1.42, 0.1, 0.06),
    mats.amber
  );
  doorFrameBot.position.y = -0.5;
  const doorGlass = new THREE.Mesh(
    new THREE.BoxGeometry(1.36, 0.9, 0.025),
    mats.safetyGlass
  );
  safetyDoor.add(doorFrameTop, doorFrameBot, doorGlass);
  group.add(safetyDoor);

  // Articulated Overhead Robotic Sprue-Picker Arm
  const robotMast = new THREE.Mesh(
    new THREE.BoxGeometry(0.24, 0.65, 0.24),
    mats.navyMetal
  );
  robotMast.position.set(0.95, 2.15, -0.32);
  group.add(robotMast);

  const robotShoulder = new THREE.Group();
  robotShoulder.position.set(0.95, 2.45, -0.32);
  const shoulderServo = new THREE.Mesh(
    new THREE.CylinderGeometry(0.11, 0.11, 0.22, 14),
    mats.amber
  );
  shoulderServo.rotation.x = Math.PI / 2;
  const upperArm = new THREE.Mesh(
    new THREE.BoxGeometry(0.14, 0.65, 0.14),
    mats.chrome
  );
  upperArm.position.set(0, 0.32, 0);
  robotShoulder.add(shoulderServo, upperArm);

  const robotForearm = new THREE.Group();
  robotForearm.position.set(0, 0.64, 0);
  const elbowJoint = new THREE.Mesh(
    new THREE.SphereGeometry(0.09, 12, 12),
    mats.terracotta
  );
  const lowerArm = new THREE.Mesh(
    new THREE.BoxGeometry(0.1, 0.58, 0.1),
    mats.steel
  );
  lowerArm.position.set(-0.24, -0.18, 0.22);
  lowerArm.rotation.z = 0.7;
  lowerArm.rotation.x = 0.45;
  const gripper = new THREE.Mesh(
    new THREE.BoxGeometry(0.16, 0.08, 0.16),
    mats.emerald
  );
  gripper.position.set(-0.46, -0.4, 0.42);
  robotForearm.add(elbowJoint, lowerArm, gripper);
  robotShoulder.add(robotForearm);
  group.add(robotShoulder);

  // HMI Operator Touch Console
  const hmiTex = createScreenCanvasTexture(
    'MOULDING LINE',
    ['Cycle Active · Precision Mould', 'Consistent Batch Specs'],
    'emerald'
  );
  const hmiBox = new THREE.Mesh(
    new THREE.BoxGeometry(0.68, 0.46, 0.1),
    mats.navyMetal
  );
  hmiBox.position.set(-1.12, 1.25, 0.63);
  const hmiFace = new THREE.Mesh(
    new THREE.PlaneGeometry(0.6, 0.38),
    new THREE.MeshBasicMaterial({ map: hmiTex })
  );
  hmiFace.position.set(-1.12, 1.25, 0.685);
  group.add(hmiBox, hmiFace);

  // 3-Tier Stack Beacon Light
  const stalk = new THREE.Mesh(
    new THREE.CylinderGeometry(0.03, 0.03, 0.45, 10),
    mats.steel
  );
  stalk.position.set(1.38, 2.08, 0.42);
  const beacon = new THREE.Mesh(
    new THREE.CylinderGeometry(0.08, 0.08, 0.2, 14),
    mats.emeraldEmissive
  );
  beacon.position.set(1.38, 2.38, 0.42);
  group.add(stalk, beacon);

  return { group, movingPlaten, safetyDoor, robotShoulder, robotForearm, beacon };
}

export interface AnimatedConveyor {
  group: THREE.Group;
  beltTexture: THREE.CanvasTexture;
  rollers: THREE.Mesh[];
}

export function createConveyorBelt(
  mats: PaletteMaterials,
  length = 6,
  width = 0.95,
  withGantry = true
): AnimatedConveyor {
  const group = new THREE.Group();
  const beltTexture = createConveyorBeltTexture();
  beltTexture.repeat.set(Math.max(2, Math.round(length * 0.9)), 1);

  const beltMat = new THREE.MeshStandardMaterial({
    map: beltTexture,
    roughness: 0.72,
    metalness: 0.1,
  });

  const deck = new THREE.Mesh(new THREE.BoxGeometry(length, 0.12, width), beltMat);
  deck.position.y = 0.76;
  deck.receiveShadow = true;
  deck.castShadow = true;
  group.add(deck);

  // C-Channel Steel Rails & Gusset Brackets
  const railGeo = new THREE.BoxGeometry(length, 0.18, 0.065);
  const frontRail = new THREE.Mesh(railGeo, mats.navy);
  frontRail.position.set(0, 0.79, width / 2 + 0.035);
  const backRail = new THREE.Mesh(railGeo, mats.navy);
  backRail.position.set(0, 0.79, -width / 2 - 0.035);
  group.add(frontRail, backRail);

  const rollers: THREE.Mesh[] = [];
  const rollerGeo = new THREE.CylinderGeometry(0.08, 0.08, width + 0.08, 14);
  rollerGeo.rotateX(Math.PI / 2);
  [-length / 2, length / 2].forEach((x) => {
    const roller = new THREE.Mesh(rollerGeo, mats.chrome);
    roller.position.set(x, 0.76, 0);
    group.add(roller);
    rollers.push(roller);
  });

  // H-Frame Industrial Support Stands with Floor Footpads
  const legGeo = new THREE.BoxGeometry(0.09, 0.72, 0.09);
  const crossGeo = new THREE.BoxGeometry(0.07, 0.07, width);
  const padGeo = new THREE.CylinderGeometry(0.08, 0.09, 0.04, 10);
  const legCount = Math.max(2, Math.floor(length / 2.2) + 1);
  for (let i = 0; i < legCount; i++) {
    const lx =
      -length / 2 + 0.4 + (i * (length - 0.8)) / Math.max(1, legCount - 1);
    const cross = new THREE.Mesh(crossGeo, mats.steel);
    cross.position.set(lx, 0.34, 0);
    group.add(cross);
    [-width / 2, width / 2].forEach((lz) => {
      const leg = new THREE.Mesh(legGeo, mats.castIron);
      leg.position.set(lx, 0.38, lz);
      leg.castShadow = true;
      const pad = new THREE.Mesh(padGeo, mats.amber);
      pad.position.set(lx, 0.02, lz);
      group.add(leg, pad);
    });
  }

  // Optional Overhead Optical Quality Inspection Gantry
  if (withGantry) {
    const gantry = new THREE.Group();
    gantry.position.set(length * 0.12, 0, 0);
    [-width / 2 - 0.08, width / 2 + 0.08].forEach((pz) => {
      const post = new THREE.Mesh(
        new THREE.BoxGeometry(0.09, 0.88, 0.09),
        mats.steel
      );
      post.position.set(0, 1.2, pz);
      gantry.add(post);
    });
    const beam = new THREE.Mesh(
      new THREE.BoxGeometry(0.28, 0.12, width + 0.28),
      mats.navy
    );
    beam.position.set(0, 1.66, 0);
    const ledStrip = new THREE.Mesh(
      new THREE.BoxGeometry(0.14, 0.04, width * 0.85),
      mats.emeraldEmissive
    );
    ledStrip.position.set(0, 1.58, 0);
    gantry.add(beam, ledStrip);
    group.add(gantry);
  }

  return { group, beltTexture, rollers };
}

export function createCartonBox(
  mats: PaletteMaterials,
  scale = 1
): THREE.Group {
  const g = new THREE.Group();
  const box = new THREE.Mesh(
    new THREE.BoxGeometry(0.58, 0.44, 0.46),
    mats.cardboard
  );
  box.position.y = 0.22;
  box.castShadow = true;
  box.receiveShadow = true;

  const tape = new THREE.Mesh(
    new THREE.BoxGeometry(0.59, 0.018, 0.095),
    mats.tape
  );
  tape.position.y = 0.442;

  const shippingLabel = new THREE.Mesh(
    new THREE.BoxGeometry(0.24, 0.14, 0.012),
    mats.ivoryPanel
  );
  shippingLabel.position.set(0, 0.24, 0.233);

  const brandStripe = new THREE.Mesh(
    new THREE.BoxGeometry(0.24, 0.038, 0.014),
    mats.terracotta
  );
  brandStripe.position.set(0, 0.29, 0.234);

  g.add(box, tape, shippingLabel, brandStripe);
  g.scale.setScalar(scale);
  return g;
}

export function createPalletRackBay(mats: PaletteMaterials): THREE.Group {
  const g = new THREE.Group();

  // 4 Steel Uprights
  [-1.15, 1.15].forEach((x) => {
    [-0.55, 0.55].forEach((z) => {
      const upright = new THREE.Mesh(
        new THREE.BoxGeometry(0.09, 2.75, 0.09),
        mats.navy
      );
      upright.position.set(x, 1.375, z);
      upright.castShadow = true;
      g.add(upright);
    });
  });

  // 2 Beam Tiers (Terracotta Industrial Racking Beams)
  [0.18, 1.38, 2.52].forEach((by, tierIdx) => {
    [-0.55, 0.55].forEach((z) => {
      const beam = new THREE.Mesh(
        new THREE.BoxGeometry(2.38, 0.09, 0.06),
        mats.terracotta
      );
      beam.position.set(0, by, z);
      g.add(beam);
    });
    if (tierIdx < 2) {
      const pallet = new THREE.Mesh(
        new THREE.BoxGeometry(2.15, 0.1, 1.05),
        mats.wood
      );
      pallet.position.set(0, by + 0.09, 0);
      pallet.receiveShadow = true;
      g.add(pallet);

      [-0.65, 0, 0.65].forEach((cx, ci) => {
        const carton = createCartonBox(mats, 0.92);
        carton.position.set(cx, by + 0.14, 0);
        g.add(carton);
        if ((tierIdx + ci) % 2 === 0) {
          const topBox = createCartonBox(mats, 0.86);
          topBox.position.set(cx, by + 0.55, 0);
          g.add(topBox);
        }
      });
    }
  });

  return g;
}

export function createPalletStacker(mats: PaletteMaterials): THREE.Group {
  const g = new THREE.Group();

  const chassis = new THREE.Mesh(
    new THREE.BoxGeometry(0.9, 0.55, 1.05),
    mats.amber
  );
  chassis.position.set(0, 0.36, -0.2);
  chassis.castShadow = true;

  const mast = new THREE.Mesh(
    new THREE.BoxGeometry(0.7, 1.75, 0.12),
    mats.navyMetal
  );
  mast.position.set(0, 0.95, 0.38);
  mast.castShadow = true;

  [-0.22, 0.22].forEach((fx) => {
    const fork = new THREE.Mesh(
      new THREE.BoxGeometry(0.11, 0.05, 0.92),
      mats.steel
    );
    fork.position.set(fx, 0.14, 0.86);
    g.add(fork);

    const wheel = new THREE.Mesh(
      new THREE.CylinderGeometry(0.14, 0.14, 0.09, 14),
      mats.plasticBlack
    );
    wheel.rotation.z = Math.PI / 2;
    wheel.position.set(fx * 1.9, 0.14, -0.4);
    g.add(wheel);
  });

  const pallet = new THREE.Mesh(
    new THREE.BoxGeometry(0.85, 0.09, 0.85),
    mats.wood
  );
  pallet.position.set(0, 0.21, 0.9);
  const cargo = createCartonBox(mats, 1.05);
  cargo.position.set(0, 0.26, 0.9);

  g.add(chassis, mast, pallet, cargo);
  return g;
}

export function createFactoryArchitecture(
  mats: PaletteMaterials,
  spanWidth = 14
): THREE.Group {
  const g = new THREE.Group();

  // Back Structural Columns & Roof Truss Span (frames scene with industrial depth)
  const colPositions = [-spanWidth / 2, -spanWidth / 6, spanWidth / 6, spanWidth / 2];
  colPositions.forEach((x) => {
    const col = new THREE.Mesh(
      new THREE.BoxGeometry(0.24, 5.4, 0.24),
      mats.steel
    );
    col.position.set(x, 2.7, -4.8);
    col.receiveShadow = true;
    g.add(col);
  });

  // Overhead Cross-Truss Girder
  const girder = new THREE.Mesh(
    new THREE.BoxGeometry(spanWidth + 0.6, 0.26, 0.28),
    mats.navy
  );
  girder.position.set(0, 5.3, -4.8);
  g.add(girder);

  // Subtle Floor Safety Lane Stripes (offset Y = 0.02 to prevent Z-fighting)
  [-3.1, 3.1].forEach((z) => {
    const lane = new THREE.Mesh(
      new THREE.BoxGeometry(spanWidth, 0.02, 0.11),
      mats.amber
    );
    lane.position.set(0, 0.02, z);
    lane.receiveShadow = true;
    g.add(lane);
  });

  return g;
}

export type HardwareKind = 'leg' | 'bracket' | 'clip' | 'grommet' | 'plug';

export function createHardwareFitting(
  kind: HardwareKind,
  mats: PaletteMaterials
): THREE.Group {
  const g = new THREE.Group();

  if (kind === 'leg') {
    const profile = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.15, 0.0),
      new THREE.Vector2(0.15, 0.045),
      new THREE.Vector2(0.095, 0.075),
      new THREE.Vector2(0.07, 0.14),
      new THREE.Vector2(0.085, 0.18),
      new THREE.Vector2(0.065, 0.27),
      new THREE.Vector2(0.125, 0.285),
      new THREE.Vector2(0.125, 0.31),
      new THREE.Vector2(0.0, 0.31),
    ];
    const lathe = new THREE.Mesh(
      new THREE.LatheGeometry(profile, 22),
      mats.plasticBlack
    );
    const hexCollar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.1, 0.1, 0.045, 6),
      mats.amber
    );
    hexCollar.position.y = 0.16;
    g.add(lathe, hexCollar);
  } else if (kind === 'bracket') {
    const shape = new THREE.Shape();
    shape.moveTo(0, 0);
    shape.lineTo(0.24, 0);
    shape.lineTo(0.24, 0.065);
    shape.lineTo(0.065, 0.065);
    shape.lineTo(0.065, 0.24);
    shape.lineTo(0, 0.24);
    shape.closePath();

    const extrude = new THREE.Mesh(
      new THREE.ExtrudeGeometry(shape, {
        depth: 0.2,
        bevelEnabled: true,
        bevelThickness: 0.012,
        bevelSize: 0.012,
        bevelSegments: 2,
      }),
      mats.plasticWhite
    );
    extrude.position.set(-0.1, 0.01, -0.1);
    const gusset = new THREE.Mesh(
      new THREE.BoxGeometry(0.12, 0.12, 0.03),
      mats.terracotta
    );
    gusset.position.set(-0.02, 0.1, 0);
    gusset.rotation.z = Math.PI / 4;
    g.add(extrude, gusset);
  } else if (kind === 'clip') {
    const saddle = new THREE.Mesh(
      new THREE.TorusGeometry(0.09, 0.032, 12, 20, Math.PI * 1.15),
      mats.plasticWhite
    );
    saddle.position.y = 0.1;
    const foot = new THREE.Mesh(
      new THREE.BoxGeometry(0.14, 0.04, 0.09),
      mats.plasticWhite
    );
    foot.position.set(0.09, 0.025, 0);
    const nail = new THREE.Mesh(
      new THREE.CylinderGeometry(0.014, 0.008, 0.24, 10),
      mats.chrome
    );
    nail.position.set(0.1, 0.13, 0);
    const nailHead = new THREE.Mesh(
      new THREE.CylinderGeometry(0.028, 0.028, 0.018, 10),
      mats.chrome
    );
    nailHead.position.set(0.1, 0.25, 0);
    g.add(saddle, foot, nail, nailHead);
  } else if (kind === 'grommet') {
    const body = new THREE.Mesh(
      new THREE.CylinderGeometry(0.15, 0.14, 0.08, 22),
      mats.plasticBlack
    );
    body.position.y = 0.04;
    const lip = new THREE.Mesh(
      new THREE.TorusGeometry(0.155, 0.024, 12, 24),
      mats.emerald
    );
    lip.rotation.x = Math.PI / 2;
    lip.position.y = 0.08;
    const cap = new THREE.Mesh(
      new THREE.CylinderGeometry(0.11, 0.11, 0.02, 18),
      mats.ivoryPanel
    );
    cap.position.y = 0.085;
    g.add(body, lip, cap);
  } else {
    const profile = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.026, 0.0),
      new THREE.Vector2(0.046, 0.1),
      new THREE.Vector2(0.036, 0.14),
      new THREE.Vector2(0.052, 0.2),
      new THREE.Vector2(0.042, 0.26),
      new THREE.Vector2(0.072, 0.28),
      new THREE.Vector2(0.072, 0.3),
      new THREE.Vector2(0.0, 0.3),
    ];
    const plug = new THREE.Mesh(
      new THREE.LatheGeometry(profile, 16),
      mats.plasticWhite
    );
    plug.rotation.z = Math.PI / 2;
    plug.position.set(0.15, 0.06, 0);
    g.add(plug);
  }

  g.traverse((obj) => {
    if ((obj as THREE.Mesh).isMesh) {
      obj.castShadow = true;
    }
  });
  return g;
}

export function createDigitalScreen(
  mats: PaletteMaterials,
  opts: {
    width?: number;
    height?: number;
    heading?: string;
    lines?: string[];
    imageSrc?: string;
    accent?: 'emerald' | 'amber' | 'terracotta' | 'navy' | 'red';
    withStand?: boolean;
  }
): THREE.Group {
  const w = opts.width ?? 1.85;
  const h = opts.height ?? 1.15;
  const g = new THREE.Group();

  const frame = new THREE.Mesh(
    new THREE.BoxGeometry(w + 0.14, h + 0.14, 0.09),
    mats.navyMetal
  );
  const standHeight = opts.withStand ? 1.25 : 0;
  frame.position.y = standHeight + h / 2 + 0.07;
  frame.castShadow = true;
  g.add(frame);

  const trimMat =
    opts.accent === 'emerald'
      ? mats.emerald
      : opts.accent === 'amber'
        ? mats.amber
        : opts.accent === 'terracotta'
          ? mats.terracotta
          : mats.navy;
  const topTrim = new THREE.Mesh(
    new THREE.BoxGeometry(w + 0.16, 0.055, 0.11),
    trimMat
  );
  topTrim.position.y = standHeight + h + 0.14;
  g.add(topTrim);

  const tex = opts.imageSrc
    ? loadImageTexture(opts.imageSrc)
    : createScreenCanvasTexture(
        opts.heading ?? 'DIGITAL DISPLAY',
        opts.lines ?? ['Aggarwal Trading'],
        opts.accent ?? 'emerald'
      );

  const face = new THREE.Mesh(
    new THREE.PlaneGeometry(w, h),
    new THREE.MeshBasicMaterial({ map: tex })
  );
  face.position.set(0, standHeight + h / 2 + 0.07, 0.05);
  g.add(face);

  if (opts.withStand) {
    const pole = new THREE.Mesh(
      new THREE.CylinderGeometry(0.055, 0.07, standHeight + 0.12, 14),
      mats.steel
    );
    pole.position.y = (standHeight + 0.12) / 2;
    pole.castShadow = true;
    const base = new THREE.Mesh(
      new THREE.CylinderGeometry(0.38, 0.44, 0.08, 20),
      mats.navy
    );
    base.position.y = 0.04;
    base.receiveShadow = true;
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(0.38, 0.02, 8, 22),
      trimMat
    );
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0.08;
    g.add(pole, base, ring);
  }

  return g;
}

export function createWorkstationDesk(
  mats: PaletteMaterials,
  width = 4.6
): THREE.Group {
  const g = new THREE.Group();

  const deskTop = new THREE.Mesh(
    new THREE.BoxGeometry(width, 0.12, 1.85),
    mats.wood
  );
  deskTop.position.set(0, 0.82, 0);
  deskTop.castShadow = true;
  deskTop.receiveShadow = true;
  g.add(deskTop);

  // Steel A-Frame Side Supports
  [-width / 2 + 0.3, width / 2 - 0.3].forEach((lx) => {
    const frame = new THREE.Mesh(
      new THREE.BoxGeometry(0.12, 0.78, 1.55),
      mats.castIron
    );
    frame.position.set(lx, 0.39, 0);
    frame.castShadow = true;
    g.add(frame);
  });

  // Desk Mat + Keyboard + Mouse
  const mat = new THREE.Mesh(
    new THREE.BoxGeometry(1.3, 0.015, 0.55),
    mats.navy
  );
  mat.position.set(0, 0.89, 0.38);
  const keyboard = new THREE.Mesh(
    new THREE.BoxGeometry(0.62, 0.024, 0.22),
    mats.ivoryPanel
  );
  keyboard.position.set(-0.1, 0.905, 0.4);
  const mouse = new THREE.Mesh(
    new THREE.BoxGeometry(0.11, 0.03, 0.16),
    mats.terracotta
  );
  mouse.position.set(0.38, 0.908, 0.4);
  g.add(mat, keyboard, mouse);

  return g;
}

export function createMiniatureBuilding(
  kind: 'hardware' | 'furniture' | 'manufacturer' | 'warehouse',
  mats: PaletteMaterials
): THREE.Group {
  const g = new THREE.Group();

  const bodyW = kind === 'manufacturer' || kind === 'warehouse' ? 2.0 : 1.55;
  const bodyH = kind === 'warehouse' ? 1.45 : 1.15;
  const bodyD = 1.35;

  const bodyMat =
    kind === 'manufacturer'
      ? mats.navy
      : kind === 'warehouse'
        ? mats.warmBeige
        : mats.ivoryPanel;

  const body = new THREE.Mesh(
    new THREE.BoxGeometry(bodyW, bodyH, bodyD),
    bodyMat
  );
  body.position.y = bodyH / 2;
  body.castShadow = true;
  body.receiveShadow = true;
  g.add(body);

  // Architectural Trim Band & Sawtooth/Pitched Roof Accent
  const roofMat =
    kind === 'hardware'
      ? mats.terracotta
      : kind === 'furniture'
        ? mats.emerald
        : kind === 'manufacturer'
          ? mats.amber
          : mats.navy;

  const roof = new THREE.Mesh(
    new THREE.BoxGeometry(bodyW + 0.16, 0.14, bodyD + 0.16),
    roofMat
  );
  roof.position.y = bodyH + 0.07;
  roof.castShadow = true;
  g.add(roof);

  // Glazed Showroom Windows or Loading Bay Shutter
  const frontBay = new THREE.Mesh(
    new THREE.BoxGeometry(bodyW * 0.56, bodyH * 0.54, 0.06),
    kind === 'warehouse' ? mats.steel : mats.safetyGlass
  );
  frontBay.position.set(0, (bodyH * 0.54) / 2 + 0.04, bodyD / 2 + 0.02);
  g.add(frontBay);

  // Subtle Awning Overhang
  const awning = new THREE.Mesh(
    new THREE.BoxGeometry(bodyW * 0.72, 0.06, 0.34),
    roofMat
  );
  awning.position.set(0, bodyH * 0.68, bodyD / 2 + 0.16);
  g.add(awning);

  return g;
}

export function createSmartphoneRig(
  mats: PaletteMaterials,
  creativeSrc: string
): THREE.Group {
  const g = new THREE.Group();

  const ped = new THREE.Mesh(
    new THREE.CylinderGeometry(0.72, 0.84, 0.24, 24),
    mats.navy
  );
  ped.position.y = 0.12;
  ped.receiveShadow = true;
  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(0.73, 0.03, 10, 28),
    mats.emeraldEmissive
  );
  ring.rotation.x = Math.PI / 2;
  ring.position.y = 0.24;
  g.add(ped, ring);

  const phoneBody = new THREE.Mesh(
    new THREE.BoxGeometry(1.62, 3.05, 0.16),
    mats.navyMetal
  );
  phoneBody.position.y = 2.0;
  phoneBody.castShadow = true;
  g.add(phoneBody);

  const screenBg = new THREE.Mesh(
    new THREE.BoxGeometry(1.44, 2.78, 0.02),
    mats.ivoryPanel
  );
  screenBg.position.set(0, 2.0, 0.082);
  g.add(screenBg);

  const creativeTex = loadImageTexture(creativeSrc);
  const adCard = new THREE.Mesh(
    new THREE.PlaneGeometry(1.3, 1.3),
    new THREE.MeshBasicMaterial({ map: creativeTex })
  );
  adCard.position.set(0, 2.08, 0.098);
  g.add(adCard);

  const ctaBtn = new THREE.Mesh(
    new THREE.BoxGeometry(1.22, 0.3, 0.035),
    mats.terracottaEmissive
  );
  ctaBtn.position.set(0, 0.96, 0.095);
  g.add(ctaBtn);

  return g;
}
