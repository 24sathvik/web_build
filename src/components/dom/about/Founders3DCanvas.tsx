"use client";

import { useEffect, useMemo, useRef, useState, Component, type ReactNode } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, Environment, useGLTF } from "@react-three/drei";
import * as THREE from "three";
import { clone as cloneSkeleton } from "three/examples/jsm/utils/SkeletonUtils.js";
import type { QualityTier } from "@/hooks/useQualityTier";
import {
  founderPointer,
  subscribeFounderCommand,
  type FounderId,
  type FounderActionCommand,
} from "./foundersEvents";

const MODEL_URLS: Record<FounderId, string> = {
  nishanth: "/models/founder-nishanth.glb",
  sathvik: "/models/founder-sathvik.glb",
};

const REST_OFFSET_X: Record<FounderId, number> = {
  nishanth: -0.58,
  sathvik: 0.58,
};

const DRACO_PATH = "/draco/";

type ClipName = "idle" | "wave" | "handshake";

type RigHandle = {
  playWave: () => void;
  playHandshake: (onComplete?: () => void) => void;
};

class CanvasErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function tuneCharacterMaterials(root: THREE.Object3D) {
  root.traverse((obj) => {
    const mesh = obj as THREE.Mesh;
    if (!mesh.isMesh) return;
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.frustumCulled = false;

    const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
    for (const m of mats) {
      const std = m as THREE.MeshStandardMaterial;
      if (!std) continue;
      const n = (std.name || "").toLowerCase();
      std.envMapIntensity = n.includes("eyes") ? 1.15 : n.includes("shoes") ? 0.8 : 0.48;
      if (n.includes("hair")) {
        std.alphaTest = 0.25;
        std.transparent = false;
        std.depthWrite = true;
        std.side = THREE.DoubleSide;
      } else if (n.includes("brows") || n.includes("lashes")) {
        std.transparent = true;
        std.depthWrite = false;
        std.side = THREE.DoubleSide;
      } else if (n.includes("skin")) {
        std.roughness = Math.max(std.roughness, 0.42);
      }
      std.needsUpdate = true;
    }
  });
}

function FounderFigure({
  id,
  url,
  restX,
  paused,
  registerHandle,
  onWaveTrigger,
  onHoverChange,
}: {
  id: FounderId;
  url: string;
  restX: number;
  paused: boolean;
  registerHandle: (id: FounderId, handle: RigHandle | null) => void;
  onWaveTrigger: (id: FounderId) => void;
  onHoverChange: (id: FounderId | null) => void;
}) {
  const gltf = useGLTF(url, DRACO_PATH);
  const clonedScene = useMemo(() => {
    const cloned = cloneSkeleton(gltf.scene);
    tuneCharacterMaterials(cloned);
    return cloned;
  }, [gltf.scene]);

  const groupRef = useRef<THREE.Group>(null);
  const mixerRef = useRef<THREE.AnimationMixer | null>(null);
  const actionsRef = useRef<Partial<Record<ClipName, THREE.AnimationAction>>>({});
  const stateRef = useRef<{ busy: "idle" | "wave" | "handshake" }>({ busy: "idle" });
  const bonesRef = useRef<{
    head: THREE.Object3D | null;
    neck: THREE.Object3D | null;
    spine: THREE.Object3D | null;
  }>({ head: null, neck: null, spine: null });
  const lookStateRef = useRef({ yaw: 0, pitch: 0, weight: 1 });
  const tempQuat = useMemo(() => new THREE.Quaternion(), []);
  const tempEuler = useMemo(() => new THREE.Euler(0, 0, 0, "YXZ"), []);

  useEffect(() => {
    bonesRef.current = {
      head: clonedScene.getObjectByName("head") ?? null,
      neck: clonedScene.getObjectByName("neck_01") ?? null,
      spine: clonedScene.getObjectByName("spine_03") ?? null,
    };

    const mixer = new THREE.AnimationMixer(clonedScene);
    mixerRef.current = mixer;

    const clips = gltf.animations;
    const findClip = (name: ClipName) =>
      clips.find((c) => c.name.toLowerCase() === name) ?? null;

    const actions: Partial<Record<ClipName, THREE.AnimationAction>> = {};
    (["idle", "wave", "handshake"] as ClipName[]).forEach((name) => {
      const clip = findClip(name);
      if (!clip) return;
      const act = mixer.clipAction(clip);
      if (name === "idle") {
        act.setLoop(THREE.LoopRepeat, Infinity);
      } else {
        act.setLoop(THREE.LoopOnce, 1);
        act.clampWhenFinished = true;
      }
      actions[name] = act;
    });
    actionsRef.current = actions;

    const idle = actions.idle;
    if (idle) {
      idle.reset();
      idle.time = id === "sathvik" ? 1.15 : 0;
      idle.play();
    }

    let handshakeDoneCb: (() => void) | undefined;

    const onFinished = (e: { action: THREE.AnimationAction }) => {
      const finishedAct = e.action;
      const idleAct = actionsRef.current.idle;
      if (finishedAct === actionsRef.current.wave && stateRef.current.busy === "wave") {
        stateRef.current.busy = "idle";
        if (idleAct) {
          idleAct.reset().setEffectiveWeight(1).fadeIn(0.30).play();
          finishedAct.fadeOut(0.30);
        }
      } else if (
        finishedAct === actionsRef.current.handshake &&
        stateRef.current.busy === "handshake"
      ) {
        stateRef.current.busy = "idle";
        if (idleAct) {
          idleAct.reset().setEffectiveWeight(1).fadeIn(0.34).play();
          finishedAct.fadeOut(0.34);
        }
        const cb = handshakeDoneCb;
        handshakeDoneCb = undefined;
        cb?.();
      }
    };

    mixer.addEventListener("finished", onFinished);

    const handle: RigHandle = {
      playWave: () => {
        if (stateRef.current.busy !== "idle") return;
        const waveAct = actionsRef.current.wave;
        const idleAct = actionsRef.current.idle;
        if (!waveAct) return;
        stateRef.current.busy = "wave";
        waveAct.reset().setEffectiveTimeScale(1.2).setEffectiveWeight(1);
        waveAct.fadeIn(0.22).play();
        idleAct?.fadeOut(0.22);
      },
      playHandshake: (onComplete) => {
        const hsAct = actionsRef.current.handshake;
        if (!hsAct) {
          onComplete?.();
          return;
        }
        handshakeDoneCb = onComplete;
        stateRef.current.busy = "handshake";
        actionsRef.current.wave?.fadeOut(0.18);
        actionsRef.current.idle?.fadeOut(0.20);
        hsAct.reset().setEffectiveTimeScale(1.25).setEffectiveWeight(1);
        hsAct.fadeIn(0.22).play();
      },
    };

    registerHandle(id, handle);

    return () => {
      registerHandle(id, null);
      mixer.removeEventListener("finished", onFinished);
      mixer.stopAllAction();
      mixer.uncacheRoot(clonedScene);
      mixerRef.current = null;
    };
  }, [clonedScene, gltf.animations, id, registerHandle]);

  useFrame((_, rawDelta) => {
    if (paused) return;
    const dt = Math.min(rawDelta, 0.2);
    mixerRef.current?.update(dt);

    // Smoothly turn head, neck, torso, and stance toward visitor's cursor outside handshake clasp
    const isHandshaking = stateRef.current.busy === "handshake";
    const look = lookStateRef.current;
    look.weight = THREE.MathUtils.damp(look.weight, isHandshaking ? 0 : 1, 6, dt);

    const anchorX = id === "nishanth" ? -0.16 : 0.16;
    const relX = THREE.MathUtils.clamp(founderPointer.x - anchorX, -1.1, 1.1);
    const targetYaw = THREE.MathUtils.clamp(relX * 0.42, -0.44, 0.44);
    const targetPitch = THREE.MathUtils.clamp(founderPointer.y * 0.18, -0.16, 0.18);

    look.yaw = THREE.MathUtils.damp(look.yaw, targetYaw, 6.5, dt);
    look.pitch = THREE.MathUtils.damp(look.pitch, targetPitch, 6.5, dt);

    const w = look.weight;
    if (w > 0.005) {
      if (groupRef.current) {
        groupRef.current.rotation.y = look.yaw * 0.28 * w;
      }
      const { spine, neck, head } = bonesRef.current;
      if (spine) {
        tempEuler.set(look.pitch * 0.15 * w, look.yaw * 0.22 * w, 0, "YXZ");
        tempQuat.setFromEuler(tempEuler);
        spine.quaternion.multiply(tempQuat);
      }
      if (neck) {
        tempEuler.set(look.pitch * 0.30 * w, look.yaw * 0.26 * w, 0, "YXZ");
        tempQuat.setFromEuler(tempEuler);
        neck.quaternion.multiply(tempQuat);
      }
      if (head) {
        tempEuler.set(look.pitch * 0.55 * w, look.yaw * 0.48 * w, 0, "YXZ");
        tempQuat.setFromEuler(tempEuler);
        head.quaternion.multiply(tempQuat);
      }
    } else if (groupRef.current) {
      groupRef.current.rotation.y = 0;
    }
  });

  return (
    <group
      ref={groupRef}
      position={[restX, 0, 0]}
      onPointerOver={(e) => {
        e.stopPropagation();
        onHoverChange(id);
        if (e.pointerType !== "touch") {
          onWaveTrigger(id);
        }
      }}
      onPointerOut={(e) => {
        e.stopPropagation();
        onHoverChange(null);
      }}
    >
      <primitive object={clonedScene} />
    </group>
  );
}

function ArchitecturalPlinth({ hovered }: { hovered: FounderId | null }) {
  const ringRef = useRef<THREE.Mesh>(null);
  const pointerX = useRef(0);

  useFrame((state) => {
    if (!ringRef.current) return;
    pointerX.current = THREE.MathUtils.lerp(pointerX.current, state.pointer.x * 0.06, 0.05);
    ringRef.current.rotation.z = pointerX.current;
  });

  return (
    <group position={[0, -0.014, 0]}>
      <mesh receiveShadow position={[0, -0.024, 0]}>
        <cylinderGeometry args={[0.96, 1.0, 0.044, 64]} />
        <meshStandardMaterial
          color="#060912"
          metalness={0.55}
          roughness={0.48}
          envMapIntensity={0.38}
        />
      </mesh>
      <mesh ref={ringRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.001, 0]}>
        <ringGeometry args={[0.938, 0.96, 64]} />
        <meshStandardMaterial
          color={hovered === "sathvik" ? "#A78BFA" : "#00D9FF"}
          emissive={hovered ? (hovered === "sathvik" ? "#A78BFA" : "#00D9FF") : "#0EA5E9"}
          emissiveIntensity={hovered ? 0.65 : 0.32}
          metalness={0.85}
          roughness={0.25}
        />
      </mesh>
    </group>
  );
}

function ResponsiveStudioCamera() {
  const { camera, size } = useThree();

  useEffect(() => {
    const cam = camera as THREE.PerspectiveCamera;
    const aspect = size.width / Math.max(1, size.height);
    const zDist = aspect < 1.05 ? 3.58 / Math.max(aspect, 0.72) : 3.62;
    cam.position.set(0, 1.04, zDist);
    cam.lookAt(0, 0.88, 0);
    cam.updateProjectionMatrix();
  }, [camera, size.width, size.height]);

  return null;
}

function FoundersSceneContent({
  tier,
  paused,
  onReady,
  onHandshakeState,
  onHoveredFounder,
}: {
  tier: QualityTier;
  paused: boolean;
  onReady: () => void;
  onHandshakeState: (active: boolean) => void;
  onHoveredFounder: (id: FounderId | null) => void;
}) {
  const handlesRef = useRef<Record<FounderId, RigHandle | null>>({
    nishanth: null,
    sathvik: null,
  });
  const handshakeLockRef = useRef(false);
  const [hovered, setHovered] = useState<FounderId | null>(null);

  const registerHandle = useMemo(
    () => (id: FounderId, handle: RigHandle | null) => {
      handlesRef.current[id] = handle;
      if (handlesRef.current.nishanth && handlesRef.current.sathvik) {
        onReady();
      }
    },
    [onReady]
  );

  const handleWaveTrigger = useMemo(
    () => (id: FounderId) => {
      if (handshakeLockRef.current) return;
      handlesRef.current[id]?.playWave();
    },
    []
  );

  useEffect(() => {
    return subscribeFounderCommand((cmd: FounderActionCommand) => {
      if (cmd.type === "wave") {
        handleWaveTrigger(cmd.founder);
      } else if (cmd.type === "handshake") {
        if (handshakeLockRef.current) return;
        const n = handlesRef.current.nishanth;
        const s = handlesRef.current.sathvik;
        if (!n || !s) return;
        handshakeLockRef.current = true;
        onHandshakeState(true);
        let doneCount = 0;
        const markDone = () => {
          doneCount += 1;
          if (doneCount >= 2) {
            handshakeLockRef.current = false;
            onHandshakeState(false);
          }
        };
        n.playHandshake(markDone);
        s.playHandshake(markDone);
      }
    });
  }, [handleWaveTrigger, onHandshakeState]);

  const handleHoverChange = (id: FounderId | null) => {
    setHovered(id);
    onHoveredFounder(id);
  };

  return (
    <>
      <ResponsiveStudioCamera />

      <ambientLight intensity={0.28} />
      <directionalLight
        position={[2.4, 3.8, 3.2]}
        intensity={1.75}
        color="#FFF8EE"
        castShadow
        shadow-mapSize-width={tier === "full" ? 1024 : 512}
        shadow-mapSize-height={tier === "full" ? 1024 : 512}
        shadow-camera-near={0.5}
        shadow-camera-far={10}
        shadow-camera-left={-1.8}
        shadow-camera-right={1.8}
        shadow-camera-top={2.2}
        shadow-camera-bottom={-0.4}
        shadow-bias={-0.0005}
      />
      <directionalLight position={[-2.5, 2.2, 2.2]} intensity={0.85} color="#E6EEF8" />
      <spotLight
        position={[-1.8, 3.2, -2.6]}
        intensity={2.4}
        color="#68E3FF"
        angle={0.55}
        penumbra={0.8}
      />
      <spotLight
        position={[1.8, 3.2, -2.6]}
        intensity={1.9}
        color="#A78BFA"
        angle={0.55}
        penumbra={0.8}
      />

      <Environment files="/environments/city.hdr" environmentIntensity={0.62} />

      <group position={[0, 0, 0]}>
        <FounderFigure
          id="nishanth"
          url={MODEL_URLS.nishanth}
          restX={REST_OFFSET_X.nishanth}
          paused={paused}
          registerHandle={registerHandle}
          onWaveTrigger={handleWaveTrigger}
          onHoverChange={handleHoverChange}
        />
        <FounderFigure
          id="sathvik"
          url={MODEL_URLS.sathvik}
          restX={REST_OFFSET_X.sathvik}
          paused={paused}
          registerHandle={registerHandle}
          onWaveTrigger={handleWaveTrigger}
          onHoverChange={handleHoverChange}
        />
        <ArchitecturalPlinth hovered={hovered} />
        <ContactShadows
          position={[0, -0.012, 0]}
          opacity={0.5}
          scale={3.0}
          blur={2.1}
          far={1.8}
          resolution={tier === "full" ? 256 : 128}
        />
      </group>
    </>
  );
}

export function Founders3DCanvas({
  tier,
  inView,
  onReady,
  onHandshakeState,
  onHoveredFounder,
  fallback,
}: {
  tier: QualityTier;
  inView: boolean;
  onReady: () => void;
  onHandshakeState: (active: boolean) => void;
  onHoveredFounder: (id: FounderId | null) => void;
  fallback: ReactNode;
}) {
  const [contextLost, setContextLost] = useState(false);

  if (contextLost) {
    return <>{fallback}</>;
  }

  return (
    <CanvasErrorBoundary fallback={fallback}>
      <Canvas
        shadows={{ type: THREE.PCFShadowMap }}
        dpr={tier === "full" ? [1, 1.75] : [1, 1.25]}
        frameloop={inView ? "always" : "never"}
        camera={{ fov: 34, near: 0.1, far: 30, position: [0, 1.04, 3.62] }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.06,
        }}
        onCreated={({ gl }) => {
          const canvas = gl.domElement;
          canvas.addEventListener(
            "webglcontextlost",
            (e) => {
              e.preventDefault();
              setContextLost(true);
            },
            { once: true }
          );
        }}
      >
        <FoundersSceneContent
          tier={tier}
          paused={!inView}
          onReady={onReady}
          onHandshakeState={onHandshakeState}
          onHoveredFounder={onHoveredFounder}
        />
      </Canvas>
    </CanvasErrorBoundary>
  );
}

useGLTF.preload(MODEL_URLS.nishanth, DRACO_PATH);
useGLTF.preload(MODEL_URLS.sathvik, DRACO_PATH);
