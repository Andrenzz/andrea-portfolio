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

    // Steel mounting baseplate
    const basePlateMat = new THREE.MeshStandardMaterial({
      color: 0x262f38,
      roughness: 0.55,
      metalness: 0.45,
    });
    const basePlate = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.18, 3.6), basePlateMat);
    basePlate.position.set(0, -0.95, 0);
    basePlate.receiveShadow = true;
    rig.add(basePlate);

    // DIN Rail + Omron CP1H PLC Assembly (back section)
    const dinRailMat = new THREE.MeshStandardMaterial({
      color: 0x9aa6b2,
      roughness: 0.35,
      metalness: 0.85,
    });
    const dinRail = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.32, 0.08), dinRailMat);
    dinRail.position.set(-0.2, 0.52, -0.95);
    rig.add(dinRail);

    const plcChassisMat = new THREE.MeshStandardMaterial({
      color: 0x1b2128,
      roughness: 0.42,
      metalness: 0.25,
    });
    const plcBody = new THREE.Mesh(new THREE.BoxGeometry(2.15, 1.25, 0.72), plcChassisMat);
    plcBody.position.set(-0.85, 0.52, -0.58);
    plcBody.castShadow = true;
    rig.add(plcBody);

    // Expansion I/O + CP1W Comm Module
    const expansionMat = new THREE.MeshStandardMaterial({
      color: 0x29323d,
      roughness: 0.45,
      metalness: 0.3,
    });
    const expansionBody = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.25, 0.68), expansionMat);
    expansionBody.position.set(0.84, 0.52, -0.6);
    expansionBody.castShadow = true;
    rig.add(expansionBody);

    // Terminal blocks on top and bottom of PLC
    const terminalMat = new THREE.MeshStandardMaterial({
      color: 0x3b4654,
      roughness: 0.6,
      metalness: 0.2,
    });
    for (let i = 0; i < 8; i++) {
      const screw = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.12, 0.18), terminalMat);
      screw.position.set(-1.62 + i * 0.22, 1.05, -0.25);
      rig.add(screw);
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

    // Conveyor frame & belt (front section)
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
    const conveyorRailFront = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.22, 0.08), frameMat);
    conveyorRailFront.position.set(0, -0.58, 0.92);
    const conveyorRailBack = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.22, 0.08), frameMat);
    conveyorRailBack.position.set(0, -0.58, 0.08);
    const belt = new THREE.Mesh(new THREE.BoxGeometry(5.45, 0.12, 0.76), beltMat);
    belt.position.set(0, -0.62, 0.5);
    belt.receiveShadow = true;
    rig.add(conveyorRailFront, conveyorRailBack, belt);

    // Belt rollers at both ends
    const rollerGeo = new THREE.CylinderGeometry(0.11, 0.11, 0.82, 16);
    rollerGeo.rotateX(Math.PI / 2);
    const rollerL = new THREE.Mesh(rollerGeo, dinRailMat);
    rollerL.position.set(-2.74, -0.62, 0.5);
    const rollerR = new THREE.Mesh(rollerGeo, dinRailMat);
    rollerR.position.set(2.74, -0.62, 0.5);
    rig.add(rollerL, rollerR);

    // Photoelectric sensor gate & beam
    const sensorPost = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.72, 0.14), frameMat);
    sensorPost.position.set(0.35, -0.28, 0.02);
    const sensorHead = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.16, 0.18), plcChassisMat);
    sensorHead.position.set(0.35, -0.18, 0.12);
    const beamMat = new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      emissive: 0xf59e0b,
      emissiveIntensity: 1.5,
      transparent: true,
      opacity: 0.72,
    });
    const sensorBeam = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.74, 8), beamMat);
    sensorBeam.rotation.x = Math.PI / 2;
    sensorBeam.position.set(0.35, -0.26, 0.5);
    rig.add(sensorPost, sensorHead, sensorBeam);

    // Pneumatic actuator gantry above conveyor
    const gantryColumn = new THREE.Mesh(new THREE.BoxGeometry(0.18, 1.35, 0.18), frameMat);
    gantryColumn.position.set(1.15, 0.02, 0.02);
    const gantryArm = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.16, 0.65), frameMat);
    gantryArm.position.set(1.15, 0.62, 0.28);
    const cylinderBody = new THREE.Mesh(
      new THREE.CylinderGeometry(0.12, 0.12, 0.48, 16),
      expansionMat,
    );
    cylinderBody.position.set(1.15, 0.42, 0.5);
    const pistonRod = new THREE.Mesh(
      new THREE.CylinderGeometry(0.04, 0.04, 0.58, 12),
      dinRailMat,
    );
    const pistonHead = new THREE.Mesh(
      new THREE.BoxGeometry(0.28, 0.1, 0.28),
      new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.35, metalness: 0.5 }),
    );
    const pistonGroup = new THREE.Group();
    pistonRod.position.set(0, 0, 0);
    pistonHead.position.set(0, -0.28, 0);
    pistonGroup.add(pistonRod, pistonHead);
    pistonGroup.position.set(1.15, 0.18, 0.5);
    rig.add(gantryColumn, gantryArm, cylinderBody, pistonGroup);

    // Workpieces moving along conveyor
    const partMat = new THREE.MeshStandardMaterial({
      color: 0xd97706,
      roughness: 0.35,
      metalness: 0.55,
    });
    const partOffsets = [-2.2, -0.4, 1.4];
    const parts = partOffsets.map((x) => {
      const box = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.32, 0.42), partMat);
      box.position.set(x, -0.39, 0.5);
      box.castShadow = true;
      rig.add(box);
      return box;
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

      const bgColor = themeRef.current === "dark" ? 0x080a0d : 0xe7ecef;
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

      const targetStroke = actuatorSignal && currentMode !== "STOP" ? 0.24 : 0;
      const nextY = 0.18 - targetStroke;
      pistonGroup.position.y += (nextY - pistonGroup.position.y) * Math.min(1, dt * 12);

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
          actuatorStroke: Math.round(((0.18 - pistonGroup.position.y) / 0.24) * 100),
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
