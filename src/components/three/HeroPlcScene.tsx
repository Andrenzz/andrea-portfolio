import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

type PlcRunMode = "RUN" | "STEP" | "STOP";

interface HeroPlcSceneProps {
  theme: "dark" | "light";
}

interface TelemetrySnapshot {
  cycleCount: number;
  sensorActive: boolean;
  actuatorStroke: number;
  conveyorRpm: number;
}

export function HeroPlcScene({ theme }: HeroPlcSceneProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const [mode, setMode] = useState<PlcRunMode>("RUN");
  const [paused, setPaused] = useState<boolean>(() => {
    if (typeof window === "undefined" || !window.matchMedia) return false;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });
  const [webglStatus, setWebglStatus] = useState<"loading" | "ready" | "error">("loading");
  const [telemetry, setTelemetry] = useState<TelemetrySnapshot>({
    cycleCount: 1,
    sensorActive: false,
    actuatorStroke: 0,
    conveyorRpm: 42,
  });

  const modeRef = useRef<PlcRunMode>(mode);
  const pausedRef = useRef<boolean>(paused);
  const themeRef = useRef<"dark" | "light">(theme);
  const cameraYawOffsetRef = useRef<number>(0);
  const stepPulseRef = useRef<number>(0);
  const sceneCleanupRef = useRef<{ resetCamera: () => void } | null>(null);

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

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
    const camera = new THREE.PerspectiveCamera(42, 16 / 10, 0.1, 60);
    const baseYaw = 0.62;
    let userYaw = 0;
    let isDragging = false;
    let lastX = 0;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const resize = () => {
      const width = container.clientWidth || 640;
      const height = container.clientHeight || 400;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    };
    resize();

    const ambient = new THREE.AmbientLight(0xffffff, 0.72);
    const keyLight = new THREE.DirectionalLight(0xfff4e0, 1.35);
    keyLight.position.set(5, 7, 5);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    const rimLight = new THREE.DirectionalLight(0x93c5fd, 0.45);
    rimLight.position.set(-5, 3, -4);
    scene.add(ambient, keyLight, rimLight);

    const rig = new THREE.Group();
    scene.add(rig);

    // Steel mounting baseplate + 4 rubber leveling feet + DIN-rail stanchion posts
    const basePlateMat = new THREE.MeshStandardMaterial({
      color: 0x262f38,
      roughness: 0.55,
      metalness: 0.45,
    });
    const rubberMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.9, metalness: 0.05 });
    const brassMat = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.28, metalness: 0.85 });
    const copperCableMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.65, metalness: 0.25 });

    const basePlate = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.18, 3.6), basePlateMat);
    basePlate.position.set(0, -0.95, 0);
    basePlate.receiveShadow = true;
    rig.add(basePlate);

    for (const [fx, fz] of [
      [-3.1, -1.55],
      [3.1, -1.55],
      [-3.1, 1.55],
      [3.1, 1.55],
    ]) {
      const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, 0.12, 16), rubberMat);
      foot.position.set(fx, -1.1, fz);
      rig.add(foot);
    }

    // Slotted PVC cable tray duct behind conveyor
    const cableTray = new THREE.Mesh(
      new THREE.BoxGeometry(4.8, 0.12, 0.22),
      new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.55, metalness: 0.2 }),
    );
    cableTray.position.set(-0.2, -0.8, -0.46);
    rig.add(cableTray);

    // DIN Rail + vertical stanchion posts + Omron CP1H PLC Assembly
    const dinRailMat = new THREE.MeshStandardMaterial({
      color: 0x9aa6b2,
      roughness: 0.35,
      metalness: 0.85,
    });
    const dinRail = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.32, 0.08), dinRailMat);
    dinRail.position.set(-0.2, 0.52, -0.95);
    rig.add(dinRail);

    for (const sx of [-1.65, 1.25]) {
      const stanchion = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.38, 0.08), dinRailMat);
      stanchion.position.set(sx, -0.17, -1.03);
      rig.add(stanchion);
    }

    const plcChassisMat = new THREE.MeshStandardMaterial({
      color: 0x1b2128,
      roughness: 0.42,
      metalness: 0.25,
    });
    const plcBody = new THREE.Mesh(new THREE.BoxGeometry(2.15, 1.25, 0.72), plcChassisMat);
    plcBody.position.set(-0.85, 0.52, -0.58);
    plcBody.castShadow = true;
    const plcBezel = new THREE.Mesh(
      new THREE.BoxGeometry(1.9, 0.42, 0.04),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.5 }),
    );
    plcBezel.position.set(-0.85, 0.72, -0.21);
    rig.add(plcBody, plcBezel);

    // Expansion I/O + CP1W Ethernet Comm Module
    const expansionMat = new THREE.MeshStandardMaterial({
      color: 0x29323d,
      roughness: 0.45,
      metalness: 0.3,
    });
    const expansionBody = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.25, 0.68), expansionMat);
    expansionBody.position.set(0.84, 0.52, -0.6);
    expansionBody.castShadow = true;
    const rj45Port = new THREE.Mesh(
      new THREE.BoxGeometry(0.24, 0.22, 0.06),
      new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.8, roughness: 0.2 }),
    );
    rj45Port.position.set(0.84, 0.35, -0.24);
    rig.add(expansionBody, rj45Port);

    // Terminal blocks flush on top PLC chassis (zero overlap)
    const terminalMat = new THREE.MeshStandardMaterial({
      color: 0x3b4654,
      roughness: 0.6,
      metalness: 0.2,
    });
    for (let i = 0; i < 8; i++) {
      const screw = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.09, 0.16), terminalMat);
      screw.position.set(-1.62 + i * 0.22, 1.19, -0.26);
      rig.add(screw);
    }

    // Operator E-Stop & Start Pushbutton Box on baseplate front-left
    const ctrlBox = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.34, 0.54), expansionMat);
    ctrlBox.position.set(-2.75, -0.69, -0.58);
    const eStopCollar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.12, 0.12, 0.04, 16),
      new THREE.MeshStandardMaterial({ color: 0xeab308, roughness: 0.4 }),
    );
    eStopCollar.position.set(-2.9, -0.5, -0.58);
    const eStopBtn = new THREE.Mesh(
      new THREE.CylinderGeometry(0.085, 0.07, 0.1, 16),
      new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.3 }),
    );
    eStopBtn.position.set(-2.9, -0.45, -0.58);
    const startBtn = new THREE.Mesh(
      new THREE.CylinderGeometry(0.07, 0.07, 0.06, 16),
      new THREE.MeshStandardMaterial({ color: 0x22c55e, roughness: 0.3 }),
    );
    startBtn.position.set(-2.58, -0.49, -0.58);
    rig.add(ctrlBox, eStopCollar, eStopBtn, startBtn);

    // Control wire harnesses via TubeGeometry from PLC tray to sensor & actuator gantry
    for (const targetX of [0.35, 1.15]) {
      const wireCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-0.85, -0.11, -0.46),
        new THREE.Vector3(-0.2, -0.78, -0.46),
        new THREE.Vector3(targetX, -0.78, -0.46),
        new THREE.Vector3(targetX, -0.6, -0.07),
      ]);
      const wireMesh = new THREE.Mesh(new THREE.TubeGeometry(wireCurve, 18, 0.024, 8, false), copperCableMat);
      rig.add(wireMesh);
    }

    // PLC Status LEDs (PWR, RUN, COMM, OUT0, OUT1)
    const ledGeo = new THREE.SphereGeometry(0.048, 12, 12);
    const pwrLedMat = new THREE.MeshStandardMaterial({
      color: 0x22c55e,
      emissive: 0x22c55e,
      emissiveIntensity: 1.3,
    });
    const runLedMat = new THREE.MeshStandardMaterial({
      color: 0x22c55e,
      emissive: 0x22c55e,
      emissiveIntensity: 1.4,
    });
    const commLedMat = new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      emissive: 0xf59e0b,
      emissiveIntensity: 1.1,
    });
    const out0LedMat = new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      emissive: 0xf59e0b,
      emissiveIntensity: 0.2,
    });
    const out1LedMat = new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      emissive: 0xf59e0b,
      emissiveIntensity: 0.2,
    });

    const ledSpecs: Array<{ mat: THREE.MeshStandardMaterial; x: number; y: number }> = [
      { mat: pwrLedMat, x: -1.55, y: 0.72 },
      { mat: runLedMat, x: -1.35, y: 0.72 },
      { mat: commLedMat, x: -1.15, y: 0.72 },
      { mat: out0LedMat, x: -0.95, y: 0.72 },
      { mat: out1LedMat, x: -0.75, y: 0.72 },
    ];
    for (const spec of ledSpecs) {
      const led = new THREE.Mesh(ledGeo, spec.mat);
      led.position.set(spec.x, spec.y, -0.21);
      rig.add(led);
    }

    // Conveyor support legs, frame, belt & rollers seated strictly outside bed edges (x = +-2.84)
    const frameMat = new THREE.MeshStandardMaterial({
      color: 0x475569,
      roughness: 0.38,
      metalness: 0.72,
    });
    const beltMat = new THREE.MeshStandardMaterial({
      color: 0x11161c,
      roughness: 0.85,
      metalness: 0.1,
    });
    for (const lx of [-2.3, 0, 2.3]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.24, 0.78), plcChassisMat);
      leg.position.set(lx, -0.74, 0.5);
      rig.add(leg);
    }
    const conveyorRailFront = new THREE.Mesh(new THREE.BoxGeometry(5.52, 0.2, 0.08), frameMat);
    conveyorRailFront.position.set(0, -0.58, 0.92);
    const conveyorRailBack = new THREE.Mesh(new THREE.BoxGeometry(5.52, 0.2, 0.08), frameMat);
    conveyorRailBack.position.set(0, -0.58, 0.08);
    const belt = new THREE.Mesh(new THREE.BoxGeometry(5.45, 0.12, 0.76), beltMat);
    belt.position.set(0, -0.62, 0.5);
    belt.receiveShadow = true;
    rig.add(conveyorRailFront, conveyorRailBack, belt);

    // Side AC Gearmotor + cooling fin block
    const motorHousing = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.44, 16), expansionMat);
    motorHousing.rotation.x = Math.PI / 2;
    motorHousing.position.set(2.45, -0.62, -0.18);
    rig.add(motorHousing);

    // End rollers tangent cleanly outside belt ends (5.45/2 = 2.725 + r=0.11 -> +-2.835)
    const rollerGeo = new THREE.CylinderGeometry(0.11, 0.11, 0.82, 16);
    rollerGeo.rotateX(Math.PI / 2);
    const rollerL = new THREE.Mesh(rollerGeo, dinRailMat);
    rollerL.position.set(-2.835, -0.62, 0.5);
    const rollerR = new THREE.Mesh(rollerGeo, dinRailMat);
    rollerR.position.set(2.835, -0.62, 0.5);
    rig.add(rollerL, rollerR);

    // Photoelectric sensor gate & reflector clear of back/front rails (z = -0.06 & z = 1.06)
    const sensorPost = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.86, 0.14), frameMat);
    sensorPost.position.set(0.35, -0.43, -0.06);
    const reflectorPost = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.7, 0.1), frameMat);
    reflectorPost.position.set(0.35, -0.51, 1.05);
    const sensorHead = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.16, 0.16), plcChassisMat);
    sensorHead.position.set(0.35, -0.24, 0.03);
    const beamMat = new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      emissive: 0xf59e0b,
      emissiveIntensity: 1.5,
      transparent: true,
      opacity: 0.72,
    });
    const sensorBeam = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.86, 8), beamMat);
    sensorBeam.rotation.x = Math.PI / 2;
    sensorBeam.position.set(0.35, -0.26, 0.54);
    rig.add(sensorPost, reflectorPost, sensorHead, sensorBeam);

    // Dual-guide Pneumatic Actuator Gantry strictly clear of back rail (z = -0.07)
    const gantryColumn = new THREE.Mesh(new THREE.BoxGeometry(0.18, 1.54, 0.18), frameMat);
    gantryColumn.position.set(1.15, -0.09, -0.07);
    const gusset = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.24, 0.24), plcChassisMat);
    gusset.position.set(1.15, 0.56, 0.12);
    const gantryArm = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.16, 0.72), frameMat);
    gantryArm.position.set(1.15, 0.76, 0.22);
    const cylinderBody = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.44, 16), expansionMat);
    cylinderBody.position.set(1.15, 0.46, 0.5);
    const fittingTop = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.08, 10), brassMat);
    fittingTop.rotation.z = Math.PI / 2;
    fittingTop.position.set(1.01, 0.58, 0.5);
    const fittingBot = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.08, 10), brassMat);
    fittingBot.rotation.z = Math.PI / 2;
    fittingBot.position.set(1.01, 0.34, 0.5);

    const pistonRod = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.48, 12), dinRailMat);
    const guideRodL = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.48, 10), dinRailMat);
    guideRodL.position.set(-0.1, 0, 0);
    const guideRodR = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.48, 10), dinRailMat);
    guideRodR.position.set(0.1, 0, 0);
    const pistonHead = new THREE.Mesh(
      new THREE.BoxGeometry(0.32, 0.08, 0.28),
      new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.35, metalness: 0.5 }),
    );
    const pistonGroup = new THREE.Group();
    pistonRod.position.set(0, 0, 0);
    pistonHead.position.set(0, -0.24, 0);
    pistonGroup.add(pistonRod, guideRodL, guideRodR, pistonHead);
    pistonGroup.position.set(1.15, 0.26, 0.5);
    rig.add(gantryColumn, gusset, gantryArm, cylinderBody, fittingTop, fittingBot, pistonGroup);

    // Workpieces sitting flush on belt top (-0.56): box height 0.32 -> center -0.40, top -0.24
    const partMat = new THREE.MeshStandardMaterial({
      color: 0xd97706,
      roughness: 0.35,
      metalness: 0.55,
    });
    const tapeMat = new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.6 });
    const partOffsets = [-2.2, -0.4, 1.4];
    const parts = partOffsets.map((x) => {
      const grp = new THREE.Group();
      const box = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.32, 0.42), partMat);
      const tape = new THREE.Mesh(new THREE.BoxGeometry(0.424, 0.02, 0.1), tapeMat);
      tape.position.y = 0.155;
      box.castShadow = true;
      grp.add(box, tape);
      grp.position.set(x, -0.4, 0.5);
      rig.add(grp);
      return grp;
    });

    // Pointer orbit interaction
    const dom = renderer.domElement;
    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      lastX = e.clientX;
      dom.setPointerCapture(e.pointerId);
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - lastX;
      lastX = e.clientX;
      userYaw += dx * 0.008;
    };
    const onPointerUp = (e: PointerEvent) => {
      isDragging = false;
      if (dom.hasPointerCapture(e.pointerId)) {
        dom.releasePointerCapture(e.pointerId);
      }
    };
    dom.addEventListener("pointerdown", onPointerDown);
    dom.addEventListener("pointermove", onPointerMove);
    dom.addEventListener("pointerup", onPointerUp);
    dom.addEventListener("pointercancel", onPointerUp);

    sceneCleanupRef.current = {
      resetCamera: () => {
        userYaw = 0;
        cameraYawOffsetRef.current = 0;
      },
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);

    let rafId = 0;
    let lastTime = performance.now();
    let cycleCount = 1;
    let prevSensor = false;
    let lastTelemetryPush = 0;

    queueMicrotask(() => setWebglStatus("ready"));

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const bgColor = themeRef.current === "dark" ? 0x0b0c0f : 0xeaecef;
      scene.background = new THREE.Color(bgColor);

      const currentMode = modeRef.current;
      const isPaused = pausedRef.current;

      let speed = 0;
      if (!isPaused) {
        if (currentMode === "RUN") {
          speed = 0.92;
        } else if (currentMode === "STEP") {
          if (stepPulseRef.current > 0) {
            speed = 1.05;
            stepPulseRef.current = Math.max(0, stepPulseRef.current - dt);
          }
        }
      }

      let sensorHit = false;
      let actuatorSignal = false;

      for (const part of parts) {
        part.position.x += speed * dt;
        if (part.position.x > 2.45) {
          part.position.x = -2.45;
        }
        if (Math.abs(part.position.x - 0.35) < 0.25) {
          sensorHit = true;
        }
        if (Math.abs(part.position.x - 1.15) < 0.34) {
          actuatorSignal = true;
        }
      }

      if (sensorHit && !prevSensor) {
        cycleCount += 1;
      }
      prevSensor = sensorHit;

      // Non-clipping stroke: pistonGroup rest y=0.26 (head bottom=-0.02), max stroke 0.20 -> head bottom=-0.22 (+0.02 above carton top -0.24)
      const targetStroke = actuatorSignal && currentMode !== "STOP" ? 0.2 : 0;
      const nextY = 0.26 - targetStroke;
      pistonGroup.position.y += (nextY - pistonGroup.position.y) * Math.min(1, dt * 12);

      // Truncate laser beam on carton surface instead of piercing box when blocked
      sensorBeam.scale.y = sensorHit ? 0.22 : 1;
      sensorBeam.position.z = sensorHit ? 0.2 : 0.54;

      rollerL.rotation.z -= speed * dt * 2.5;
      rollerR.rotation.z -= speed * dt * 2.5;

      // Update real hardware LED states
      runLedMat.color.setHex(currentMode === "STOP" ? 0xef4444 : currentMode === "STEP" ? 0xf59e0b : 0x22c55e);
      runLedMat.emissive.setHex(currentMode === "STOP" ? 0xef4444 : currentMode === "STEP" ? 0xf59e0b : 0x22c55e);
      runLedMat.emissiveIntensity = isPaused ? 0.45 : 1.5;
      commLedMat.emissiveIntensity = !isPaused && currentMode !== "STOP" ? 0.6 + 0.8 * Math.abs(Math.sin(now * 0.008)) : 0.2;
      out0LedMat.emissiveIntensity = sensorHit ? 1.8 : 0.15;
      out1LedMat.emissiveIntensity = actuatorSignal && currentMode !== "STOP" ? 1.8 : 0.15;
      beamMat.emissiveIntensity = sensorHit ? 2.4 : 0.9;
      beamMat.color.setHex(sensorHit ? 0x22c55e : 0xf59e0b);
      beamMat.emissive.setHex(sensorHit ? 0x22c55e : 0xf59e0b);

      const angle = baseYaw + userYaw + cameraYawOffsetRef.current;
      const radius = 6.2;
      camera.position.set(Math.sin(angle) * radius, 2.35, Math.cos(angle) * radius);
      camera.lookAt(0, -0.1, -0.1);

      renderer.render(scene, camera);

      if (now - lastTelemetryPush > 140) {
        lastTelemetryPush = now;
        setTelemetry({
          cycleCount,
          sensorActive: sensorHit,
          actuatorStroke: Math.max(0, Math.min(100, Math.round(((0.26 - pistonGroup.position.y) / 0.2) * 100))),
          conveyorRpm: speed > 0 ? Math.round(speed * 46) : 0,
        });
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      dom.removeEventListener("pointerdown", onPointerDown);
      dom.removeEventListener("pointermove", onPointerMove);
      dom.removeEventListener("pointerup", onPointerUp);
      dom.removeEventListener("pointercancel", onPointerUp);
      renderer.dispose();
    };
  }, []);

  const handleModeChange = (nextMode: PlcRunMode) => {
    setMode(nextMode);
    if (nextMode === "STEP") {
      setPaused(false);
      stepPulseRef.current = 0.75;
    }
  };

  return (
    <div className="viewport-shell panel-chamfer" aria-label="Simulasi 3D Unit PLC Omron dan Konveyor">
      <div className="viewport-header">
        <span className="status-indicator">
          <span
            className={`status-led ${
              mode === "RUN" ? "is-run" : mode === "STEP" ? "is-step" : "is-stop"
            }`}
            aria-hidden="true"
          />
          <span>
            PLC CP1H // {mode === "RUN" ? "AUTO RUN" : mode === "STEP" ? "STEP CYCLE" : "INTERLOCK STOP"}
          </span>
        </span>
        <span className="mono-tag">Seret untuk putar 3D</span>
      </div>

      <div className="viewport-canvas-wrap">
        <div
          ref={hostRef}
          className="viewport-canvas-host"
          role="img"
          aria-label="Visualisasi 3D unit PLC Omron CP1H terhubung dengan konveyor, sensor fotoelektrik, dan aktuator pneumatik"
        />
        {webglStatus === "loading" && (
          <div className="viewport-state-overlay" role="status">
            <span className="mono-tag">Memuat modul 3D PLC...</span>
          </div>
        )}
        {webglStatus === "error" && (
          <div className="viewport-state-overlay" role="alert">
            <strong>WebGL tidak aktif di browser ini</strong>
            <span>Gunakan tombol kontrol mode di bawah untuk memantau logika status PLC.</span>
          </div>
        )}
      </div>

      <div className="viewport-toolbar">
        <div className="control-group" role="group" aria-label="Mode operasi PLC">
          <button
            type="button"
            className={`ctrl-btn ${mode === "RUN" ? "is-active" : ""}`}
            onClick={() => handleModeChange("RUN")}
          >
            AUTO RUN
          </button>
          <button
            type="button"
            className={`ctrl-btn ${mode === "STEP" ? "is-active" : ""}`}
            onClick={() => handleModeChange("STEP")}
          >
            STEP +1
          </button>
          <button
            type="button"
            className={`ctrl-btn ${mode === "STOP" ? "is-active" : ""}`}
            onClick={() => handleModeChange("STOP")}
          >
            STOP
          </button>
        </div>

        <div className="control-group" role="group" aria-label="Kontrol kamera dan jeda animasi 3D">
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
              cameraYawOffsetRef.current -= 0.35;
            }}
            aria-label="Putar kamera ke kiri"
          >
            Putar Kiri
          </button>
          <button
            type="button"
            className="ctrl-btn"
            onClick={() => {
              cameraYawOffsetRef.current += 0.35;
            }}
            aria-label="Putar kamera ke kanan"
          >
            Putar Kanan
          </button>
          <button
            type="button"
            className="ctrl-btn"
            onClick={() => sceneCleanupRef.current?.resetCamera()}
          >
            Reset
          </button>
        </div>
      </div>

      <div className="telemetry-strip" aria-live="off">
        <div className="telemetry-item">
          CIO 0.00 SENSOR: <strong>{telemetry.sensorActive ? "HIGH (1)" : "LOW (0)"}</strong>
        </div>
        <div className="telemetry-item">
          CIO 100.00 CYL: <strong>{telemetry.actuatorStroke}%</strong>
        </div>
        <div className="telemetry-item">
          CONV SPEED: <strong>{telemetry.conveyorRpm} RPM</strong>
        </div>
        <div className="telemetry-item">
          CNT0001: <strong>{String(telemetry.cycleCount).padStart(4, "0")}</strong>
        </div>
      </div>
    </div>
  );
}
