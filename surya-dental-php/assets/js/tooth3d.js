/**
 * Surya Dental Clinic — Interactive 3D Anatomical Molar Viewport (Three.js)
 * Multi-part procedural molar crown, dentin core, pulp chamber, and 3-root anatomy.
 */

import * as THREE from 'https://unpkg.com/three@0.170.0/build/three.module.js';
import { OrbitControls } from 'https://unpkg.com/three@0.170.0/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'https://unpkg.com/three@0.170.0/examples/jsm/environments/RoomEnvironment.js';

const stage = document.getElementById('tooth3dStage');
const fallback = document.getElementById('tooth3dFallback');
const rotateToggle = document.getElementById('toothRotateToggle');
const modeButtons = document.querySelectorAll('[data-tooth-mode]');

if (stage) {
  const isSoftwareGl = (() => {
    const probe = document.createElement('canvas').getContext('webgl2');
    if (!probe) return true;
    const ext = probe.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : probe.RENDERER;
    const gpu = String(probe.getParameter(param) || '');
    probe.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  })();

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      alpha: true,
      powerPreference: 'high-performance',
    });
  } catch (err) {
    renderer = null;
  }

  if (renderer) {
    if (fallback) fallback.style.display = 'none';

    const width = stage.clientWidth || 560;
    const height = stage.clientHeight || 410;

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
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

    // 3-Point Studio Lighting Rig
    const hemiLight = new THREE.HemisphereLight(0x93c5fd, 0x0b1d3d, 0.9);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff7ed, 2.2);
    keyLight.position.set(4, 6, 5);
    keyLight.castShadow = !isSoftwareGl;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x06b6d4, 1.5);
    rimLight.position.set(-4, 2, -4);
    scene.add(rimLight);

    // Multi-part Anatomical Molar Group
    const molarGroup = new THREE.Group();
    scene.add(molarGroup);

    // 1. Sculpted Enamel Crown (multi-cusp occlusal profile)
    const crownGeo = new THREE.SphereGeometry(1.08, 64, 48);
    const pos = crownGeo.attributes.position;
    const v = new THREE.Vector3();
    for (let i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i);
      // Flatten underside toward cervical neck and widen upper crown
      if (v.y < -0.25) {
        const t = Math.min(1, (-v.y - 0.25) / 0.85);
        v.x *= 1 - t * 0.28;
        v.z *= 1 - t * 0.28;
      } else {
        v.x *= 1.06;
        v.z *= 0.96;
      }
      // Sculpt 4 molar cusps & central occlusal fossa on top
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

    // 2. Cervical Neck Collar (Cementoenamel junction)
    const neckGeo = new THREE.CylinderGeometry(0.76, 0.7, 0.42, 40);
    const neckMat = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      roughness: 0.38,
      metalness: 0.04,
    });
    const neckMesh = new THREE.Mesh(neckGeo, neckMat);
    neckMesh.position.y = 0.12;
    molarGroup.add(neckMesh);

    // 3. Inner Dentin Core (visible in cutaway mode)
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

    // 4. Pulp Chamber & Root Canals (cyan/coral clinical accent)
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

    // 5. Three Tapered Molar Roots
    const rootMat = new THREE.MeshStandardMaterial({
      color: 0xe7d9be,
      roughness: 0.48,
      metalness: 0.02,
    });

    const rootSpecs = [
      { curve: [new THREE.Vector3(-0.36, 0.05, 0.24), new THREE.Vector3(-0.56, -0.58, 0.34), new THREE.Vector3(-0.48, -1.28, 0.28)] },
      { curve: [new THREE.Vector3(0.38, 0.05, 0.22), new THREE.Vector3(0.58, -0.56, 0.32), new THREE.Vector3(0.5, -1.25, 0.25)] },
      { curve: [new THREE.Vector3(0.0, 0.05, -0.34), new THREE.Vector3(0.02, -0.6, -0.56), new THREE.Vector3(0.0, -1.32, -0.46)] },
    ];

    const rootMeshes = [];
    rootSpecs.forEach((spec) => {
      const catmull = new THREE.CatmullRomCurve3(spec.curve);
      const tubeGeo = new THREE.TubeGeometry(catmull, 24, 0.22, 18, false);
      // Taper root radius from neck to apex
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
      rootMeshes.push(rootMesh);

      const canalGeo = new THREE.TubeGeometry(catmull, 20, 0.045, 10, false);
      const canalMesh = new THREE.Mesh(canalGeo, pulpMat);
      pulpGroup.add(canalMesh);
    });

    // Subtle Orbital Clinical Ring Accent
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

    // View Mode Switching (Enamel / Cutaway / Wireframe)
    let autoRotate = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (rotateToggle) {
      rotateToggle.textContent = autoRotate ? 'Auto-Rotate: On' : 'Auto-Rotate: Off';
      rotateToggle.setAttribute('aria-pressed', String(autoRotate));
      rotateToggle.addEventListener('click', () => {
        autoRotate = !autoRotate;
        rotateToggle.textContent = autoRotate ? 'Auto-Rotate: On' : 'Auto-Rotate: Off';
        rotateToggle.setAttribute('aria-pressed', String(autoRotate));
      });
    }

    function setToothMode(mode) {
      modeButtons.forEach((btn) => {
        btn.classList.toggle('is-active', btn.getAttribute('data-tooth-mode') === mode);
      });

      if (mode === 'wireframe') {
        enamelMat.wireframe = true;
        enamelMat.transparent = false;
        enamelMat.opacity = 1.0;
        dentinMat.wireframe = true;
        rootMat.wireframe = true;
        neckMat.wireframe = true;
      } else if (mode === 'cutaway') {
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
    }

    modeButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        setToothMode(btn.getAttribute('data-tooth-mode') || 'enamel');
      });
    });

    // Resize Observer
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

    // WebGL Context Lost Safety
    renderer.domElement.addEventListener('webglcontextlost', (e) => {
      e.preventDefault();
      if (fallback) fallback.style.display = 'flex';
    });

    // Animation Loop with Software-WebGL Pacing
    const clock = new THREE.Clock();
    let frameId = 0;

    function afterDraw(cb) {
      const gl = renderer.getContext();
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function animate() {
      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      if (autoRotate) {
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
  }
}
