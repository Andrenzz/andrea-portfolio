import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

export type ProjectTwinId = "pengecatan" | "pengisi-botol" | "penutup-botol";

interface ProjectTwinSceneProps {
  projectId: ProjectTwinId;
  theme: "dark" | "light";
}

export function ProjectTwinScene({ projectId, theme }: ProjectTwinSceneProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const [paused, setPaused] = useState<boolean>(() => {
    if (typeof window === "undefined" || !window.matchMedia) return false;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });
  const [stageLabel, setStageLabel] = useState<string>("INISIALISASI");
  const [webglStatus, setWebglStatus] = useState<"loading" | "ready" | "error">("loading");

  const pausedRef = useRef<boolean>(paused);
  const themeRef = useRef<"dark" | "light">(theme);
  const cycleTimeRef = useRef<number>(0);
  const yawOffsetRef = useRef<number>(0);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const container = hostRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
    } catch {
      queueMicrotask(() => setWebglStatus("error"));
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 16 / 9, 0.1, 60);
    let userYaw = 0;
    let isDragging = false;
    let lastX = 0;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const resize = () => {
      const w = container.clientWidth || 640;
      const h = container.clientHeight || 360;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    resize();

    const ambient = new THREE.AmbientLight(0xffffff, 0.78);
    const dirLight = new THREE.DirectionalLight(0xfff7ed, 1.35);
    dirLight.position.set(4.5, 6.5, 5);
    dirLight.castShadow = true;
    const fillLight = new THREE.DirectionalLight(0x93c5fd, 0.42);
    fillLight.position.set(-4, 3, -3);
    scene.add(ambient, dirLight, fillLight);

    const steelMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.36, metalness: 0.72 });
    const darkMat = new THREE.MeshStandardMaterial({ color: 0x1e252c, roughness: 0.52, metalness: 0.3 });
    const beltMat = new THREE.MeshStandardMaterial({ color: 0x11161c, roughness: 0.85, metalness: 0.1 });
    const accentMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.35, metalness: 0.5 });

    // Shared industrial conveyor bed
    const bed = new THREE.Mesh(new THREE.BoxGeometry(6.2, 0.22, 1.35), steelMat);
    bed.position.set(0, -0.82, 0);
    bed.receiveShadow = true;
    const belt = new THREE.Mesh(new THREE.BoxGeometry(5.9, 0.12, 0.92), beltMat);
    belt.position.set(0, -0.68, 0);
    belt.receiveShadow = true;
    scene.add(bed, belt);

    const stationFrame = new THREE.Group();
    scene.add(stationFrame);

    const postL = new THREE.Mesh(new THREE.BoxGeometry(0.16, 1.85, 0.16), steelMat);
    postL.position.set(-0.2, 0.15, -0.58);
    const postR = new THREE.Mesh(new THREE.BoxGeometry(0.16, 1.85, 0.16), steelMat);
    postR.position.set(0.6, 0.15, -0.58);
    const topBeam = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.16, 0.85), steelMat);
    topBeam.position.set(0.2, 1.05, -0.2);
    stationFrame.add(postL, postR, topBeam);

    // Project-specific mechanical assemblies
    let updateTwin: (t: number) => string;
    cycleTimeRef.current = 0;

    if (projectId === "pengecatan") {
      // Sensor gate (length) + Load cell pad (weight) + Spray nozzle gantry
      const sensorGate = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.85, 1.05), darkMat);
      sensorGate.position.set(-1.35, -0.22, 0);
      const weighPad = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.06, 0.88), accentMat);
      weighPad.position.set(-0.65, -0.6, 0);

      const sprayHead = new THREE.Group();
      const nozzleHousing = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.1, 0.42, 14), darkMat);
      const sprayConeMat = new THREE.MeshStandardMaterial({
        color: 0x38bdf8,
        emissive: 0x0284c7,
        emissiveIntensity: 0.9,
        transparent: true,
        opacity: 0.42,
      });
      const sprayCone = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.68, 16), sprayConeMat);
      sprayCone.position.set(0, -0.45, 0);
      sprayHead.add(nozzleHousing, sprayCone);
      sprayHead.position.set(0.25, 0.65, 0);

      const workPartMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.4, metalness: 0.45 });
      const workPart = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.42, 0.48), workPartMat);
      workPart.position.set(-2.3, -0.41, 0);
      workPart.castShadow = true;

      scene.add(sensorGate, weighPad, sprayHead, workPart);

      updateTwin = (t: number) => {
        const phase = t % 6.0;
        if (phase < 1.8) {
          workPart.position.x = -2.3 + (phase / 1.8) * 1.65;
          workPartMat.color.setHex(0x94a3b8);
          sprayCone.visible = false;
          sprayHead.position.y = 0.65;
          return "DETEKSI PANJANG & BERAT";
        }
        if (phase < 2.6) {
          workPart.position.x = -0.65 + ((phase - 1.8) / 0.8) * 0.9;
          sprayCone.visible = false;
          return "POSISI STASIUN CAT";
        }
        if (phase < 4.3) {
          workPart.position.x = 0.25;
          const sprayProgress = (phase - 2.6) / 1.7;
          sprayHead.position.y = 0.42 - Math.sin(sprayProgress * Math.PI) * 0.14;
          sprayCone.visible = true;
          workPartMat.color.lerpColors(new THREE.Color(0x94a3b8), new THREE.Color(0xf59e0b), sprayProgress);
          return "PENYEMPROTAN OTOMATIS";
        }
        workPart.position.x = 0.25 + ((phase - 4.3) / 1.7) * 2.15;
        sprayCone.visible = false;
        sprayHead.position.y = 0.65;
        workPartMat.color.setHex(0xf59e0b);
        return "KONVEYOR KELUAR SELESAI";
      };
    } else if (projectId === "pengisi-botol") {
      // Translucent bottle + rising liquid column + descending filler nozzle
      const bottleShellMat = new THREE.MeshStandardMaterial({
        color: 0xe2e8f0,
        roughness: 0.18,
        metalness: 0.1,
        transparent: true,
        opacity: 0.45,
      });
      const liquidMat = new THREE.MeshStandardMaterial({
        color: 0x0ea5e9,
        emissive: 0x0284c7,
        emissiveIntensity: 0.35,
        roughness: 0.2,
      });

      const bottleGroup = new THREE.Group();
      const bottleBody = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.68, 20), bottleShellMat);
      const bottleNeck = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.16, 0.18, 16), bottleShellMat);
      bottleNeck.position.y = 0.42;
      const liquid = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.21, 0.56, 18), liquidMat);
      liquid.position.y = -0.04;
      bottleGroup.add(bottleBody, bottleNeck, liquid);
      bottleGroup.position.set(-2.3, -0.28, 0);

      const nozzleHead = new THREE.Group();
      const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.035, 0.62, 12), steelMat);
      const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.18, 16), accentMat);
      collar.position.y = 0.2;
      nozzleHead.add(pipe, collar);
      nozzleHead.position.set(0.2, 0.72, 0);

      const clampL = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.26, 0.22), accentMat);
      clampL.position.set(0.2, -0.34, -0.45);
      const clampR = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.26, 0.22), accentMat);
      clampR.position.set(0.2, -0.34, 0.45);

      scene.add(bottleGroup, nozzleHead, clampL, clampR);

      updateTwin = (t: number) => {
        const phase = t % 6.2;
        if (phase < 1.8) {
          bottleGroup.position.x = -2.3 + (phase / 1.8) * 2.5;
          liquid.scale.y = 0.05;
          liquid.position.y = -0.3;
          nozzleHead.position.y = 0.72;
          clampL.position.z = -0.45;
          clampR.position.z = 0.45;
          return "BOTOL MASUK KONVEYOR";
        }
        if (phase < 2.5) {
          bottleGroup.position.x = 0.2;
          const p = (phase - 1.8) / 0.7;
          clampL.position.z = -0.45 + p * 0.16;
          clampR.position.z = 0.45 - p * 0.16;
          nozzleHead.position.y = 0.72 - p * 0.32;
          return "PENJEPIT & NOZZLE TURUN";
        }
        if (phase < 4.5) {
          bottleGroup.position.x = 0.2;
          clampL.position.z = -0.29;
          clampR.position.z = 0.29;
          nozzleHead.position.y = 0.4;
          const fill = (phase - 2.5) / 2.0;
          liquid.scale.y = Math.max(0.05, fill);
          liquid.position.y = -0.32 + fill * 0.28;
          return "PENGISIAN CAIRAN OTOMATIS";
        }
        const exitP = (phase - 4.5) / 1.7;
        clampL.position.z = -0.29 - Math.min(1, exitP * 2) * 0.16;
        clampR.position.z = 0.29 + Math.min(1, exitP * 2) * 0.16;
        nozzleHead.position.y = 0.4 + Math.min(1, exitP * 2) * 0.32;
        liquid.scale.y = 1;
        liquid.position.y = -0.04;
        bottleGroup.position.x = 0.2 + exitP * 2.25;
        return "LEPAS PENJEPIT & KELUAR";
      };
    } else {
      // Penutup Botol Otomatis: filled bottle + descending capper chuck + rotating cap
      const bottleShellMat = new THREE.MeshStandardMaterial({
        color: 0xe2e8f0,
        roughness: 0.2,
        transparent: true,
        opacity: 0.48,
      });
      const liquidMat = new THREE.MeshStandardMaterial({ color: 0x0ea5e9, roughness: 0.25 });
      const capMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.32, metalness: 0.4 });

      const bottleGroup = new THREE.Group();
      const body = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.68, 20), bottleShellMat);
      const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.16, 0.18, 16), bottleShellMat);
      neck.position.y = 0.42;
      const liquid = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.21, 0.54, 18), liquidMat);
      liquid.position.y = -0.05;
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.125, 0.125, 0.11, 16), capMat);
      cap.position.y = 0.54;
      bottleGroup.add(body, neck, liquid, cap);
      bottleGroup.position.set(-2.3, -0.28, 0);

      const capperHead = new THREE.Group();
      const spindle = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.55, 14), steelMat);
      const chuck = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.15, 0.18, 16), darkMat);
      chuck.position.y = -0.24;
      capperHead.add(spindle, chuck);
      capperHead.position.set(0.2, 0.72, 0);

      scene.add(bottleGroup, capperHead);

      updateTwin = (t: number) => {
        const phase = t % 6.0;
        if (phase < 1.8) {
          bottleGroup.position.x = -2.3 + (phase / 1.8) * 2.5;
          cap.visible = false;
          capperHead.position.y = 0.72;
          return "BOTOL TERISI MENUJU STASIUN";
        }
        if (phase < 2.7) {
          bottleGroup.position.x = 0.2;
          const p = (phase - 1.8) / 0.9;
          cap.visible = true;
          cap.position.y = 0.72 - p * 0.18;
          capperHead.position.y = 0.72 - p * 0.34;
          return "PENEMPATAN TUTUP BOTOL";
        }
        if (phase < 4.2) {
          bottleGroup.position.x = 0.2;
          cap.visible = true;
          cap.position.y = 0.54;
          capperHead.position.y = 0.38;
          capperHead.rotation.y += 0.25;
          return "PENGUNCIAN TUTUP BERPUTAR";
        }
        const exitP = (phase - 4.2) / 1.8;
        cap.visible = true;
        cap.position.y = 0.54;
        capperHead.position.y = 0.38 + Math.min(1, exitP * 2) * 0.34;
        bottleGroup.position.x = 0.2 + exitP * 2.25;
        return "BOTOL TERTUTUP KELUAR";
      };
    }

    const dom = renderer.domElement;
    const onDown = (e: PointerEvent) => {
      isDragging = true;
      lastX = e.clientX;
      dom.setPointerCapture(e.pointerId);
    };
    const onMove = (e: PointerEvent) => {
      if (!isDragging) return;
      userYaw += (e.clientX - lastX) * 0.008;
      lastX = e.clientX;
    };
    const onUp = (e: PointerEvent) => {
      isDragging = false;
      if (dom.hasPointerCapture(e.pointerId)) {
        dom.releasePointerCapture(e.pointerId);
      }
    };
    dom.addEventListener("pointerdown", onDown);
    dom.addEventListener("pointermove", onMove);
    dom.addEventListener("pointerup", onUp);
    dom.addEventListener("pointercancel", onUp);

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);

    let rafId = 0;
    let lastTime = performance.now();
    let lastLabelPush = 0;

    queueMicrotask(() => setWebglStatus("ready"));

    const renderLoop = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      scene.background = new THREE.Color(themeRef.current === "dark" ? 0x080a0d : 0xe7ecef);

      if (!pausedRef.current) {
        cycleTimeRef.current += dt;
      }

      const label = updateTwin(cycleTimeRef.current);

      const angle = 0.52 + userYaw + yawOffsetRef.current;
      const radius = 5.65;
      camera.position.set(Math.sin(angle) * radius, 2.05, Math.cos(angle) * radius);
      camera.lookAt(0, -0.05, 0);

      renderer.render(scene, camera);

      if (now - lastLabelPush > 150) {
        lastLabelPush = now;
        setStageLabel(label);
      }

      rafId = requestAnimationFrame(renderLoop);
    };

    rafId = requestAnimationFrame(renderLoop);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      dom.removeEventListener("pointerdown", onDown);
      dom.removeEventListener("pointermove", onMove);
      dom.removeEventListener("pointerup", onUp);
      dom.removeEventListener("pointercancel", onUp);
      renderer.dispose();
    };
  }, [projectId]);

  return (
    <div className="viewport-shell" aria-label={`Simulasi 3D ${projectId}`}>
      <div className="viewport-header">
        <span className="status-indicator">
          <span className={`status-led ${paused ? "is-step" : "is-run"}`} aria-hidden="true" />
          <span>TAHAP: {stageLabel}</span>
        </span>
        <span className="mono-tag">Digital Twin 3D</span>
      </div>

      <div className="viewport-canvas-wrap is-twin">
        <div
          ref={hostRef}
          className="viewport-canvas-host"
          role="img"
          aria-label={`Simulasi mesin 3D interaktif untuk proyek ${projectId}`}
        />
        {webglStatus === "loading" && (
          <div className="viewport-state-overlay" role="status">
            <span className="mono-tag">Menyiapkan simulasi 3D mesin...</span>
          </div>
        )}
        {webglStatus === "error" && (
          <div className="viewport-state-overlay" role="alert">
            <strong>Simulasi WebGL tidak tersedia</strong>
            <span>Silakan buka tab Video Demonstrasi untuk melihat rekaman asli proyek.</span>
          </div>
        )}
      </div>

      <div className="viewport-toolbar">
        <div className="control-group">
          <button
            type="button"
            className="ctrl-btn"
            onClick={() => setPaused((p) => !p)}
            aria-pressed={paused}
          >
            {paused ? "Jalankan 3D" : "Jeda 3D"}
          </button>
          <button
            type="button"
            className="ctrl-btn"
            onClick={() => {
              cycleTimeRef.current = 0;
            }}
          >
            Reset Siklus
          </button>
        </div>

        <div className="control-group">
          <button
            type="button"
            className="ctrl-btn"
            onClick={() => {
              yawOffsetRef.current -= 0.35;
            }}
          >
            Putar Kiri
          </button>
          <button
            type="button"
            className="ctrl-btn"
            onClick={() => {
              yawOffsetRef.current += 0.35;
            }}
          >
            Putar Kanan
          </button>
        </div>
      </div>
    </div>
  );
}
