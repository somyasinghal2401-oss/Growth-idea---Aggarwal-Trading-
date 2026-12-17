import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { PALETTE } from '../three/materials';
import { BuiltSlideScene, SceneAnchor, buildSlideScene } from '../three/scenes';

interface ThreeStageCanvasProps {
  slideNumber: number;
  panelMapRef: React.MutableRefObject<Record<string, HTMLDivElement | null>>;
  svgLayerRef: React.MutableRefObject<SVGSVGElement | null>;
  className?: string;
}

const STAGE_W = 1280;
const STAGE_H = 720;
const _worldVec = new THREE.Vector3();
const _projVec = new THREE.Vector3();

function detectSoftwareGl(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function disposeObjectTree(root: THREE.Object3D) {
  root.traverse((obj) => {
    const mesh = obj as THREE.Mesh;
    if (mesh.geometry) {
      mesh.geometry.dispose();
    }
    const mat = mesh.material;
    if (mat) {
      const list = Array.isArray(mat) ? mat : [mat];
      list.forEach((m) => {
        const std = m as THREE.MeshStandardMaterial & { map?: THREE.Texture | null };
        if (std.map) std.map.dispose();
        m.dispose();
      });
    }
  });
}

interface LeaderNodes {
  line: SVGLineElement;
  dot: SVGCircleElement;
  anchor: SceneAnchor;
}

export const ThreeStageCanvas: React.FC<ThreeStageCanvasProps> = ({
  slideNumber,
  panelMapRef,
  svgLayerRef,
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const activeBuiltRef = useRef<BuiltSlideScene | null>(null);
  const leaderNodesRef = useRef<LeaderNodes[]>([]);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const targetLookRef = useRef<THREE.Vector3>(new THREE.Vector3(0, 1, 0));
  const baseCamPosRef = useRef<THREE.Vector3>(new THREE.Vector3(0, 4.8, 9.2));
  const [contextLost, setContextLost] = useState(false);

  const syncScreenSpaceAnchors = useRef<() => void>(() => {});
  syncScreenSpaceAnchors.current = () => {
    const camera = cameraRef.current;
    if (!camera) return;

    leaderNodesRef.current.forEach(({ line, dot, anchor }) => {
      if (anchor.targetObj) {
        anchor.targetObj.getWorldPosition(_worldVec);
      } else if (anchor.worldPos) {
        _worldVec.set(...anchor.worldPos);
      } else {
        _worldVec.set(0, 1, 0);
      }

      if (anchor.worldOffset) {
        _worldVec.x += anchor.worldOffset[0];
        _worldVec.y += anchor.worldOffset[1];
        _worldVec.z += anchor.worldOffset[2];
      }

      _projVec.copy(_worldVec).project(camera);
      const tx = Math.max(24, Math.min(STAGE_W - 24, (_projVec.x * 0.5 + 0.5) * STAGE_W));
      const ty = Math.max(24, Math.min(STAGE_H - 24, (-_projVec.y * 0.5 + 0.5) * STAGE_H));

      const panelEl = panelMapRef.current[anchor.id];
      let sx = tx;
      let sy = ty;

      if (panelEl) {
        if (anchor.followTarget) {
          const off = anchor.screenOffset ?? [0, -14];
          const px = Math.max(205, Math.min(STAGE_W - 205, tx + off[0]));
          const py = Math.max(308, Math.min(350, ty + off[1]));
          panelEl.style.transform = `translate3d(${px.toFixed(1)}px, ${py.toFixed(1)}px, 0) translate(-50%, -100%)`;
          sx = px;
          sy = py;
        } else {
          const [fx, fy] = anchor.fixedPos ?? [260, 96];
          panelEl.style.transform = `translate3d(${fx}px, ${fy}px, 0) translate(-50%, 0%)`;
          const h = panelEl.offsetHeight || 220;
          sx = fx;
          sy = fy + h;
        }
      }

      line.setAttribute('x1', sx.toFixed(1));
      line.setAttribute('y1', sy.toFixed(1));
      line.setAttribute('x2', tx.toFixed(1));
      line.setAttribute('y2', ty.toFixed(1));
      dot.setAttribute('cx', tx.toFixed(1));
      dot.setAttribute('cy', ty.toFixed(1));
    });
  };

  // Initialize persistent WebGLRenderer + Studio Rig once
  useEffect(() => {
    const mountEl = containerRef.current;
    if (!mountEl) return;

    const isSoftwareGl = detectSoftwareGl();
    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.06;
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2)
    );
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';

    mountEl.innerHTML = '';
    mountEl.appendChild(renderer.domElement);

    const onLost = (e: Event) => {
      e.preventDefault();
      setContextLost(true);
    };
    const onRestored = () => {
      setContextLost(false);
    };
    renderer.domElement.addEventListener('webglcontextlost', onLost);
    renderer.domElement.addEventListener('webglcontextrestored', onRestored);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(PALETTE.ivoryBg);
    scene.fog = new THREE.Fog(PALETTE.ivoryBg, 18, 36);
    sceneRef.current = scene;

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTex = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    pmremGenerator.dispose();

    // 3-Point Warm/Cool Studio Rig
    const hemi = new THREE.HemisphereLight(0xf3f7fc, 0xe4dac4, 0.82);
    hemi.position.set(0, 14, 0);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfff4e0, 1.5);
    keyLight.position.set(7.5, 11.5, 8.5);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 34;
    keyLight.shadow.camera.left = -10;
    keyLight.shadow.camera.right = 10;
    keyLight.shadow.camera.top = 10;
    keyLight.shadow.camera.bottom = -10;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xd9eafc, 0.68);
    rimLight.position.set(-7.5, 6.5, -6.5);
    scene.add(rimLight);

    const width = Math.max(1, mountEl.clientWidth);
    const height = Math.max(1, mountEl.clientHeight);
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 65);
    camera.position.copy(baseCamPosRef.current);
    camera.lookAt(targetLookRef.current);
    cameraRef.current = camera;
    renderer.setSize(width, height, false);

    const handleResize = () => {
      if (!mountEl) return;
      const w = Math.max(1, mountEl.clientWidth);
      const h = Math.max(1, mountEl.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    const ro = new ResizeObserver(handleResize);
    ro.observe(mountEl);

    const clock = new THREE.Clock();
    let frameId = 0;
    let disposed = false;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (gl && typeof gl.fenceSync === 'function') {
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (disposed) return;
          const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
          if (state === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 5);
          } else {
            if (sync) gl.deleteSync(sync);
            frameId = window.setTimeout(cb, 80);
          }
        };
        frameId = window.setTimeout(poll, 5);
      } else {
        frameId = window.setTimeout(cb, 80);
      }
    }

    function tick() {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.1);
      const elapsed = clock.getElapsedTime();

      if (activeBuiltRef.current) {
        activeBuiltRef.current.update(elapsed, delta);
      }

      const base = baseCamPosRef.current;
      camera.position.set(
        base.x + Math.sin(elapsed * 0.24) * 0.26,
        base.y + Math.cos(elapsed * 0.19) * 0.11,
        base.z
      );
      camera.lookAt(targetLookRef.current);
      camera.updateMatrixWorld();

      syncScreenSpaceAnchors.current();
      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    if (isSoftwareGl) {
      frameId = window.setTimeout(tick, 16);
    } else {
      frameId = requestAnimationFrame(tick);
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      ro.disconnect();
      renderer.domElement.removeEventListener('webglcontextlost', onLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onRestored);
      if (activeBuiltRef.current) {
        scene.remove(activeBuiltRef.current.root);
        disposeObjectTree(activeBuiltRef.current.root);
        activeBuiltRef.current.dispose();
        activeBuiltRef.current = null;
      }
      envTex.dispose();
      renderer.dispose();
    };
  }, []);

  // Swap 3D Scene & Rebuild SVG Leader Connectors on slideNumber change
  useEffect(() => {
    const scene = sceneRef.current;
    const camera = cameraRef.current;
    if (!scene || !camera) return;

    if (activeBuiltRef.current) {
      scene.remove(activeBuiltRef.current.root);
      disposeObjectTree(activeBuiltRef.current.root);
      activeBuiltRef.current.dispose();
      activeBuiltRef.current = null;
    }

    const built = buildSlideScene(slideNumber);
    activeBuiltRef.current = built;
    scene.add(built.root);

    baseCamPosRef.current.set(...built.cameraPos);
    targetLookRef.current.set(...built.cameraTarget);
    camera.position.copy(baseCamPosRef.current);
    camera.lookAt(targetLookRef.current);
    camera.updateMatrixWorld();

    // Build SVG leader connectors matching built.anchors
    const svgEl = svgLayerRef.current;
    leaderNodesRef.current = [];
    if (svgEl) {
      svgEl.innerHTML = '';
      const ns = 'http://www.w3.org/2000/svg';
      built.anchors.forEach((anchor) => {
        const stroke = anchor.color ?? '#007F73';
        const line = document.createElementNS(ns, 'line');
        line.setAttribute('stroke', stroke);
        line.setAttribute('stroke-width', '2');
        line.setAttribute('stroke-opacity', '0.82');
        line.setAttribute('stroke-dasharray', '4 3');

        const dot = document.createElementNS(ns, 'circle');
        dot.setAttribute('r', '4.5');
        dot.setAttribute('fill', stroke);
        dot.setAttribute('stroke', '#FAF7EF');
        dot.setAttribute('stroke-width', '2');

        svgEl.appendChild(line);
        svgEl.appendChild(dot);
        leaderNodesRef.current.push({ line, dot, anchor });
      });
    }

    // Immediate sync after React mounts the slide's overlay panels
    const rafId = requestAnimationFrame(() => syncScreenSpaceAnchors.current());
    return () => cancelAnimationFrame(rafId);
  }, [slideNumber, svgLayerRef]);

  return (
    <div className={`relative w-full h-full bg-[#FAF7EF] ${className}`}>
      <div ref={containerRef} className="w-full h-full" />
      {contextLost && (
        <div className="absolute inset-0 bg-[#FAF7EF] flex items-center justify-center p-6 text-center">
          <div className="text-lg font-bold text-[#142B4A]">
            Restoring interactive 3D environment...
          </div>
        </div>
      )}
    </div>
  );
};
