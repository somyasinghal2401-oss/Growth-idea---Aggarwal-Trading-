import * as THREE from 'three';
import { ASSETS } from '../data/presentationData';
import {
  PALETTE,
  PaletteMaterials,
  createFactoryFloorTexture,
  createPaletteMaterials,
} from './materials';
import {
  AnimatedConveyor,
  AnimatedMoulder,
  AnimatedWorker,
  HardwareKind,
  createCartonBox,
  createConveyorBelt,
  createDigitalScreen,
  createFactoryArchitecture,
  createFactoryWorker,
  createHardwareFitting,
  createInjectionMoulder,
  createMiniatureBuilding,
  createPalletRackBay,
  createPalletStacker,
  createSmartphoneRig,
  createWorkstationDesk,
} from './models';

export interface SceneAnchor {
  id: string;
  targetObj?: THREE.Object3D;
  worldPos?: [number, number, number];
  worldOffset?: [number, number, number];
  followTarget?: boolean;
  screenOffset?: [number, number];
  fixedPos?: [number, number];
  color?: string;
}

export interface BuiltSlideScene {
  root: THREE.Group;
  cameraPos: [number, number, number];
  cameraTarget: [number, number, number];
  anchors: SceneAnchor[];
  update: (elapsed: number, delta: number) => void;
  dispose: () => void;
}

const _tmpVec = new THREE.Vector3();

function addStudioFloor(root: THREE.Group, size = 40): THREE.Texture {
  const floorTex = createFactoryFloorTexture();
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(size, size),
    new THREE.MeshStandardMaterial({
      map: floorTex,
      roughness: 0.9,
      metalness: 0.04,
    })
  );
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  root.add(floor);
  return floorTex;
}

function animateBelt(conv: AnimatedConveyor, delta: number, speed = 0.55) {
  conv.beltTexture.offset.x -= delta * speed;
  conv.rollers.forEach((r) => {
    r.rotation.z -= delta * speed * 6;
  });
}

function animateMoulder(m: AnimatedMoulder, elapsed: number, phase = 0) {
  const cycle = (Math.sin(elapsed * 2.1 + phase) + 1) * 0.5;
  m.movingPlaten.position.x = 0.06 + cycle * 0.5;
  m.safetyDoor.position.x = 0.35 + cycle * 0.14;
  m.robotShoulder.rotation.z = -0.15 + Math.sin(elapsed * 2.1 + phase) * 0.25;
  m.robotForearm.rotation.x = 0.15 + Math.cos(elapsed * 2.1 + phase) * 0.25;
  const mat = m.beacon.material as THREE.MeshStandardMaterial;
  mat.emissiveIntensity = 0.25 + cycle * 0.65;
}

function animateWorkerIdle(
  w: AnimatedWorker,
  elapsed: number,
  phase = 0,
  rate = 2.6
) {
  w.rightShoulder.rotation.x = -0.55 + Math.sin(elapsed * rate + phase) * 0.22;
  w.rightElbow.rotation.x = -0.65 + Math.cos(elapsed * rate + phase) * 0.18;
  w.leftShoulder.rotation.x = -0.35 + Math.cos(elapsed * (rate * 0.7) + phase) * 0.15;
  w.headGroup.rotation.y = Math.sin(elapsed * 1.1 + phase) * 0.24;
}

export function buildSlideScene(slideNumber: number): BuiltSlideScene {
  const root = new THREE.Group();
  const mats = createPaletteMaterials();
  const floorTex = addStudioFloor(root);
  const updaters: Array<(elapsed: number, delta: number) => void> = [];
  const dispose = () => {
    floorTex.dispose();
  };

  switch (slideNumber) {
    /* ========================================================================
       SLIDE 1: Full-Bleed Factory Floor + Packaging + Moving Fittings
    ======================================================================== */
    case 1: {
      root.add(createFactoryArchitecture(mats, 15));

      const rackLeft = createPalletRackBay(mats);
      rackLeft.position.set(-4.8, 0, -2.9);
      const rackRight = createPalletRackBay(mats);
      rackRight.position.set(4.9, 0, -2.9);
      root.add(rackLeft, rackRight);

      const moulderA = createInjectionMoulder(mats);
      moulderA.group.position.set(-3.3, 0, -0.8);
      root.add(moulderA.group);

      const moulderB = createInjectionMoulder(mats);
      moulderB.group.position.set(-3.3, 0, 2.0);
      root.add(moulderB.group);

      const conv = createConveyorBelt(mats, 6.8, 1.0, true);
      conv.group.position.set(2.0, 0, 0.55);
      root.add(conv.group);

      const opWorker = createFactoryWorker(mats, {
        helmet: true,
        vestVariant: 'terracotta',
        prop: 'caliper',
      });
      opWorker.group.position.set(-1.35, 0, 0.65);
      opWorker.group.rotation.y = -Math.PI / 2.2;
      root.add(opWorker.group);

      const packWorker = createFactoryWorker(mats, {
        helmet: true,
        vestVariant: 'emerald',
        prop: 'clipboard',
      });
      packWorker.group.position.set(4.35, 0, 1.75);
      packWorker.group.rotation.y = Math.PI;
      root.add(packWorker.group);

      const stacker = createPalletStacker(mats);
      stacker.position.set(5.4, 0, -0.9);
      stacker.rotation.y = -Math.PI / 3;
      root.add(stacker);

      const kinds: HardwareKind[] = ['leg', 'bracket', 'clip', 'grommet', 'plug'];
      const movingParts = kinds.map((k, i) => {
        const mesh = createHardwareFitting(k, mats);
        mesh.scale.setScalar(1.3);
        mesh.userData.offset = i / kinds.length;
        root.add(mesh);
        return mesh;
      });

      const movingCarton = createCartonBox(mats, 0.85);
      root.add(movingCarton);

      updaters.push((elapsed, delta) => {
        animateMoulder(moulderA, elapsed, 0);
        animateMoulder(moulderB, elapsed, 1.6);
        animateBelt(conv, delta, 0.52);
        animateWorkerIdle(opWorker, elapsed, 0, 2.8);
        animateWorkerIdle(packWorker, elapsed, 1.4, 3.2);

        movingParts.forEach((p) => {
          const t = (elapsed * 0.16 + (p.userData.offset as number)) % 1;
          p.position.set(-1.1 + t * 5.8, 0.84, 0.55 + Math.sin(t * 9) * 0.1);
          p.rotation.y = elapsed * 0.85;
        });

        const bt = (elapsed * 0.14) % 1;
        movingCarton.position.set(2.4 + bt * 2.5, 0.82, 0.55);
      });

      return {
        root,
        cameraPos: [0.3, 4.9, 9.8],
        cameraTarget: [0.4, 1.15, 0.1],
        anchors: [
          {
            id: 's1-moulding',
            targetObj: moulderA.group,
            worldOffset: [0, 2.0, 0],
            followTarget: false,
            fixedPos: [245, 92],
            color: '#007F73',
          },
          {
            id: 's1-conveyor',
            targetObj: movingParts[0],
            worldOffset: [0, 0.25, 0],
            followTarget: false,
            fixedPos: [1015, 92],
            color: '#D66D40',
          },
        ],
        update: (e, d) => updaters.forEach((u) => u(e, d)),
        dispose,
      };
    }

    /* ========================================================================
       SLIDE 2: Factory Dispatch Hub -> 4 B2B Buyer Segment Buildings
    ======================================================================== */
    case 2: {
      root.add(createFactoryArchitecture(mats, 15));

      const rack = createPalletRackBay(mats);
      rack.position.set(-4.9, 0, -2.5);
      root.add(rack);

      const dispatchHub = createMiniatureBuilding('warehouse', mats);
      dispatchHub.position.set(-4.6, 0, 0.5);
      dispatchHub.rotation.y = Math.PI / 2;
      root.add(dispatchHub);

      const stacker = createPalletStacker(mats);
      stacker.position.set(-3.2, 0, 1.85);
      stacker.rotation.y = Math.PI / 3;
      root.add(stacker);

      const convOut = createConveyorBelt(mats, 2.8, 0.85, false);
      convOut.group.position.set(-2.3, 0, 0.5);
      root.add(convOut.group);

      const destCoords: Array<{
        id: string;
        kind: 'hardware' | 'furniture' | 'manufacturer' | 'warehouse';
        pos: [number, number, number];
        color: string;
      }> = [
        { id: 's2-b1', kind: 'hardware', pos: [3.6, 0, -2.5], color: '#D66D40' },
        { id: 's2-b2', kind: 'furniture', pos: [4.5, 0, -0.55], color: '#007F73' },
        { id: 's2-b3', kind: 'manufacturer', pos: [4.2, 0, 1.45], color: '#E9A23B' },
        { id: 's2-b4', kind: 'warehouse', pos: [2.9, 0, 3.1], color: '#142B4A' },
      ];

      const curves: THREE.CatmullRomCurve3[] = [];
      const movingBoxes: Array<{ mesh: THREE.Group; curveIdx: number; offset: number }> = [];
      const buildings: THREE.Group[] = [];

      destCoords.forEach((d, idx) => {
        const b = createMiniatureBuilding(d.kind, mats);
        b.position.set(...d.pos);
        b.rotation.y = -Math.PI / 4;
        root.add(b);
        buildings.push(b);

        const curve = new THREE.CatmullRomCurve3([
          new THREE.Vector3(-1.0, 0.25, 0.5),
          new THREE.Vector3(1.1, 0.25, d.pos[2] * 0.55),
          new THREE.Vector3(d.pos[0] - 0.9, 0.25, d.pos[2]),
        ]);
        curves.push(curve);

        const roadMesh = new THREE.Mesh(
          new THREE.TubeGeometry(curve, 24, 0.09, 8, false),
          mats.emerald
        );
        root.add(roadMesh);

        for (let k = 0; k < 2; k++) {
          const carton = createCartonBox(mats, 0.65);
          root.add(carton);
          movingBoxes.push({ mesh: carton, curveIdx: idx, offset: k * 0.5 + idx * 0.14 });
        }
      });

      const worker = createFactoryWorker(mats, {
        helmet: true,
        vestVariant: 'emerald',
        prop: 'clipboard',
      });
      worker.group.position.set(-2.3, 0, -0.75);
      root.add(worker.group);

      updaters.push((elapsed, delta) => {
        animateBelt(convOut, delta, 0.55);
        animateWorkerIdle(worker, elapsed, 0.5, 2.5);
        movingBoxes.forEach((item) => {
          const t = (elapsed * 0.2 + item.offset) % 1;
          curves[item.curveIdx].getPointAt(t, _tmpVec);
          item.mesh.position.copy(_tmpVec);
          item.mesh.position.y = 0.28 + Math.sin(t * Math.PI) * 0.1;
          item.mesh.rotation.y = elapsed * 0.65;
        });
      });

      return {
        root,
        cameraPos: [0.1, 5.7, 10.2],
        cameraTarget: [0.4, 0.95, 0.25],
        anchors: [
          {
            id: 's2-icp',
            targetObj: dispatchHub,
            worldOffset: [0, 1.5, 0],
            followTarget: false,
            fixedPos: [245, 92],
            color: '#007F73',
          },
          {
            id: 's2-segments',
            targetObj: buildings[1],
            worldOffset: [0, 1.2, 0],
            followTarget: false,
            fixedPos: [1015, 92],
            color: '#D66D40',
          },
        ],
        update: (e, d) => updaters.forEach((u) => u(e, d)),
        dispose,
      };
    }

    /* ========================================================================
       SLIDE 3: Interactive 3D Hardware Marketplace & Competitor Stalls
    ======================================================================== */
    case 3: {
      root.add(createFactoryArchitecture(mats, 15));

      const stalls = [
        { name: 'TRIBENI EXPORTS', line: 'Modular Fittings', x: -4.4, z: -2.3 },
        { name: 'HANDY HARDY', line: 'Hardware & Quotes', x: -1.6, z: -2.7 },
        { name: 'CONTIDRIFT INTL.', line: 'Cable Clips & SKUs', x: 1.5, z: -2.7 },
        { name: 'EBCO BENCHMARK', line: 'Application Catalog', x: 4.3, z: -2.2 },
        { name: 'HETTICH SYSTEM', line: 'Technical Authority', x: 4.8, z: 0.45 },
      ];

      const pedestals: THREE.Group[] = [];
      const stallAnchors: SceneAnchor[] = [];

      stalls.forEach((s, idx) => {
        const booth = new THREE.Group();
        booth.position.set(s.x, 0, s.z);

        const counter = new THREE.Mesh(
          new THREE.BoxGeometry(1.9, 0.78, 0.95),
          mats.ivoryPanel
        );
        counter.position.y = 0.39;
        counter.castShadow = true;
        booth.add(counter);

        const screen = createDigitalScreen(mats, {
          width: 1.75,
          height: 0.95,
          heading: s.name,
          lines: [s.line],
          accent: idx < 3 ? 'navy' : 'emerald',
        });
        screen.position.set(0, 0.88, -0.3);
        booth.add(screen);

        const ped = new THREE.Group();
        ped.position.set(0, 0.8, 0.18);
        const part = createHardwareFitting(
          (['leg', 'bracket', 'clip', 'grommet', 'plug'] as HardwareKind[])[idx],
          mats
        );
        part.scale.setScalar(1.35);
        ped.add(part);
        booth.add(ped);
        pedestals.push(ped);
        root.add(booth);

        if (idx === 1) {
          stallAnchors.push({
            id: 's3-matrix',
            targetObj: booth,
            worldOffset: [0, 1.85, 0],
            followTarget: false,
            fixedPos: [375, 92],
            color: '#142B4A',
          });
        }
      });

      // Central Foreground Aggarwal Trading Pavilion
      const aggBooth = new THREE.Group();
      aggBooth.position.set(-0.3, 0, 1.45);
      const base = new THREE.Mesh(
        new THREE.BoxGeometry(3.7, 0.88, 1.35),
        mats.navy
      );
      base.position.y = 0.44;
      base.castShadow = true;
      aggBooth.add(base);

      const aggSign = createDigitalScreen(mats, {
        width: 3.3,
        height: 1.25,
        heading: 'AGGARWAL TRADING',
        lines: ['Focused Plastic Hardware', 'Convenient Bulk Quotations'],
        accent: 'amber',
      });
      aggSign.position.set(0, 0.92, -0.5);
      aggBooth.add(aggSign);

      (['leg', 'bracket', 'clip', 'grommet', 'plug'] as HardwareKind[]).forEach((k, i) => {
        const part = createHardwareFitting(k, mats);
        part.position.set(-1.3 + i * 0.65, 0.9, 0.28);
        part.scale.setScalar(1.45);
        aggBooth.add(part);
        pedestals.push(part);
      });
      root.add(aggBooth);

      const buyer = createFactoryWorker(mats, {
        helmet: false,
        vestVariant: 'emerald',
        prop: 'tablet',
      });
      buyer.group.position.set(-3.1, 0, 1.8);
      buyer.group.rotation.y = Math.PI / 3;
      root.add(buyer.group);

      updaters.push((elapsed) => {
        pedestals.forEach((p, idx) => {
          p.rotation.y = elapsed * 1.1 + idx * 0.6;
        });
        buyer.group.position.x = -3.1 + Math.sin(elapsed * 0.6) * 0.9;
        buyer.headGroup.rotation.y = Math.sin(elapsed * 1.4) * 0.35;
      });

      return {
        root,
        cameraPos: [0.1, 5.1, 8.9],
        cameraTarget: [0.1, 1.05, -0.35],
        anchors: [
          ...stallAnchors,
          {
            id: 's3-positioning',
            targetObj: aggBooth,
            worldOffset: [0, 2.0, 0],
            followTarget: false,
            fixedPos: [1010, 92],
            color: '#E9A23B',
          },
        ],
        update: (e, d) => updaters.forEach((u) => u(e, d)),
        dispose,
      };
    }

    /* ========================================================================
       SLIDE 4: Growth Marketing Audit (6 Orbiting Nodes + Real Website Display)
    ======================================================================== */
    case 4: {
      root.add(createFactoryArchitecture(mats, 15));

      const supervisor = createFactoryWorker(mats, {
        helmet: true,
        vestVariant: 'emerald',
        prop: 'tablet',
      });
      supervisor.group.position.set(-3.2, 0, 1.1);
      supervisor.group.rotation.y = Math.PI / 3.5;
      root.add(supervisor.group);

      const auditConsole = createDigitalScreen(mats, {
        width: 2.0,
        height: 1.2,
        heading: '6-AREA DIGITAL AUDIT',
        lines: ['Qualitative Review', 'No Invented Scores'],
        accent: 'emerald',
        withStand: true,
      });
      auditConsole.position.set(-1.55, 0, -0.15);
      root.add(auditConsole);

      // Large Hero Display Screen Showing Actual Website Screenshot
      const websiteScreen = createDigitalScreen(mats, {
        width: 3.7,
        height: 2.25,
        imageSrc: ASSETS.screenshots.website,
        accent: 'amber',
        withStand: true,
      });
      websiteScreen.position.set(2.55, 0, -0.45);
      websiteScreen.rotation.y = -0.22;
      root.add(websiteScreen);

      const auditLabels = [
        ['01 AUDIENCE', 'B2B Buyer Segments'],
        ['02 COMPETITORS', 'Provisional Benchmarks'],
        ['03 WEBSITE', 'Get a Quote CTA'],
        ['04 SEO', 'Baseline Needed'],
        ['05 PAID ADS', '4 Form Leads'],
        ['06 RETENTION', 'Repeat Tracking Open'],
      ];

      const modules: THREE.Group[] = [];
      auditLabels.forEach(([h, l], idx) => {
        const mod = createDigitalScreen(mats, {
          width: 1.4,
          height: 0.74,
          heading: h,
          lines: [l],
          accent: idx % 2 === 0 ? 'emerald' : 'amber',
        });
        root.add(mod);
        modules.push(mod);
      });

      updaters.push((elapsed) => {
        animateWorkerIdle(supervisor, elapsed, 0.2, 2.5);
        modules.forEach((m, idx) => {
          const baseAngle = (idx / modules.length) * Math.PI * 2 + elapsed * 0.25;
          m.position.x = -1.55 + Math.cos(baseAngle) * 2.1;
          m.position.z = -0.15 + Math.sin(baseAngle) * 1.15;
          m.position.y = 2.6 + Math.sin(elapsed * 1.7 + idx) * 0.12;
        });
      });

      return {
        root,
        cameraPos: [0.2, 3.8, 8.8],
        cameraTarget: [0.45, 1.55, -0.1],
        anchors: [
          {
            id: 's4-audit-panel',
            targetObj: auditConsole,
            worldOffset: [0, 1.8, 0],
            followTarget: false,
            fixedPos: [255, 92],
            color: '#007F73',
          },
          {
            id: 's4-evidence',
            targetObj: websiteScreen,
            worldOffset: [0, 2.4, 0],
            followTarget: false,
            fixedPos: [1025, 92],
            color: '#E9A23B',
          },
        ],
        update: (e, d) => updaters.forEach((u) => u(e, d)),
        dispose,
      };
    }

    /* ========================================================================
       SLIDE 5: Three Broken Connections (Visibility, Qualification, Retention)
    ======================================================================== */
    case 5: {
      root.add(createFactoryArchitecture(mats, 15));

      // Bay 1: Search Scanner Sweeping Empty Dark Pedestal (Digital Visibility)
      const bay1 = new THREE.Group();
      bay1.position.set(-4.1, 0, 0);
      const searchPed = createDigitalScreen(mats, {
        width: 1.9,
        height: 1.1,
        heading: 'DIGITAL VISIBILITY',
        lines: ['Search Baseline Missing', 'Indexed SKUs Unverified'],
        accent: 'red',
        withStand: true,
      });
      bay1.add(searchPed);

      const lensRing = new THREE.Group();
      const torus = new THREE.Mesh(
        new THREE.TorusGeometry(0.46, 0.065, 12, 24),
        mats.redAlert
      );
      const handle = new THREE.Mesh(
        new THREE.CylinderGeometry(0.05, 0.05, 0.55, 10),
        mats.navy
      );
      handle.position.set(0.44, -0.44, 0);
      handle.rotation.z = Math.PI / 4;
      lensRing.add(torus, handle);
      lensRing.position.set(0, 1.35, 1.15);
      bay1.add(lensRing);
      root.add(bay1);

      // Bay 2: Disconnected Qualification Chute Dropping Enquiry Packets
      const bay2 = new THREE.Group();
      bay2.position.set(0, 0, 0);
      const rampA = new THREE.Mesh(
        new THREE.BoxGeometry(2.0, 0.14, 0.95),
        mats.navy
      );
      rampA.position.set(-0.6, 1.3, 0);
      rampA.rotation.z = -0.24;
      const qualScreen = createDigitalScreen(mats, {
        width: 1.9,
        height: 1.05,
        heading: 'LEAD QUALIFICATION',
        lines: ['4 Form Leads Unverified', 'Buyer Type Missing'],
        accent: 'terracotta',
      });
      qualScreen.position.set(0, 2.55, -0.45);
      const catchBin = new THREE.Mesh(
        new THREE.BoxGeometry(1.25, 0.52, 0.95),
        mats.warmBeige
      );
      catchBin.position.set(0.9, 0.26, 0);
      const droppingEnquiry = new THREE.Mesh(
        new THREE.BoxGeometry(0.44, 0.3, 0.09),
        mats.terracottaEmissive
      );
      bay2.add(rampA, qualScreen, catchBin, droppingEnquiry);
      root.add(bay2);

      // Bay 3: Broken Repeat-Order Rail Blocking Cartons
      const bay3 = new THREE.Group();
      bay3.position.set(4.1, 0, 0);
      const brokenArc = new THREE.Mesh(
        new THREE.TorusGeometry(1.08, 0.095, 12, 30, Math.PI * 1.35),
        mats.navy
      );
      brokenArc.rotation.x = Math.PI / 2;
      brokenArc.position.y = 0.72;
      const stopCone = new THREE.Mesh(
        new THREE.ConeGeometry(0.24, 0.54, 14),
        mats.redAlert
      );
      stopCone.position.set(1.02, 0.9, 0.22);
      const retScreen = createDigitalScreen(mats, {
        width: 1.9,
        height: 1.05,
        heading: 'CUSTOMER RETENTION',
        lines: ['Repeat Orders', 'Not Yet Measured'],
        accent: 'red',
      });
      retScreen.position.set(0, 2.55, -0.45);
      const stalledBox = createCartonBox(mats, 0.78);
      bay3.add(brokenArc, stopCone, retScreen, stalledBox);
      root.add(bay3);

      updaters.push((elapsed) => {
        lensRing.position.x = Math.sin(elapsed * 1.8) * 0.8;
        lensRing.rotation.y = Math.sin(elapsed * 1.5) * 0.5;

        const t = (elapsed * 0.55) % 1;
        if (t < 0.6) {
          const p = t / 0.6;
          droppingEnquiry.position.set(-1.2 + p * 1.3, 1.6 - p * 0.35, 0);
          droppingEnquiry.rotation.z = -0.24;
        } else {
          const p = (t - 0.6) / 0.4;
          droppingEnquiry.position.set(0.1 + p * 0.55, 1.25 - p * p * 0.92, 0);
          droppingEnquiry.rotation.z = -0.24 - p * 1.25;
        }

        const rt = Math.min(0.75, ((elapsed * 0.4) % 1) * 1.1);
        const angle = rt * Math.PI * 1.35;
        stalledBox.position.set(Math.cos(angle) * 1.08, 0.76, Math.sin(angle) * 1.08);
      });

      return {
        root,
        cameraPos: [0, 4.7, 9.6],
        cameraTarget: [0, 1.35, 0],
        anchors: [
          {
            id: 's5-visibility',
            targetObj: bay1,
            worldOffset: [0, 2.55, 0],
            followTarget: true,
            screenOffset: [0, -14],
            color: '#C44536',
          },
          {
            id: 's5-qualification',
            targetObj: bay2,
            worldOffset: [0, 3.3, 0],
            followTarget: true,
            screenOffset: [0, -10],
            color: '#D66D40',
          },
          {
            id: 's5-retention',
            targetObj: bay3,
            worldOffset: [0, 3.3, 0],
            followTarget: true,
            screenOffset: [0, -10],
            color: '#142B4A',
          },
        ],
        update: (e, d) => updaters.forEach((u) => u(e, d)),
        dispose,
      };
    }

    /* ========================================================================
       SLIDE 6: 3 Interconnected Stations (Discover -> Convert -> Retain)
    ======================================================================== */
    case 6: {
      root.add(createFactoryArchitecture(mats, 15));

      const stations = [
        {
          id: 's6-discover',
          title: '01 DISCOVER',
          lines: ['Product-Specific SEO', 'Catalogue Visibility'],
          x: -3.9,
          accent: 'emerald' as const,
          mat: mats.emerald,
          hex: '#007F73',
        },
        {
          id: 's6-convert',
          title: '02 CONVERT',
          lines: ['Clear Specifications', 'Qualified Quotations'],
          x: 0,
          accent: 'amber' as const,
          mat: mats.amber,
          hex: '#E9A23B',
        },
        {
          id: 's6-retain',
          title: '03 RETAIN',
          lines: ['Customer Records', 'Repeat-Order Tracking'],
          x: 3.9,
          accent: 'terracotta' as const,
          mat: mats.terracotta,
          hex: '#D66D40',
        },
      ];

      const stationNodes: THREE.Group[] = [];
      stations.forEach((st) => {
        const g = new THREE.Group();
        g.position.set(st.x, 0, 0);

        const base = new THREE.Mesh(
          new THREE.CylinderGeometry(1.1, 1.25, 0.56, 24),
          st.mat
        );
        base.position.y = 0.28;
        base.castShadow = true;
        base.receiveShadow = true;
        g.add(base);

        const gantryFrame = new THREE.Mesh(
          new THREE.TorusGeometry(1.05, 0.06, 10, 26, Math.PI),
          mats.navy
        );
        gantryFrame.position.y = 0.56;
        g.add(gantryFrame);

        const screen = createDigitalScreen(mats, {
          width: 2.1,
          height: 1.15,
          heading: st.title,
          lines: st.lines,
          accent: st.accent,
        });
        screen.position.set(0, 1.5, -0.35);
        g.add(screen);

        root.add(g);
        stationNodes.push(g);
      });

      const mainPipeline = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-4.9, 0.72, 0.55),
        new THREE.Vector3(-3.9, 0.72, 0.55),
        new THREE.Vector3(0, 0.72, 0.55),
        new THREE.Vector3(3.9, 0.72, 0.55),
        new THREE.Vector3(4.4, 0.72, 1.9),
        new THREE.Vector3(0, 0.72, 2.35),
        new THREE.Vector3(-4.2, 0.72, 1.9),
        new THREE.Vector3(-4.9, 0.72, 0.55),
      ]);
      root.add(
        new THREE.Mesh(
          new THREE.TubeGeometry(mainPipeline, 64, 0.11, 10, true),
          mats.emerald
        )
      );

      const supervisor = createFactoryWorker(mats, {
        helmet: true,
        vestVariant: 'amber',
        prop: 'tablet',
      });
      supervisor.group.position.set(0, 0, 1.55);
      supervisor.group.rotation.y = Math.PI;
      root.add(supervisor.group);

      const packets = [0, 0.25, 0.5, 0.75].map((off, i) => {
        const g =
          i % 2 === 0
            ? createCartonBox(mats, 0.68)
            : createHardwareFitting('leg', mats);
        if (i % 2 !== 0) g.scale.setScalar(1.35);
        g.userData.offset = off;
        root.add(g);
        return g;
      });

      updaters.push((elapsed) => {
        animateWorkerIdle(supervisor, elapsed, 0, 2.3);
        packets.forEach((p) => {
          const t = (elapsed * 0.15 + (p.userData.offset as number)) % 1;
          mainPipeline.getPointAt(t, _tmpVec);
          p.position.copy(_tmpVec);
          p.position.y += 0.14;
          p.rotation.y = elapsed * 1.1;
        });
      });

      return {
        root,
        cameraPos: [0, 4.9, 9.4],
        cameraTarget: [0, 1.35, 0.45],
        anchors: stations.map((st, idx) => ({
          id: st.id,
          targetObj: stationNodes[idx],
          worldOffset: [0, 2.95, 0],
          followTarget: true,
          screenOffset: [0, -10],
          color: st.hex,
        })),
        update: (e, d) => updaters.forEach((u) => u(e, d)),
        dispose,
      };
    }

    /* ========================================================================
       SLIDE 7: Packaging Line -> Digital Portal -> 3D Smartphone Ad Rig
    ======================================================================== */
    case 7: {
      root.add(createFactoryArchitecture(mats, 15));

      const rack = createPalletRackBay(mats);
      rack.position.set(-4.6, 0, -2.5);
      root.add(rack);

      const conv = createConveyorBelt(mats, 5.4, 0.95, true);
      conv.group.position.set(-2.2, 0, 0.4);
      root.add(conv.group);

      const packWorker = createFactoryWorker(mats, {
        helmet: true,
        vestVariant: 'emerald',
        prop: 'caliper',
      });
      packWorker.group.position.set(-3.1, 0, 1.65);
      packWorker.group.rotation.y = Math.PI;
      root.add(packWorker.group);

      const arch = new THREE.Mesh(
        new THREE.TorusGeometry(1.05, 0.1, 12, 26, Math.PI),
        mats.emeraldEmissive
      );
      arch.rotation.y = Math.PI / 2;
      arch.position.set(0.55, 0.8, 0.4);
      root.add(arch);

      const phone = createSmartphoneRig(mats, ASSETS.screenshots.promoCreative);
      phone.position.set(2.9, 0, 0.35);
      phone.rotation.y = -0.32;
      root.add(phone);

      const kinds: HardwareKind[] = ['leg', 'bracket', 'clip', 'grommet'];
      const fittings = kinds.map((k, idx) => {
        const f = createHardwareFitting(k, mats);
        f.userData.offset = idx / kinds.length;
        root.add(f);
        return f;
      });

      const energyOrb = new THREE.Mesh(
        new THREE.SphereGeometry(0.18, 16, 16),
        mats.amberEmissive
      );
      root.add(energyOrb);

      updaters.push((elapsed, delta) => {
        animateBelt(conv, delta, 0.52);
        animateWorkerIdle(packWorker, elapsed, 0.4, 2.8);
        phone.rotation.y = -0.32 + Math.sin(elapsed * 0.85) * 0.12;
        phone.position.y = Math.sin(elapsed * 1.5) * 0.05;

        fittings.forEach((f) => {
          const t = (elapsed * 0.24 + (f.userData.offset as number)) % 1;
          if (t < 0.6) {
            const p = t / 0.6;
            f.position.set(-4.6 + p * 5.0, 0.85, 0.4);
            f.scale.setScalar(1.3);
          } else {
            const p = (t - 0.6) / 0.4;
            f.position.set(0.4 + p * 2.3, 0.85 + Math.sin(p * Math.PI) * 1.25, 0.4);
            f.scale.setScalar(1.3 * (1 - p * 0.72));
          }
          f.rotation.y = elapsed * 1.4;
        });

        const et = (elapsed * 0.7) % 1;
        energyOrb.position.set(
          0.55 + et * 2.2,
          1.3 + Math.sin(et * Math.PI) * 0.75,
          0.45
        );
      });

      return {
        root,
        cameraPos: [0.1, 3.9, 8.6],
        cameraTarget: [0.2, 1.5, 0.3],
        anchors: [
          {
            id: 's7-brief',
            targetObj: conv.group,
            worldOffset: [-1.0, 1.4, 0],
            followTarget: false,
            fixedPos: [250, 92],
            color: '#007F73',
          },
          {
            id: 's7-creative',
            targetObj: phone,
            worldOffset: [0, 3.1, 0],
            followTarget: false,
            fixedPos: [1030, 92],
            color: '#D66D40',
          },
        ],
        update: (e, d) => updaters.forEach((u) => u(e, d)),
        dispose,
      };
    }

    /* ========================================================================
       SLIDE 8: 3-Monitor Marketing Command Workstation (Real Meta Screenshots)
    ======================================================================== */
    case 8: {
      root.add(createFactoryArchitecture(mats, 15));

      const desk = createWorkstationDesk(mats, 6.4);
      desk.position.set(0, 0, 0.35);
      root.add(desk);

      const specialist = createFactoryWorker(mats, {
        helmet: false,
        seated: true,
        vestVariant: 'emerald',
      });
      specialist.group.position.set(0, 0, 1.55);
      specialist.group.rotation.y = Math.PI;
      root.add(specialist.group);

      const s1 = createDigitalScreen(mats, {
        width: 2.25,
        height: 1.55,
        imageSrc: ASSETS.screenshots.metaObjective,
        accent: 'emerald',
      });
      s1.position.set(-2.45, 0.96, -0.08);
      s1.rotation.y = 0.28;

      const s2 = createDigitalScreen(mats, {
        width: 2.55,
        height: 1.55,
        imageSrc: ASSETS.screenshots.metaBudget,
        accent: 'amber',
      });
      s2.position.set(0, 0.96, -0.28);

      const s3 = createDigitalScreen(mats, {
        width: 2.45,
        height: 1.55,
        imageSrc: ASSETS.screenshots.metaAdPreview,
        accent: 'terracotta',
      });
      s3.position.set(2.45, 0.96, -0.08);
      s3.rotation.y = -0.28;

      root.add(s1, s2, s3);

      updaters.push((elapsed) => {
        specialist.leftShoulder.rotation.x = -0.75 + Math.sin(elapsed * 4.5) * 0.1;
        specialist.rightShoulder.rotation.x = -0.75 + Math.cos(elapsed * 4.5) * 0.1;
        specialist.headGroup.rotation.y = Math.sin(elapsed * 0.8) * 0.45;
      });

      return {
        root,
        cameraPos: [0, 3.25, 7.1],
        cameraTarget: [0, 1.55, 0.15],
        anchors: [
          {
            id: 's8-controls',
            targetObj: s1,
            worldOffset: [0, 1.4, 0],
            followTarget: false,
            fixedPos: [255, 92],
            color: '#007F73',
          },
          {
            id: 's8-reconcile',
            targetObj: s2,
            worldOffset: [0, 1.5, 0],
            followTarget: false,
            fixedPos: [1015, 92],
            color: '#E9A23B',
          },
        ],
        update: (e, d) => updaters.forEach((u) => u(e, d)),
        dispose,
      };
    }

    /* ========================================================================
       SLIDE 9: Moving Customer Enquiry Notifications Arriving at Workstation
    ======================================================================== */
    case 9: {
      root.add(createFactoryArchitecture(mats, 15));

      const desk = createWorkstationDesk(mats, 3.8);
      desk.position.set(2.3, 0, 0.2);
      root.add(desk);

      const receiverScreen = createDigitalScreen(mats, {
        width: 2.75,
        height: 1.68,
        heading: 'VERIFIED CAMPAIGN EXPORT',
        lines: ['4 Form Leads · ₹423.72 Spend', '₹105.93 CPL · 12.50% Rate'],
        accent: 'emerald',
      });
      receiverScreen.position.set(2.3, 0.96, -0.2);
      root.add(receiverScreen);

      const operator = createFactoryWorker(mats, {
        helmet: false,
        seated: true,
        vestVariant: 'amber',
      });
      operator.group.position.set(2.3, 0, 1.4);
      operator.group.rotation.y = Math.PI;
      root.add(operator.group);

      const streamCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-4.8, 2.35, 0.45),
        new THREE.Vector3(-2.1, 1.85, 0.25),
        new THREE.Vector3(0.7, 1.4, 0.15),
      ]);
      root.add(
        new THREE.Mesh(
          new THREE.TubeGeometry(streamCurve, 32, 0.05, 8, false),
          mats.amber
        )
      );

      const notifications = [0, 0.25, 0.5, 0.75].map((off, idx) => {
        const card = createDigitalScreen(mats, {
          width: 1.25,
          height: 0.78,
          heading: `LEAD #0${idx + 1}`,
          lines: ['Form Submission'],
          accent: idx === 0 ? 'emerald' : 'terracotta',
        });
        card.userData.offset = off;
        root.add(card);
        return card;
      });

      updaters.push((elapsed) => {
        animateWorkerIdle(operator, elapsed, 0.3, 2.9);
        notifications.forEach((n) => {
          const t = (elapsed * 0.22 + (n.userData.offset as number)) % 1;
          streamCurve.getPointAt(t, _tmpVec);
          n.position.copy(_tmpVec);
          n.scale.setScalar(0.88 + Math.sin(t * Math.PI) * 0.16);
        });
      });

      return {
        root,
        cameraPos: [-0.2, 3.35, 7.9],
        cameraTarget: [0.3, 1.45, 0.1],
        anchors: [
          {
            id: 's9-kpis',
            targetObj: notifications[0],
            worldOffset: [0, 0.55, 0],
            followTarget: false,
            fixedPos: [275, 92],
            color: '#007F73',
          },
          {
            id: 's9-ledger',
            targetObj: receiverScreen,
            worldOffset: [0, 1.75, 0],
            followTarget: false,
            fixedPos: [1010, 92],
            color: '#E9A23B',
          },
        ],
        update: (e, d) => updaters.forEach((u) => u(e, d)),
        dispose,
      };
    }

    /* ========================================================================
       SLIDE 10: Automated Enquiry Sorting Line & Exploratory Age Signals
    ======================================================================== */
    case 10: {
      root.add(createFactoryArchitecture(mats, 15));

      const conv = createConveyorBelt(mats, 5.9, 1.0, true);
      conv.group.position.set(-1.1, 0, 0);
      root.add(conv.group);

      const reviewer = createFactoryWorker(mats, {
        helmet: false,
        vestVariant: 'emerald',
        prop: 'clipboard',
      });
      reviewer.group.position.set(-0.5, 0, 1.35);
      reviewer.group.rotation.y = Math.PI;
      root.add(reviewer.group);

      const trays = [
        { title: '45–54 SEGMENT', sub: '2 Leads · ₹46.27 CPL', z: -1.85, accent: 'emerald' as const },
        { title: '35–44 SEGMENT', sub: '1 Lead · ₹97.57 CPL', z: 0, accent: 'amber' as const },
        { title: '25–34 SEGMENT', sub: '1 Lead · ₹103.06 CPL', z: 1.85, accent: 'terracotta' as const },
      ];

      const trayScreens: THREE.Group[] = [];
      trays.forEach((tr) => {
        const s = createDigitalScreen(mats, {
          width: 2.05,
          height: 1.15,
          heading: tr.title,
          lines: [tr.sub],
          accent: tr.accent,
          withStand: true,
        });
        s.position.set(3.4, 0, tr.z);
        s.rotation.y = -0.32;
        root.add(s);
        trayScreens.push(s);
      });

      const envelopes = [0, 0.33, 0.66].map((off, idx) => {
        const e = createDigitalScreen(mats, {
          width: 0.95,
          height: 0.6,
          heading: `LEAD 0${idx + 1}`,
          lines: ['Evaluated'],
          accent: idx === 0 ? 'emerald' : 'amber',
        });
        e.userData.offset = off;
        root.add(e);
        return e;
      });

      updaters.push((elapsed, delta) => {
        animateBelt(conv, delta, 0.45);
        animateWorkerIdle(reviewer, elapsed, 0.2, 2.6);

        envelopes.forEach((e, idx) => {
          const t = (elapsed * 0.22 + (e.userData.offset as number)) % 1;
          e.position.set(-3.7 + t * 5.4, 0.96, (idx - 1) * Math.max(0, t - 0.55) * 2.8);
        });
      });

      return {
        root,
        cameraPos: [-0.1, 4.7, 8.6],
        cameraTarget: [0.5, 1.2, 0],
        anchors: [
          {
            id: 's10-recommendations',
            targetObj: conv.group,
            worldOffset: [-1.0, 1.4, 0],
            followTarget: false,
            fixedPos: [265, 92],
            color: '#D66D40',
          },
          {
            id: 's10-segments',
            targetObj: trayScreens[1],
            worldOffset: [0, 1.9, 0],
            followTarget: false,
            fixedPos: [1005, 92],
            color: '#007F73',
          },
        ],
        update: (e, d) => updaters.forEach((u) => u(e, d)),
        dispose,
      };
    }

    /* ========================================================================
       SLIDE 11: Animated 4-Station Marketing Innovation Lab
    ======================================================================== */
    case 11: {
      root.add(createFactoryArchitecture(mats, 15));

      const stations = [
        {
          id: 's11-exp1',
          title: '01 PRODUCT CONTENT',
          lines: ['Specs vs Applications'],
          x: -3.2,
          z: -1.55,
          kind: 'leg' as HardwareKind,
          accent: 'emerald' as const,
          hex: '#007F73',
        },
        {
          id: 's11-exp2',
          title: '02 MESSAGING LAB',
          lines: ['Benefits vs Bulk Value'],
          x: 3.2,
          z: -1.55,
          kind: 'bracket' as HardwareKind,
          accent: 'amber' as const,
          hex: '#E9A23B',
        },
        {
          id: 's11-exp3',
          title: '03 ENQUIRY QUALIFY',
          lines: ['Short vs Qualification Form'],
          x: -3.2,
          z: 1.75,
          kind: 'clip' as HardwareKind,
          accent: 'terracotta' as const,
          hex: '#D66D40',
        },
        {
          id: 's11-exp4',
          title: '04 FOLLOW-UP LAB',
          lines: ['Ad-Hoc vs Structured Quote'],
          x: 3.2,
          z: 1.75,
          kind: 'grommet' as HardwareKind,
          accent: 'navy' as const,
          hex: '#142B4A',
        },
      ];

      const rotators: THREE.Group[] = [];
      const tables: THREE.Group[] = [];
      stations.forEach((st) => {
        const g = new THREE.Group();
        g.position.set(st.x, 0, st.z);

        const table = new THREE.Mesh(
          new THREE.BoxGeometry(2.3, 0.75, 1.35),
          mats.ivoryPanel
        );
        table.position.y = 0.375;
        table.castShadow = true;
        table.receiveShadow = true;
        g.add(table);

        const screen = createDigitalScreen(mats, {
          width: 2.05,
          height: 1.05,
          heading: st.title,
          lines: st.lines,
          accent: st.accent,
        });
        screen.position.set(0, 0.82, -0.4);
        g.add(screen);

        const prop = createHardwareFitting(st.kind, mats);
        prop.position.set(0, 0.78, 0.28);
        prop.scale.setScalar(1.45);
        g.add(prop);
        rotators.push(prop);

        root.add(g);
        tables.push(g);
      });

      const labWorker = createFactoryWorker(mats, {
        helmet: false,
        vestVariant: 'emerald',
        prop: 'tablet',
      });
      root.add(labWorker.group);

      updaters.push((elapsed) => {
        rotators.forEach((r, idx) => {
          r.rotation.y = elapsed * 1.4 + idx;
        });
        labWorker.group.position.x = Math.sin(elapsed * 0.6) * 1.55;
        labWorker.group.position.z = Math.cos(elapsed * 0.6) * 0.9;
        labWorker.group.rotation.y = Math.atan2(
          Math.cos(elapsed * 0.6) * 1.55,
          -Math.sin(elapsed * 0.6) * 0.9
        );
        labWorker.leftShoulder.rotation.x = Math.sin(elapsed * 4) * 0.22;
        labWorker.rightShoulder.rotation.x = -Math.sin(elapsed * 4) * 0.22;
      });

      return {
        root,
        cameraPos: [0, 5.1, 8.7],
        cameraTarget: [0, 1.05, 0.15],
        anchors: [
          {
            id: 's11-left',
            targetObj: tables[0],
            worldOffset: [0, 1.6, 0],
            followTarget: false,
            fixedPos: [250, 92],
            color: '#007F73',
          },
          {
            id: 's11-right',
            targetObj: tables[1],
            worldOffset: [0, 1.6, 0],
            followTarget: false,
            fixedPos: [1030, 92],
            color: '#E9A23B',
          },
        ],
        update: (e, d) => updaters.forEach((u) => u(e, d)),
        dispose,
      };
    }

    /* ========================================================================
       SLIDE 12: SIGNATURE HERO MODEL — The 90-Day Growth Factory
    ======================================================================== */
    case 12: {
      root.add(createFactoryArchitecture(mats, 16));

      const longConv = createConveyorBelt(mats, 12.2, 1.1, true);
      longConv.group.position.set(0, 0, 0.55);
      root.add(longConv.group);

      const moulder = createInjectionMoulder(mats);
      moulder.group.position.set(-4.5, 0, -1.55);
      root.add(moulder.group);

      const rack = createPalletRackBay(mats);
      rack.position.set(4.6, 0, -2.35);
      root.add(rack);

      const z1 = new THREE.Group();
      z1.position.set(-4.2, 0, 0.55);
      const z1Screen = createDigitalScreen(mats, {
        width: 2.35,
        height: 1.25,
        heading: 'DAYS 1–30 · FOUNDATION',
        lines: ['Organic Baseline', 'Product Info & Records'],
        accent: 'emerald',
        withStand: true,
      });
      z1Screen.position.set(0, 0, 1.65);
      z1.add(z1Screen);
      root.add(z1);

      const z2 = new THREE.Group();
      z2.position.set(0, 0, 0.55);
      const z2Screen = createDigitalScreen(mats, {
        width: 2.4,
        height: 1.3,
        heading: 'DAYS 31–60 · TEST & CONVERT',
        lines: ['Creative Experiments', 'Lead Qualification'],
        accent: 'amber',
        withStand: true,
      });
      z2Screen.position.set(0, 0, -2.1);
      z2.add(z2Screen);
      root.add(z2);

      const z3 = new THREE.Group();
      z3.position.set(4.2, 0, 0.55);
      const z3Screen = createDigitalScreen(mats, {
        width: 2.35,
        height: 1.25,
        heading: 'DAYS 61–90 · RETAIN',
        lines: ['Performance Review', 'Repeat-Order Loop'],
        accent: 'terracotta',
        withStand: true,
      });
      z3Screen.position.set(0, 0, 1.65);
      z3.add(z3Screen);
      root.add(z3);

      const w1 = createFactoryWorker(mats, { helmet: true, vestVariant: 'emerald', prop: 'caliper' });
      w1.group.position.set(-2.9, 0, -0.5);
      w1.group.rotation.y = Math.PI;
      const w2 = createFactoryWorker(mats, { helmet: true, vestVariant: 'amber', prop: 'tablet' });
      w2.group.position.set(0.35, 0, 1.75);
      w2.group.rotation.y = Math.PI;
      const w3 = createFactoryWorker(mats, { helmet: true, vestVariant: 'terracotta', prop: 'clipboard' });
      w3.group.position.set(3.4, 0, -0.45);
      root.add(w1.group, w2.group, w3.group);

      const loopCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(5.3, 0.9, 0.55),
        new THREE.Vector3(5.0, 2.85, -0.55),
        new THREE.Vector3(0, 3.35, -0.85),
        new THREE.Vector3(-5.0, 2.85, -0.55),
        new THREE.Vector3(-5.3, 0.9, 0.55),
      ]);
      root.add(
        new THREE.Mesh(
          new THREE.TubeGeometry(loopCurve, 48, 0.065, 8, false),
          mats.emerald
        )
      );

      const beltItems: Array<{ mesh: THREE.Group; offset: number }> = [];
      const kinds: HardwareKind[] = ['leg', 'bracket', 'clip', 'grommet', 'plug'];
      for (let i = 0; i < 6; i++) {
        const mesh =
          i % 2 === 0
            ? createHardwareFitting(kinds[i % kinds.length], mats)
            : createCartonBox(mats, 0.74);
        root.add(mesh);
        beltItems.push({ mesh, offset: i / 6 });
      }

      const loopOrb = new THREE.Mesh(
        new THREE.SphereGeometry(0.18, 14, 14),
        mats.amberEmissive
      );
      root.add(loopOrb);

      updaters.push((elapsed, delta) => {
        animateMoulder(moulder, elapsed, 0);
        animateBelt(longConv, delta, 0.65);
        animateWorkerIdle(w1, elapsed, 0.2, 2.9);
        animateWorkerIdle(w2, elapsed, 1.1, 2.5);
        animateWorkerIdle(w3, elapsed, 2.0, 2.7);

        beltItems.forEach((b) => {
          const t = (elapsed * 0.14 + b.offset) % 1;
          b.mesh.position.set(-5.6 + t * 11.2, 0.85, 0.55);
          b.mesh.rotation.y = elapsed * 0.7;
        });

        const lt = (elapsed * 0.22) % 1;
        loopCurve.getPointAt(lt, _tmpVec);
        loopOrb.position.copy(_tmpVec);
      });

      return {
        root,
        cameraPos: [0, 5.2, 10.6],
        cameraTarget: [0, 1.25, 0.15],
        anchors: [
          {
            id: 's12-phase1',
            targetObj: z1,
            worldOffset: [0, 2.75, 0],
            followTarget: true,
            screenOffset: [0, -10],
            color: '#007F73',
          },
          {
            id: 's12-phase2',
            targetObj: z2,
            worldOffset: [0, 3.05, 0],
            followTarget: true,
            screenOffset: [0, -10],
            color: '#E9A23B',
          },
          {
            id: 's12-phase3',
            targetObj: z3,
            worldOffset: [0, 2.75, 0],
            followTarget: true,
            screenOffset: [0, -10],
            color: '#D66D40',
          },
        ],
        update: (e, d) => updaters.forEach((u) => u(e, d)),
        dispose,
      };
    }

    /* ========================================================================
       SLIDE 13: Connected Business Ecosystem Ring
    ======================================================================== */
    case 13: {
      root.add(createFactoryArchitecture(mats, 15));

      const centerHub = new THREE.Mesh(
        new THREE.CylinderGeometry(1.25, 1.45, 0.62, 28),
        mats.navy
      );
      centerHub.position.y = 0.31;
      centerHub.receiveShadow = true;
      root.add(centerHub);

      const hubScreen = createDigitalScreen(mats, {
        width: 2.25,
        height: 1.2,
        heading: 'CONNECTED GROWTH',
        lines: ['Manufacturing + Digital', 'Sustainable B2B Trade'],
        accent: 'emerald',
      });
      hubScreen.position.set(0, 1.38, 0);
      root.add(hubScreen);

      const nodes = [
        { title: 'MANUFACTURING', sub: 'Precision Output', angle: 0, accent: 'emerald' as const },
        { title: 'DIGITAL DISCOVERY', sub: 'SEO & Catalogue', angle: Math.PI / 2, accent: 'amber' as const },
        { title: 'ENQUIRY DESK', sub: 'Qualified Leads', angle: Math.PI, accent: 'terracotta' as const },
        { title: 'RETENTION LOOP', sub: 'Repeat Orders', angle: Math.PI * 1.5, accent: 'navy' as const },
      ];

      const nodeObjs: THREE.Group[] = [];
      nodes.forEach((n) => {
        const x = Math.cos(n.angle) * 3.45;
        const z = Math.sin(n.angle) * 2.35;
        const ped = createDigitalScreen(mats, {
          width: 1.85,
          height: 1.0,
          heading: n.title,
          lines: [n.sub],
          accent: n.accent,
          withStand: true,
        });
        ped.position.set(x, 0, z);
        root.add(ped);
        nodeObjs.push(ped);
      });

      const ringCurve = new THREE.CatmullRomCurve3(
        Array.from({ length: 16 }, (_, i) => {
          const a = (i / 16) * Math.PI * 2;
          return new THREE.Vector3(Math.cos(a) * 3.45, 0.56, Math.sin(a) * 2.35);
        }),
        true
      );
      root.add(
        new THREE.Mesh(
          new THREE.TubeGeometry(ringCurve, 64, 0.085, 8, true),
          mats.emerald
        )
      );

      const orbiters = [0, 0.25, 0.5, 0.75].map((off, i) => {
        const obj =
          i % 2 === 0
            ? createCartonBox(mats, 0.68)
            : createHardwareFitting('grommet', mats);
        obj.userData.offset = off;
        root.add(obj);
        return obj;
      });

      updaters.push((elapsed) => {
        hubScreen.rotation.y = Math.sin(elapsed * 0.5) * 0.35;
        orbiters.forEach((o) => {
          const t = (elapsed * 0.16 + (o.userData.offset as number)) % 1;
          ringCurve.getPointAt(t, _tmpVec);
          o.position.copy(_tmpVec);
          o.position.y += 0.1;
          o.rotation.y = elapsed;
        });
      });

      return {
        root,
        cameraPos: [0, 5.1, 8.9],
        cameraTarget: [0, 1.1, 0],
        anchors: [
          {
            id: 's13-improvements',
            targetObj: nodeObjs[2],
            worldOffset: [0, 1.9, 0],
            followTarget: false,
            fixedPos: [265, 92],
            color: '#007F73',
          },
          {
            id: 's13-discipline',
            targetObj: nodeObjs[0],
            worldOffset: [0, 1.9, 0],
            followTarget: false,
            fixedPos: [1015, 92],
            color: '#D66D40',
          },
        ],
        update: (e, d) => updaters.forEach((u) => u(e, d)),
        dispose,
      };
    }

    /* ========================================================================
       SLIDE 14: Conclusion — Complete Manufacturing Connected to Digital Growth
    ======================================================================== */
    case 14:
    default: {
      root.add(createFactoryArchitecture(mats, 15));

      const moulder = createInjectionMoulder(mats);
      moulder.group.position.set(-3.7, 0, -0.95);
      root.add(moulder.group);

      const conv = createConveyorBelt(mats, 4.8, 0.95, true);
      conv.group.position.set(-0.2, 0, 0.75);
      root.add(conv.group);

      const op = createFactoryWorker(mats, {
        helmet: true,
        vestVariant: 'emerald',
        prop: 'tablet',
      });
      op.group.position.set(-1.6, 0, 1.85);
      op.group.rotation.y = Math.PI;
      root.add(op.group);

      const shop = createMiniatureBuilding('hardware', mats);
      shop.position.set(3.8, 0, -1.75);
      shop.rotation.y = -0.35;
      root.add(shop);

      const phone = createSmartphoneRig(mats, ASSETS.screenshots.promoCreative);
      phone.position.set(3.9, 0, 1.35);
      phone.scale.setScalar(0.84);
      phone.rotation.y = -0.45;
      root.add(phone);

      const bridgeCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-2.1, 0.86, 0.75),
        new THREE.Vector3(1.4, 0.98, 0.75),
        new THREE.Vector3(3.3, 1.2, -0.15),
      ]);
      root.add(
        new THREE.Mesh(
          new THREE.TubeGeometry(bridgeCurve, 32, 0.065, 8, false),
          mats.emerald
        )
      );

      const pulseBox = createCartonBox(mats, 0.72);
      root.add(pulseBox);

      updaters.push((elapsed, delta) => {
        animateMoulder(moulder, elapsed, 0);
        animateBelt(conv, delta, 0.55);
        animateWorkerIdle(op, elapsed, 0.2, 2.7);
        phone.rotation.y = -0.45 + Math.sin(elapsed * 0.85) * 0.14;

        const t = (elapsed * 0.2) % 1;
        bridgeCurve.getPointAt(t, _tmpVec);
        pulseBox.position.copy(_tmpVec);
        pulseBox.rotation.y = elapsed;
      });

      return {
        root,
        cameraPos: [0.1, 4.9, 9.2],
        cameraTarget: [0.15, 1.2, 0],
        anchors: [
          {
            id: 's14-outcome',
            targetObj: moulder.group,
            worldOffset: [0, 2.0, 0],
            followTarget: false,
            fixedPos: [265, 92],
            color: '#007F73',
          },
          {
            id: 's14-closing',
            targetObj: phone,
            worldOffset: [0, 2.4, 0],
            followTarget: false,
            fixedPos: [1015, 92],
            color: '#E9A23B',
          },
        ],
        update: (e, d) => updaters.forEach((u) => u(e, d)),
        dispose,
      };
    }
  }
}
