import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

type ToothMode = 'enamel' | 'cutaway' | 'wireframe';

export default function Tooth3DCanvas() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [mode, setMode] = useState<ToothMode>('enamel');
  const [autoRotate, setAutoRotate] = useState<boolean>(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return false;
    }
    return true;
  });
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  const autoRotateRef = useRef(autoRotate);
  autoRotateRef.current = autoRotate;

  const setModeFnRef = useRef<((m: ToothMode) => void) | null>(null);

  useEffect(() => {
    setModeFnRef.current?.(mode);
  }, [mode]);

  useEffect(() => {
    const stage = mountRef.current;
    if (!stage) return;

    const isSoftwareGl = (() => {
      const probe = document.createElement('canvas').getContext('webgl2');
      if (!probe) return true;
      const ext = probe.getExtension('WEBGL_debug_renderer_info');
      const param = ext ? ext.UNMASKED_RENDERER_WEBGL : probe.RENDERER;
      const gpu = String(probe.getParameter(param) || '');
      probe.getExtension('WEBGL_lose_context')?.loseContext();
      return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    })();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglUnavailable(true);
      return;
    }

    const width = stage.clientWidth || 560;
    const height = stage.clientHeight || 410;

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    stage.innerHTML = '';
    stage.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    scene.environment = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 50);
    camera.position.set(0, 0.85, 5.2);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.minDistance = 3.2;
    controls.maxDistance = 8.0;
    controls.target.set(0, 0.1, 0);

    const hemiLight = new THREE.HemisphereLight(0x93c5fd, 0x0b1d3d, 0.9);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff7ed, 2.2);
    keyLight.position.set(4, 6, 5);
    keyLight.castShadow = !isSoftwareGl;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x06b6d4, 1.5);
    rimLight.position.set(-4, 2, -4);
    scene.add(rimLight);

    const molarGroup = new THREE.Group();
    scene.add(molarGroup);

    const crownGeo = new THREE.SphereGeometry(1.08, 64, 48);
    const pos = crownGeo.attributes.position;
    const v = new THREE.Vector3();
    for (let i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i);
      if (v.y < -0.25) {
        const t = Math.min(1, (-v.y - 0.25) / 0.85);
        v.x *= 1 - t * 0.28;
        v.z *= 1 - t * 0.28;
      } else {
        v.x *= 1.06;
        v.z *= 0.96;
      }
      if (v.y > 0.15) {
        const nx = v.x;
        const nz = v.z;
        const cuspSignal = Math.cos(nx * 2.55) * Math.cos(nz * 2.55);
        const centralGroove = Math.exp(-(nx * nx + nz * nz) * 3.6);
        v.y = v.y * 0.78 + 0.24 + cuspSignal * 0.12 - centralGroove * 0.22;
      }
      pos.setXYZ(i, v.x, v.y, v.z);
    }
    crownGeo.computeVertexNormals();

    const enamelMat = new THREE.MeshPhysicalMaterial({
      color: 0xf8fafc,
      roughness: 0.18,
      metalness: 0.02,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      ior: 1.62,
      transparent: false,
      opacity: 1.0,
    });
    const crownMesh = new THREE.Mesh(crownGeo, enamelMat);
    crownMesh.position.y = 0.72;
    crownMesh.castShadow = true;
    molarGroup.add(crownMesh);

    const neckGeo = new THREE.CylinderGeometry(0.76, 0.7, 0.42, 40);
    const neckMat = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      roughness: 0.38,
      metalness: 0.04,
    });
    const neckMesh = new THREE.Mesh(neckGeo, neckMat);
    neckMesh.position.y = 0.12;
    molarGroup.add(neckMesh);

    const dentinGeo = new THREE.SphereGeometry(0.74, 40, 32);
    const dentinMat = new THREE.MeshStandardMaterial({
      color: 0xe6c796,
      roughness: 0.55,
      metalness: 0.0,
    });
    const dentinMesh = new THREE.Mesh(dentinGeo, dentinMat);
    dentinMesh.scale.set(1.0, 0.9, 0.92);
    dentinMesh.position.y = 0.65;
    molarGroup.add(dentinMesh);

    const pulpGroup = new THREE.Group();
    const pulpMat = new THREE.MeshStandardMaterial({
      color: 0x06b6d4,
      emissive: 0x0891b2,
      emissiveIntensity: 0.45,
      roughness: 0.3,
    });
    const pulpChamber = new THREE.Mesh(new THREE.SphereGeometry(0.32, 24, 20), pulpMat);
    pulpChamber.position.y = 0.55;
    pulpChamber.scale.set(1.15, 0.8, 0.95);
    pulpGroup.add(pulpChamber);
    molarGroup.add(pulpGroup);

    const rootMat = new THREE.MeshStandardMaterial({
      color: 0xe7d9be,
      roughness: 0.48,
      metalness: 0.02,
    });

    const rootSpecs = [
      [new THREE.Vector3(-0.36, 0.05, 0.24), new THREE.Vector3(-0.56, -0.58, 0.34), new THREE.Vector3(-0.48, -1.28, 0.28)],
      [new THREE.Vector3(0.38, 0.05, 0.22), new THREE.Vector3(0.58, -0.56, 0.32), new THREE.Vector3(0.5, -1.25, 0.25)],
      [new THREE.Vector3(0.0, 0.05, -0.34), new THREE.Vector3(0.02, -0.6, -0.56), new THREE.Vector3(0.0, -1.32, -0.46)],
    ];

    rootSpecs.forEach((pts) => {
      const catmull = new THREE.CatmullRomCurve3(pts);
      const tubeGeo = new THREE.TubeGeometry(catmull, 24, 0.22, 18, false);
      const rPos = tubeGeo.attributes.position;
      const p = new THREE.Vector3();
      for (let i = 0; i < rPos.count; i++) {
        p.fromBufferAttribute(rPos, i);
        const taper = THREE.MathUtils.clamp((p.y + 1.35) / 1.45, 0.2, 1.0);
        const center = catmull.getPointAt(THREE.MathUtils.clamp((-p.y + 0.05) / 1.37, 0, 1));
        p.sub(center).multiplyScalar(taper).add(center);
        rPos.setXYZ(i, p.x, p.y, p.z);
      }
      tubeGeo.computeVertexNormals();

      const rootMesh = new THREE.Mesh(tubeGeo, rootMat);
      rootMesh.castShadow = true;
      molarGroup.add(rootMesh);

      const canalGeo = new THREE.TubeGeometry(catmull, 20, 0.045, 10, false);
      pulpGroup.add(new THREE.Mesh(canalGeo, pulpMat));
    });

    const ringGeo = new THREE.TorusGeometry(1.65, 0.014, 12, 96);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.32,
    });
    const orbitalRing = new THREE.Mesh(ringGeo, ringMat);
    orbitalRing.rotation.x = Math.PI / 2.2;
    orbitalRing.position.y = -0.3;
    scene.add(orbitalRing);

    setModeFnRef.current = (nextMode: ToothMode) => {
      if (nextMode === 'wireframe') {
        enamelMat.wireframe = true;
        enamelMat.transparent = false;
        enamelMat.opacity = 1.0;
        enamelMat.depthWrite = true;
        dentinMat.wireframe = true;
        rootMat.wireframe = true;
        neckMat.wireframe = true;
      } else if (nextMode === 'cutaway') {
        enamelMat.wireframe = false;
        enamelMat.transparent = true;
        enamelMat.opacity = 0.28;
        enamelMat.depthWrite = false;
        dentinMat.wireframe = false;
        rootMat.wireframe = false;
        neckMat.wireframe = false;
      } else {
        enamelMat.wireframe = false;
        enamelMat.transparent = false;
        enamelMat.opacity = 1.0;
        enamelMat.depthWrite = true;
        dentinMat.wireframe = false;
        rootMat.wireframe = false;
        neckMat.wireframe = false;
      }
      enamelMat.needsUpdate = true;
    };

    const handleResize = () => {
      const w = stage.clientWidth;
      const h = stage.clientHeight;
      if (w > 0 && h > 0) {
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }
    };
    window.addEventListener('resize', handleResize);

    const clock = new THREE.Clock();
    let frameId = 0;
    let disposed = false;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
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
    }

    function animate() {
      if (disposed) return;
      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      if (autoRotateRef.current) {
        molarGroup.rotation.y += dt * 0.45;
      }
      molarGroup.position.y = Math.sin(elapsed * 1.4) * 0.055;
      orbitalRing.rotation.z = elapsed * 0.2;

      controls.update();
      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(animate);
      } else {
        frameId = requestAnimationFrame(animate);
      }
    }

    animate();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('resize', handleResize);
      controls.dispose();
      renderer.dispose();
      stage.innerHTML = '';
    };
  }, []);

  return (
    <div className="viewer-stage card">
      <div className="viewer-canvas-wrap" ref={mountRef} aria-label="Interactive 3D anatomical molar model">
        {webglUnavailable && (
          <div className="viewer-fallback">
            <p>Interactive 3D Molar Viewport</p>
          </div>
        )}
      </div>

      <div className="viewer-controls" role="toolbar" aria-label="3D tooth view controls">
        <button
          type="button"
          className={`viewer-btn ${mode === 'enamel' ? 'is-active' : ''}`}
          onClick={() => setMode('enamel')}
        >
          Enamel
        </button>
        <button
          type="button"
          className={`viewer-btn ${mode === 'cutaway' ? 'is-active' : ''}`}
          onClick={() => setMode('cutaway')}
        >
          Cutaway
        </button>
        <button
          type="button"
          className={`viewer-btn ${mode === 'wireframe' ? 'is-active' : ''}`}
          onClick={() => setMode('wireframe')}
        >
          Wireframe
        </button>
        <button
          type="button"
          className="viewer-btn"
          aria-pressed={autoRotate}
          onClick={() => setAutoRotate((prev) => !prev)}
        >
          {autoRotate ? 'Auto-Rotate: On' : 'Auto-Rotate: Off'}
        </button>
      </div>
    </div>
  );
}
