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
    const chromeMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.22, metalness: 0.88 });
    const darkMat = new THREE.MeshStandardMaterial({ color: 0x1e252c, roughness: 0.52, metalness: 0.3 });
    const beltMat = new THREE.MeshStandardMaterial({ color: 0x11161c, roughness: 0.85, metalness: 0.1 });
    const accentMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.35, metalness: 0.5 });
    const brassMat = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.25, metalness: 0.85 });

    // Precision industrial conveyor bed, legs, rails, end rollers, AC motor & HMI pedestal
    const bed = new THREE.Mesh(new THREE.BoxGeometry(6.1, 0.22, 1.38), steelMat);
    bed.position.set(0, -0.82, 0);
    bed.receiveShadow = true;
    const belt = new THREE.Mesh(new THREE.BoxGeometry(5.95, 0.12, 0.92), beltMat);
    belt.position.set(0, -0.65, 0);
    belt.receiveShadow = true;
    const railF = new THREE.Mesh(new THREE.BoxGeometry(5.95, 0.14, 0.06), chromeMat);
    railF.position.set(0, -0.58, 0.52);
    const railB = new THREE.Mesh(new THREE.BoxGeometry(5.95, 0.14, 0.06), chromeMat);
    railB.position.set(0, -0.58, -0.52);

    const rGeo = new THREE.CylinderGeometry(0.11, 0.11, 1.0, 16);
    rGeo.rotateX(Math.PI / 2);
    const endRollerL = new THREE.Mesh(rGeo, chromeMat);
    endRollerL.position.set(-3.16, -0.65, 0);
    const endRollerR = new THREE.Mesh(rGeo, chromeMat);
    endRollerR.position.set(3.16, -0.65, 0);
    const acMotor = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.42, 14), darkMat);
    acMotor.rotation.x = Math.PI / 2;
    acMotor.position.set(2.55, -0.82, -0.88);
    scene.add(bed, belt, railF, railB, endRollerL, endRollerR, acMotor);

    for (const [lx, lz] of [
      [-2.6, -0.52],
      [2.6, -0.52],
      [-2.6, 0.52],
      [2.6, 0.52],
    ]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.52, 0.14), darkMat);
      leg.position.set(lx, -1.19, lz);
      scene.add(leg);
    }

    // Compact HMI operator pedestal at back-left (grounded solidly to floor y=-1.45)
    const hmiPost = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.065, 1.66, 12), darkMat);
    hmiPost.position.set(-2.55, -0.62, -0.92);
    const hmiFoot = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.06, 0.36), darkMat);
    hmiFoot.position.set(-2.55, -1.42, -0.92);
    const hmiCase = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.52, 0.08), darkMat);
    hmiCase.position.set(-2.55, 0.4, -0.86);
    hmiCase.rotation.x = -0.25;
    const hmiScreen = new THREE.Mesh(
      new THREE.BoxGeometry(0.64, 0.4, 0.02),
      new THREE.MeshStandardMaterial({ color: 0x0284c7, emissive: 0x0369a1, emissiveIntensity: 0.65 }),
    );
    hmiScreen.position.set(-2.55, 0.4, -0.815);
    hmiScreen.rotation.x = -0.25;
    scene.add(hmiPost, hmiFoot, hmiCase, hmiScreen);

    const stationFrame = new THREE.Group();
    scene.add(stationFrame);

    const postL = new THREE.Mesh(new THREE.BoxGeometry(0.16, 1.78, 0.16), steelMat);
    postL.position.set(-0.2, 0.18, -0.62);
    const postR = new THREE.Mesh(new THREE.BoxGeometry(0.16, 1.78, 0.16), steelMat);
    postR.position.set(0.6, 0.18, -0.62);
    const topBeam = new THREE.Mesh(new THREE.BoxGeometry(1.48, 0.16, 0.9), steelMat);
    topBeam.position.set(0.2, 1.15, -0.2);
    stationFrame.add(postL, postR, topBeam);

    // Project-specific mechanical assemblies (strictly zero interpenetration)
    let updateTwin: (t: number) => string;
    cycleTimeRef.current = 0;

    if (projectId === "pengecatan") {
      // Open Arch Optical Sensor Portal (outside rails z = +-0.58) + Weighing Scale + Guillotine Cutter + HVLP Spray Gun
      const sensorArch = new THREE.Group();
      const sPostL = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.04, 0.12), darkMat);
      sPostL.position.set(0, -0.19, -0.58);
      const sPostR = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.04, 0.12), darkMat);
      sPostR.position.set(0, -0.19, 0.58);
      const sBridge = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.12, 1.3), darkMat);
      sBridge.position.set(0, 0.39, 0);
      const sLens = new THREE.Mesh(
        new THREE.CylinderGeometry(0.04, 0.04, 0.06, 10),
        new THREE.MeshStandardMaterial({ color: 0x22c55e, emissive: 0x22c55e, emissiveIntensity: 1.2 }),
      );
      sLens.position.set(0, 0.31, 0);
      sensorArch.add(sPostL, sPostR, sBridge, sLens);
      sensorArch.position.set(-1.55, 0, 0);

      // Flush stainless weigh pad on belt top (-0.59 -> pad center -0.583, top -0.576)
      const weighPad = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.014, 0.86), chromeMat);
      weighPad.position.set(-0.65, -0.583, 0);

      // Guillotine Cutter Assembly above -0.155 slab top + vertical mount to topBeam (bottom 1.07)
      const cutterFrame = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.12, 0.9), steelMat);
      cutterFrame.position.set(-0.4, 0.65, 0);
      const cutterMount = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.36, 0.14), steelMat);
      cutterMount.position.set(-0.4, 0.89, 0);
      const cutterBlade = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.42, 0.72), chromeMat);
      cutterBlade.position.set(-0.4, 0.36, 0);

      // HVLP Spray Head with top pressurized cup + mounting rod + nozzle + cone strictly stopping at -0.155
      const sprayHead = new THREE.Group();
      const nozzleHousing = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.09, 0.34, 14), darkMat);
      const paintCup = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.09, 0.24, 14), accentMat);
      paintCup.position.set(-0.14, 0.14, 0);
      const brassTip = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.025, 0.12, 12), brassMat);
      brassTip.position.set(0, -0.22, 0);
      const sprayConeMat = new THREE.MeshStandardMaterial({
        color: 0x38bdf8,
        emissive: 0x0284c7,
        emissiveIntensity: 0.9,
        transparent: true,
        opacity: 0.42,
      });
      const sprayCone = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.56, 16), sprayConeMat);
      sprayCone.position.set(0, -0.54, 0);
      sprayHead.add(nozzleHousing, paintCup, brassTip, sprayCone);
      sprayHead.position.set(0.25, 0.78, 0);
      const sprayMountRod = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.24, 12), chromeMat);
      sprayMountRod.position.set(0.25, 0.96, 0);

      // Workpiece height 0.42 -> center -0.365 (bottom -0.575 cleanly clears weighPad -0.576, top -0.155)
      const workPartMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.4, metalness: 0.45 });
      const workPart = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.42, 0.48), workPartMat);
      workPart.position.set(-2.3, -0.365, 0);
      workPart.castShadow = true;

      scene.add(sensorArch, weighPad, cutterFrame, cutterMount, cutterBlade, sprayHead, sprayMountRod, workPart);

      updateTwin = (t: number) => {
        const phase = t % 6.0;
        if (phase < 1.8) {
          workPart.position.x = -2.3 + (phase / 1.8) * 1.65;
          workPartMat.color.setHex(0x94a3b8);
          cutterBlade.position.y = 0.36;
          sprayCone.visible = false;
          sprayHead.position.y = 0.78;
          return "DETEKSI PANJANG & BERAT";
        }
        if (phase < 2.6) {
          const p = (phase - 1.8) / 0.8;
          workPart.position.x = -0.65 + p * 0.9;
          cutterBlade.position.y = 0.36 - Math.sin(p * Math.PI) * 0.28; // bottom = 0.08 - 0.21 = -0.13 (+0.025 above slab -0.155)
          sprayCone.visible = false;
          return "PEMOTONGAN & POSISI STASIUN";
        }
        if (phase < 4.3) {
          workPart.position.x = 0.25;
          cutterBlade.position.y = 0.36;
          const sprayProgress = (phase - 2.6) / 1.7;
          sprayHead.position.y = 0.72 - Math.sin(sprayProgress * Math.PI) * 0.05; // cone bottom >= -0.15
          sprayCone.visible = true;
          workPartMat.color.lerpColors(new THREE.Color(0x94a3b8), new THREE.Color(0xf59e0b), sprayProgress);
          return "PENYEMPROTAN OTOMATIS";
        }
        workPart.position.x = 0.25 + ((phase - 4.3) / 1.7) * 2.15;
        sprayCone.visible = false;
        sprayHead.position.y = 0.78;
        workPartMat.color.setHex(0xf59e0b);
        return "KONVEYOR KELUAR SELESAI";
      };
    } else if (projectId === "pengisi-botol") {
      // Multi-part translucent PET bottle (bottom -0.59, mouth +0.33) + clamps clearing glass + nozzle strictly > +0.33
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
      const shoulder = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.24, 0.14, 18), bottleShellMat);
      shoulder.position.y = 0.41;
      const bottleNeck = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.1, 16), bottleShellMat);
      bottleNeck.position.y = 0.53;
      const neckRing = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.028, 16), bottleShellMat);
      neckRing.position.y = 0.505;
      const liquid = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.56, 18), liquidMat);
      liquid.position.y = -0.04;
      bottleGroup.add(bottleBody, shoulder, bottleNeck, neckRing, liquid);
      bottleGroup.position.set(-2.3, -0.25, 0);

      const nozzleHead = new THREE.Group();
      const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.028, 0.44, 12), chromeMat);
      const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.16, 16), accentMat);
      collar.position.y = 0.2;
      const fitting = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.08, 12), brassMat);
      fitting.position.y = 0.32;
      nozzleHead.add(pipe, collar, fitting);
      nozzleHead.position.set(0.2, 0.9, 0);

      const guideRodL = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.56, 10), chromeMat);
      guideRodL.position.set(0.02, 0.78, 0);
      const guideRodR = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.56, 10), chromeMat);
      guideRodR.position.set(0.38, 0.78, 0);

      const liquidStream = new THREE.Mesh(
        new THREE.CylinderGeometry(0.018, 0.018, 0.52, 10),
        new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x38bdf8, emissiveIntensity: 0.9 }),
      );
      liquidStream.position.set(0.2, 0.1, 0);
      liquidStream.visible = false;

      // Clamps stop at z = +-0.37 (inner face 0.26 > bottle radius 0.24, zero clipping)
      const clampL = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.26, 0.22), accentMat);
      clampL.position.set(0.2, -0.34, -0.54);
      const clampR = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.26, 0.22), accentMat);
      clampR.position.set(0.2, -0.34, 0.54);

      scene.add(bottleGroup, nozzleHead, guideRodL, guideRodR, liquidStream, clampL, clampR);

      updateTwin = (t: number) => {
        const phase = t % 6.2;
        if (phase < 1.8) {
          bottleGroup.position.x = -2.3 + (phase / 1.8) * 2.5;
          liquid.scale.y = 0.05;
          liquid.position.y = -0.32 + (0.05 * 0.56) / 2;
          nozzleHead.position.y = 0.9;
          liquidStream.visible = false;
          clampL.position.z = -0.54;
          clampR.position.z = 0.54;
          return "BOTOL MASUK KONVEYOR";
        }
        if (phase < 2.5) {
          bottleGroup.position.x = 0.2;
          const p = (phase - 1.8) / 0.7;
          clampL.position.z = -0.54 + p * 0.17;
          clampR.position.z = 0.54 - p * 0.17;
          nozzleHead.position.y = 0.9 - p * 0.32; // bottom tip drops 0.68 -> 0.36 (+0.03 above mouth +0.33)
          liquidStream.visible = false;
          return "PENJEPIT & NOZZLE TURUN";
        }
        if (phase < 4.5) {
          bottleGroup.position.x = 0.2;
          clampL.position.z = -0.37;
          clampR.position.z = 0.37;
          nozzleHead.position.y = 0.58;
          const fill = (phase - 2.5) / 2.0;
          const sy = Math.max(0.05, fill);
          liquid.scale.y = sy;
          liquid.position.y = -0.32 + (sy * 0.56) / 2;
          const liqWorldTop = -0.25 + liquid.position.y + (sy * 0.56) / 2;
          const nozzleTip = 0.36;
          const streamH = Math.max(0.04, nozzleTip - liqWorldTop);
          liquidStream.scale.y = streamH / 0.52;
          liquidStream.position.y = liqWorldTop + streamH / 2;
          liquidStream.visible = true;
          return "PENGISIAN CAIRAN OTOMATIS";
        }
        const exitP = (phase - 4.5) / 1.7;
        liquidStream.visible = false;
        clampL.position.z = -0.37 - Math.min(1, exitP * 2) * 0.17;
        clampR.position.z = 0.37 + Math.min(1, exitP * 2) * 0.17;
        nozzleHead.position.y = 0.58 + Math.min(1, exitP * 2) * 0.32;
        liquid.scale.y = 1;
        liquid.position.y = -0.04;
        bottleGroup.position.x = 0.2 + exitP * 2.25;
        return "LEPAS PENJEPIT & KELUAR";
      };
    } else {
      // Penutup Botol Otomatis: Multi-part filled bottle + side-retracting stopper + rotary capper kissing cap (+0.01)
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
      const shoulder = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.24, 0.14, 18), bottleShellMat);
      shoulder.position.y = 0.41;
      const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.1, 16), bottleShellMat);
      neck.position.y = 0.53;
      const liquid = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.54, 18), liquidMat);
      liquid.position.y = -0.05;
      // Seated cap (h=0.09) at local y=0.625 -> world [0.33, 0.42] (top +0.42)
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.125, 0.125, 0.09, 16), capMat);
      cap.position.y = 0.625;
      bottleGroup.add(body, shoulder, neck, liquid, cap);
      bottleGroup.position.set(-2.3, -0.25, 0);

      // Sideways-retracting pneumatic stopper strictly ahead of bottle (x=0.56 > 0.2+0.24=0.44)
      const stopper = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.42, 0.52), new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.35 }));
      stopper.position.set(0.56, -0.28, -0.66);

      const capperHead = new THREE.Group();
      const spindle = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.5, 14), chromeMat);
      const chuck = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.15, 0.18, 16), darkMat);
      chuck.position.y = -0.24; // chuck bottom = local -0.33
      capperHead.add(spindle, chuck);
      capperHead.position.set(0.2, 1.02, 0);

      scene.add(bottleGroup, stopper, capperHead);

      updateTwin = (t: number) => {
        const phase = t % 6.0;
        if (phase < 1.8) {
          bottleGroup.position.x = -2.3 + (phase / 1.8) * 2.5;
          stopper.position.z = phase > 1.2 ? -0.66 + ((phase - 1.2) / 0.6) * 0.66 : -0.66;
          cap.visible = false;
          capperHead.position.y = 1.02;
          return "BOTOL TERISI MENUJU STASIUN";
        }
        if (phase < 2.7) {
          bottleGroup.position.x = 0.2;
          stopper.position.z = 0;
          const p = (phase - 1.8) / 0.9;
          cap.visible = true;
          cap.position.y = 0.86 - p * 0.235;
          capperHead.position.y = 1.02 - p * 0.26; // down to 0.76 (chuck bottom = +0.43, +0.01 above cap top +0.42!)
          return "PENEMPATAN TUTUP BOTOL";
        }
        if (phase < 4.2) {
          bottleGroup.position.x = 0.2;
          stopper.position.z = 0;
          cap.visible = true;
          cap.position.y = 0.625;
          const pressWave = Math.abs(Math.sin(((phase - 2.7) / 1.5) * Math.PI * 2)) * 0.07;
          capperHead.position.y = 0.76 + pressWave; // oscillates strictly upward 0.76..0.83
          capperHead.rotation.y += 0.25;
          return "PENGUNCIAN TUTUP BERPUTAR";
        }
        const exitP = (phase - 4.2) / 1.8;
        cap.visible = true;
        cap.position.y = 0.625;
        stopper.position.z = -Math.min(1, exitP * 3) * 0.66;
        capperHead.position.y = 0.76 + Math.min(1, exitP * 2) * 0.26;
        bottleGroup.position.x = 0.2 + Math.max(0, (exitP - 0.2) / 0.8) * 2.25;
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

      scene.background = new THREE.Color(themeRef.current === "dark" ? 0x0b0c0f : 0xeaecef);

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
