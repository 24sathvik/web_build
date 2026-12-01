"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import * as THREE from "three";
import SceneShell, { useQualityTierContext, useHasFirstFrame } from "../SceneShell";
import { useOverlayScrollProgress, useStagePointer } from "../useStagePointer";
import { siteContent, type ProjectItem } from "@/content/site";
import { projectStore } from "@/lib/sceneSync";
import { isReducedMotion } from "@/lib/motion";

const PROJECTS = siteContent.projects;
const PANEL_COUNT = PROJECTS.length;
const CYLINDER_RADIUS = 5.6;
const ANGLE_STEP = (Math.PI * 2) / PANEL_COUNT;

const ATLAS_COLS = 2;
const ATLAS_ROWS = 5;
const SHARD_COUNT = 48;

function getProjectAccent(project: ProjectItem): string {
  if (project.id === "pharma-quotation-system") return "#00FFB2";
  return project.group === "aviation" ? "#00D9FF" : "#6E5BFF";
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function createProjectAtlasTexture(size: number): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    ctx.clearRect(0, 0, size, size);

    const cellW = size / ATLAS_COLS;
    const cellH = size / ATLAS_ROWS;
    const pad = Math.max(4, Math.round(size * 0.012));

    PROJECTS.forEach((project, idx) => {
      const col = idx % ATLAS_COLS;
      const row = Math.floor(idx / ATLAS_COLS);
      const x = col * cellW + pad;
      const y = row * cellH + pad;
      const w = cellW - pad * 2;
      const h = cellH - pad * 2;
      const accent = getProjectAccent(project);
      const isPharma = project.id === "pharma-quotation-system";

      // Translucent luxury frosted glass fill
      const grad = ctx.createLinearGradient(x, y, x + w, y + h);
      grad.addColorStop(0, isPharma ? "rgba(10, 48, 40, 0.56)" : "rgba(18, 28, 56, 0.56)");
      grad.addColorStop(0.5, "rgba(10, 14, 28, 0.44)");
      grad.addColorStop(1, "rgba(6, 9, 18, 0.62)");
      drawRoundedRect(ctx, x, y, w, h, Math.max(6, w * 0.045));
      ctx.fillStyle = grad;
      ctx.fill();

      // Subtle inner champagne/platinum top sheen
      const sheenGrad = ctx.createLinearGradient(x, y, x, y + h * 0.35);
      sheenGrad.addColorStop(0, "rgba(255, 255, 255, 0.14)");
      sheenGrad.addColorStop(1, "rgba(255, 255, 255, 0.0)");
      ctx.fillStyle = sheenGrad;
      ctx.fill();

      // Luminous rim border
      ctx.lineWidth = Math.max(1.5, size * 0.0026);
      ctx.strokeStyle = isPharma ? "rgba(0, 255, 178, 0.72)" : `${accent}AA`;
      ctx.stroke();

      // Top accent & gold hairline detail
      ctx.fillStyle = accent;
      ctx.fillRect(x + w * 0.06, y + h * 0.09, w * 0.24, Math.max(2, h * 0.025));
      ctx.fillStyle = "rgba(245, 208, 97, 0.85)";
      ctx.fillRect(x + w * 0.32, y + h * 0.09, w * 0.08, Math.max(2, h * 0.025));

      // Badge pill
      const badgeFontSize = Math.max(7, Math.round(h * 0.105));
      ctx.font = `700 ${badgeFontSize}px monospace`;
      ctx.fillStyle = accent;
      ctx.fillText(project.badge.toUpperCase(), x + w * 0.06, y + h * 0.27);

      // Project title
      const titleFontSize = Math.max(10, Math.round(h * 0.165));
      ctx.font = `700 ${titleFontSize}px sans-serif`;
      ctx.fillStyle = "#FFFFFF";
      const maxTextW = w * 0.88;
      const words = project.name.split(" ");
      let line1 = "";
      let line2 = "";
      for (const word of words) {
        const test = line1 ? `${line1} ${word}` : word;
        if (ctx.measureText(test).width <= maxTextW) {
          line1 = test;
        } else {
          line2 = line2 ? `${line2} ${word}` : word;
        }
      }
      ctx.fillText(line1, x + w * 0.06, y + h * 0.54, maxTextW);
      if (line2) {
        ctx.fillText(line2, x + w * 0.06, y + h * 0.72, maxTextW);
      }

      // Feature summary line
      const featFontSize = Math.max(6, Math.round(h * 0.09));
      ctx.font = `500 ${featFontSize}px monospace`;
      ctx.fillStyle = "rgba(220, 228, 242, 0.82)";
      ctx.fillText(project.features.slice(0, 2).join("  •  "), x + w * 0.06, y + h * 0.9, maxTextW);
    });
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = size >= 1024 ? 4 : 1;
  texture.needsUpdate = true;
  return texture;
}

function createPanelGeometry(index: number): THREE.PlaneGeometry {
  const geo = new THREE.PlaneGeometry(2.45, 1.12, 1, 1);
  const col = index % ATLAS_COLS;
  const row = Math.floor(index / ATLAS_COLS);

  const u0 = col / ATLAS_COLS;
  const u1 = (col + 1) / ATLAS_COLS;
  const vTop = 1 - row / ATLAS_ROWS;
  const vBottom = 1 - (row + 1) / ATLAS_ROWS;

  const uv = geo.attributes.uv;
  uv.setXY(0, u0, vTop);
  uv.setXY(1, u1, vTop);
  uv.setXY(2, u0, vBottom);
  uv.setXY(3, u1, vBottom);
  uv.needsUpdate = true;
  return geo;
}

/* ============================================================================
   1. LUXURY NEBULA & SILK-AURORA SKY DOME SHADER
   ============================================================================ */
const SKY_VERT = /* glsl */ `
  varying vec3 vDir;
  void main() {
    vDir = normalize(position);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const SKY_FRAG = /* glsl */ `
  uniform float uTime;
  uniform vec2 uPointer;
  uniform vec3 uAccentColor;
  uniform float uPulse;
  varying vec3 vDir;

  float hash31(vec3 p) {
    p = fract(p * 0.1031);
    p += dot(p, p.yzx + 33.33);
    return fract((p.x + p.y) * p.z);
  }

  void main() {
    vec3 dir = normalize(vDir + vec3(uPointer.x * 0.08, uPointer.y * 0.06, 0.0));
    float elev = dir.y * 0.5 + 0.5;

    // Deep royal obsidian velvet base
    vec3 col = mix(vec3(0.015, 0.018, 0.042), vec3(0.032, 0.042, 0.095), smoothstep(0.0, 0.65, elev));

    // Flowing silk-aurora waves (Gold, Cyan, Royal Violet)
    float w1 = sin(dir.x * 4.2 + uTime * 0.32 + sin(dir.z * 2.8 - uTime * 0.22));
    float w2 = cos(dir.z * 3.6 - uTime * 0.26 + sin(dir.x * 3.1 + uTime * 0.18));
    float ribbon1 = exp(-pow((dir.y - 0.12 - w1 * 0.16) * 4.2, 2.0));
    float ribbon2 = exp(-pow((dir.y + 0.05 - w2 * 0.14) * 5.0, 2.0));

    vec3 champagneGold = vec3(0.96, 0.80, 0.38);
    vec3 royalViolet = vec3(0.45, 0.34, 0.98);

    col += mix(uAccentColor, royalViolet, 0.45) * ribbon1 * (0.28 + 0.18 * uPulse);
    col += champagneGold * ribbon2 * (0.16 + 0.12 * sin(uTime * 0.6 + dir.x * 2.0) + 0.14 * uPulse);

    // Horizon luminance glow
    float horizonGlow = exp(-abs(dir.y + 0.08) * 6.5);
    col += mix(royalViolet, uAccentColor, 0.5) * horizonGlow * 0.22;

    // Crisp multi-layer luxury pinpoint stardust (circular falloff inside cell, zero square artifacts)
    vec3 starGrid = dir * 120.0;
    vec3 cell = floor(starGrid);
    vec3 f = fract(starGrid) - 0.5;
    float rnd = hash31(cell);
    if (rnd > 0.968) {
      vec3 jitter = vec3(hash31(cell + 1.1), hash31(cell + 2.3), hash31(cell + 3.7)) - 0.5;
      float d = length(f - jitter * 0.45);
      float dotGlow = smoothstep(0.14, 0.015, d);
      float twinkle = 0.55 + 0.45 * sin(uTime * 2.4 + rnd * 120.0);
      vec3 starTint = rnd > 0.985 ? champagneGold : vec3(0.84, 0.95, 1.0);
      col += starTint * dotGlow * twinkle * (0.85 + 0.5 * uPulse);
    }

    gl_FragColor = vec4(col, 1.0);
  }
`;

/* ============================================================================
   2. IRIDESCENT QUANTUM CRYSTAL CORE SHADER
   ============================================================================ */
const CORE_VERT = /* glsl */ `
  uniform float uTime;
  uniform float uPulse;
  varying vec3 vWorldPos;
  varying vec3 vViewDir;
  varying vec3 vLocalPos;

  void main() {
    vLocalPos = position;
    float breathe = 1.0 + 0.03 * sin(uTime * 1.8 + position.y * 3.0) + 0.07 * uPulse;
    vec3 displaced = position * breathe;
    vec4 wp = modelMatrix * vec4(displaced, 1.0);
    vWorldPos = wp.xyz;
    vViewDir = normalize(cameraPosition - wp.xyz);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const CORE_FRAG = /* glsl */ `
  uniform float uTime;
  uniform vec3 uAccentColor;
  uniform float uPulse;
  varying vec3 vWorldPos;
  varying vec3 vViewDir;
  varying vec3 vLocalPos;

  void main() {
    // True crisp diamond facet normal via screen-space derivatives
    vec3 N = normalize(cross(dFdx(vWorldPos), dFdy(vWorldPos)));
    vec3 V = normalize(vViewDir);
    float ndv = abs(dot(N, V));
    float fresnel = pow(1.0 - ndv, 1.55);

    vec3 gold = vec3(1.0, 0.86, 0.46);
    vec3 violet = vec3(0.58, 0.42, 1.0);
    float shimmer = 0.5 + 0.5 * sin(vLocalPos.y * 8.0 - uTime * 2.4 + vLocalPos.x * 5.0);

    // Rich jewel-like base gradient + dual studio key lights
    vec3 L1 = normalize(vec3(0.65, 0.85, 0.75));
    vec3 L2 = normalize(vec3(-0.7, 0.3, 0.6));
    float spec1 = pow(max(dot(N, normalize(L1 + V)), 0.0), 22.0);
    float spec2 = pow(max(dot(N, normalize(L2 + V)), 0.0), 18.0);

    vec3 innerGlow = mix(violet * 0.55, uAccentColor * 0.72, shimmer);
    vec3 rimCol = mix(uAccentColor, gold, 0.45 + 0.35 * sin(uTime * 1.2 + vLocalPos.x * 3.0));
    vec3 col = innerGlow * 0.75 + rimCol * fresnel * (1.55 + 0.85 * uPulse) + gold * spec1 * 1.4 + uAccentColor * spec2 * 1.1;

    float alpha = clamp(0.68 + fresnel * 0.32, 0.65, 0.98);
    gl_FragColor = vec4(col, alpha);
  }
`;

/* ============================================================================
   3. INTERACTIVE CURSOR-REACTIVE CHAMPAGNE & CYAN STARDUST SHADER
   ============================================================================ */
const PARTICLE_VERT = /* glsl */ `
  attribute float aSize;
  attribute float aPhase;
  attribute float aTone;

  uniform float uTime;
  uniform float uPixelRatio;
  uniform vec3 uPointerWorld;
  uniform float uScrollBoost;
  uniform float uPulse;

  varying float vTone;
  varying float vEnergy;

  void main() {
    vTone = aTone;
    vec3 pos = position;

    // Orbital drift & helical elegance
    float angle = uTime * (0.09 + aPhase * 0.05) + pos.y * 0.06;
    float cs = cos(angle);
    float sn = sin(angle);
    pos.xz = mat2(cs, -sn, sn, cs) * pos.xz;
    pos.y += sin(uTime * 0.7 + aPhase * 6.28) * 0.32;

    // Interactive cursor magnetic swirl & gentle repulsion
    vec2 toCursor = pos.xy - uPointerWorld.xy;
    float dist = length(toCursor);
    float influence = smoothstep(4.2, 0.0, dist);
    vec2 swirlDir = vec2(-toCursor.y, toCursor.x) / max(dist, 0.25);
    pos.xy += normalize(toCursor + vec2(0.001)) * influence * 0.85 + swirlDir * influence * 0.65;
    pos.z += influence * 0.9;

    vEnergy = clamp(0.45 + 0.55 * influence + 0.35 * uPulse + uScrollBoost * 0.4, 0.3, 1.5);

    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    gl_PointSize = aSize * uPixelRatio * (1.0 + influence * 1.15 + uPulse * 0.45) * (16.0 / max(-mvPos.z, 2.0));
    gl_Position = projectionMatrix * mvPos;
  }
`;

const PARTICLE_FRAG = /* glsl */ `
  uniform vec3 uAccentColor;
  varying float vTone;
  varying float vEnergy;

  void main() {
    vec2 c = gl_PointCoord - vec2(0.5);
    float d = length(c);
    if (d > 0.5) discard;

    float core = smoothstep(0.5, 0.05, d);
    float sparkle = pow(core, 2.4);

    vec3 gold = vec3(0.98, 0.84, 0.45);
    vec3 violet = vec3(0.56, 0.44, 1.0);
    vec3 tint = vTone < 0.33 ? gold : (vTone < 0.68 ? uAccentColor : violet);
    vec3 col = mix(tint, vec3(1.0), sparkle * 0.55) * vEnergy;

    gl_FragColor = vec4(col, core * 0.9);
  }
`;

/* ============================================================================
   4. UPGRADED MIRROR-OBSIDIAN CONSTELLATION FLOOR SHADER
   ============================================================================ */
const FLOOR_VERT = /* glsl */ `
  varying vec2 vWorldXz;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldXz = wp.xz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const FLOOR_FRAG = /* glsl */ `
  uniform vec3 uAccentColor;
  uniform float uShowReflection;
  uniform float uTime;
  uniform float uPulse;

  varying vec2 vWorldXz;

  void main() {
    vec2 centered = vWorldXz - vec2(0.0, -1.6);
    float radius = length(centered);

    // Fine coordinate grid
    vec2 grid = abs(fract(vWorldXz * 0.65 - 0.5) - 0.5) / max(fwidth(vWorldXz * 0.65), vec2(0.001));
    float line = 1.0 - min(min(grid.x, grid.y), 1.0);

    // Concentric astrolabe compass rings
    float ringDist1 = abs(radius - 2.3);
    float ringDist2 = abs(radius - 5.6);
    float ringDist3 = abs(radius - 8.8);
    float compassRings =
      smoothstep(0.055, 0.0, ringDist1) * 0.7 +
      smoothstep(0.045, 0.0, ringDist2) * 0.55 +
      smoothstep(0.045, 0.0, ringDist3) * 0.35;

    // Sweeping golden radar/light beam
    float theta = atan(centered.y, centered.x);
    float sweep = pow(0.5 + 0.5 * cos(theta - uTime * 0.55), 8.0) * smoothstep(11.0, 1.2, radius);

    float edgeFade = 1.0 - smoothstep(4.5, 16.5, radius);

    // Core reflection halo & front panel pool
    float corePool = exp(-radius * radius * 0.22) * (0.42 + 0.25 * uPulse);
    float frontDist = length(vWorldXz - vec2(0.0, 4.2));
    float frontPool = uShowReflection * exp(-frontDist * frontDist * 0.14) * 0.32;

    vec3 gold = vec3(0.96, 0.80, 0.38);
    vec3 col = mix(vec3(0.08, 0.14, 0.26), uAccentColor, 0.4) * line * 0.34;
    col += mix(gold, uAccentColor, 0.5) * compassRings * 0.75;
    col += gold * sweep * 0.22;
    col += uAccentColor * (corePool + frontPool);

    float alpha = clamp((line * 0.24 + compassRings * 0.55 + sweep * 0.22 + corePool + frontPool) * edgeFade, 0.0, 0.92);
    gl_FragColor = vec4(col, alpha);
  }
`;

function scrollToProjectCard(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({
    behavior: isReducedMotion() ? "auto" : "smooth",
    block: "center",
  });
}

function ProjectsOrbitContent() {
  const tier = useQualityTierContext();
  const hasFirstFrame = useHasFirstFrame();
  const isLite = tier === "lite";
  const { size, camera, gl } = useThree();

  const orbitGroupRef = useRef<THREE.Group>(null);
  const coreGroupRef = useRef<THREE.Group>(null);
  const cageRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring3Ref = useRef<THREE.Mesh>(null);
  const shardsRef = useRef<THREE.InstancedMesh>(null);
  const panelRefs = useRef<(THREE.Mesh | null)[]>([]);

  const smoothOrbitAngle = useRef(0);
  const smoothTiltX = useRef(0);
  const smoothTiltY = useRef(0);
  const dragAngle = useRef(0);
  const dragInertia = useRef(0);
  const lastDragX = useRef(0);
  const lastReportedActive = useRef<string | null>(null);
  const lastFocusNonce = useRef(0);
  const lastScroll = useRef(0);
  const pulseEnergy = useRef(0);

  const scrollProgressRef = useOverlayScrollProgress(
    "scroll-container-projects",
    "overlay-container-projects"
  );

  const scratch = useMemo(
    () => ({
      worldPos: new THREE.Vector3(),
      proj: new THREE.Vector3(),
      accentColor: new THREE.Color("#00D9FF"),
      dummy: new THREE.Object3D(),
      pointerWorld: new THREE.Vector3(),
    }),
    []
  );

  // CanvasTexture atlas (256px on Lite & initial frame, 1024px on Full after first frame)
  const atlasSize = isLite ? 256 : hasFirstFrame ? 1024 : 512;
  const atlasTexture = useMemo(() => createProjectAtlasTexture(atlasSize), [atlasSize]);

  // Carousel panel resources
  const panelResources = useMemo(() => {
    return PROJECTS.map((project, idx) => {
      const geo = createPanelGeometry(idx);
      const isPharma = project.id === "pharma-quotation-system";
      const accent = getProjectAccent(project);
      const mat = isLite
        ? new THREE.MeshBasicMaterial({
          map: atlasTexture,
          transparent: true,
          opacity: 0.9,
          side: THREE.DoubleSide,
        })
        : new THREE.MeshStandardMaterial({
            map: atlasTexture,
            transparent: true,
            opacity: 0.94,
            roughness: isPharma ? 0.22 : 0.32,
            metalness: 0.25,
            emissive: new THREE.Color(accent),
            emissiveIntensity: isPharma ? 0.22 : 0.14,
            side: THREE.DoubleSide,
          });
      return { project, geo, mat, accent };
    });
  }, [atlasTexture, isLite]);

  // 1. Luxury Sky Aurora Dome
  const skyGeo = useMemo(() => new THREE.SphereGeometry(42, 32, 24), []);
  const skyMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: SKY_VERT,
        fragmentShader: SKY_FRAG,
        side: THREE.BackSide,
        depthWrite: false,
        uniforms: {
          uTime: { value: 0 },
          uPointer: { value: new THREE.Vector2(0, 0) },
          uAccentColor: { value: new THREE.Color("#00D9FF") },
          uPulse: { value: 0 },
        },
      }),
    []
  );

  // 2. Iridescent Core Monument & Rings
  const coreGeo = useMemo(() => new THREE.IcosahedronGeometry(1.18, 1), []);
  const coreMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: CORE_VERT,
        fragmentShader: CORE_FRAG,
        transparent: true,
        uniforms: {
          uTime: { value: 0 },
          uAccentColor: { value: new THREE.Color("#00D9FF") },
          uPulse: { value: 0 },
        },
      }),
    []
  );

  const cageGeo = useMemo(() => new THREE.IcosahedronGeometry(1.62, 0), []);
  const cageMat = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: "#F8DC78",
        wireframe: true,
        transparent: true,
        opacity: 0.48,
      }),
    []
  );

  const ringGeos = useMemo(
    () => [
      new THREE.TorusGeometry(3.85, 0.032, 12, 140),
      new THREE.TorusGeometry(3.15, 0.026, 12, 130),
      new THREE.TorusGeometry(2.45, 0.022, 12, 120),
    ],
    []
  );

  const ringMats = useMemo(
    () => [
      new THREE.MeshBasicMaterial({ color: "#FFE07D", transparent: true, opacity: 0.88 }),
      new THREE.MeshBasicMaterial({ color: "#3CE8FF", transparent: true, opacity: 0.85 }),
      new THREE.MeshBasicMaterial({ color: "#A78BFA", transparent: true, opacity: 0.82 }),
    ],
    []
  );

  // 3. Interactive Stardust Particle Field
  const particleCount = isLite ? 240 : 820;
  const particleGeo = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const sizes = new Float32Array(particleCount);
    const phases = new Float32Array(particleCount);
    const tones = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      // Spiral galaxy / luxury vault distribution around the carousel
      const frac = i / particleCount;
      const radius = 2.2 + Math.pow(frac, 0.65) * 14.5;
      const theta = i * 2.39996 + (i % 5) * 0.35;
      positions[i * 3] = Math.cos(theta) * radius;
      positions[i * 3 + 1] = ((Math.sin(i * 17.3) * 0.5 + 0.5) - 0.5) * 9.5;
      positions[i * 3 + 2] = Math.sin(theta) * radius - 1.6;

      sizes[i] = 1.6 + (i % 7) * 0.55;
      phases[i] = (i * 0.6180339) % 1;
      tones[i] = (i * 0.381966) % 1;
    }

    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));
    geo.setAttribute("aPhase", new THREE.BufferAttribute(phases, 1));
    geo.setAttribute("aTone", new THREE.BufferAttribute(tones, 1));
    return geo;
  }, [particleCount]);

  const particleMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: PARTICLE_VERT,
        fragmentShader: PARTICLE_FRAG,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: {
          uTime: { value: 0 },
          uPixelRatio: { value: Math.min(gl.getPixelRatio(), 2) },
          uPointerWorld: { value: new THREE.Vector3(99, 99, 0) },
          uScrollBoost: { value: 0 },
          uPulse: { value: 0 },
          uAccentColor: { value: new THREE.Color("#00D9FF") },
        },
      }),
    [gl]
  );

  // 4. Floating Champagne-Gold Architectural Prisms (InstancedMesh: 1 draw call)
  const shardGeo = useMemo(() => new THREE.OctahedronGeometry(0.16, 0), []);
  const shardMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#FFE394",
        emissive: "#F5D061",
        emissiveIntensity: 0.55,
        metalness: 0.9,
        roughness: 0.14,
      }),
    []
  );

  const shardSeeds = useMemo(() => {
    return Array.from({ length: SHARD_COUNT }, (_, i) => {
      const tierIdx = i % 2;
      const angle = (i / SHARD_COUNT) * Math.PI * 2;
      const radius = tierIdx === 0 ? 7.2 : 9.4;
      const baseY = Math.sin(angle * 3.0) * 1.55 + (tierIdx === 0 ? 0.25 : -0.35);
      const speed = tierIdx === 0 ? 0.09 : -0.06;
      const scale = 0.55 + (i % 3) * 0.22;
      return { angle, radius, baseY, speed, scale, spin: 0.45 + (i % 4) * 0.2 };
    });
  }, []);

  useEffect(() => {
    const mesh = shardsRef.current;
    if (!mesh) return;
    const dummy = scratch.dummy;
    for (let i = 0; i < SHARD_COUNT; i++) {
      const s = shardSeeds[i];
      dummy.position.set(
        Math.cos(s.angle) * s.radius,
        s.baseY,
        Math.sin(s.angle) * s.radius - 1.6
      );
      dummy.rotation.set(i * 0.3, i * 0.7, 0.25);
      dummy.scale.set(s.scale * 0.45, s.scale * 2.1, s.scale * 0.45);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  }, [shardSeeds, scratch, isLite]);

  // 5. Upgraded Reflective Floor
  const floorGeo = useMemo(() => new THREE.PlaneGeometry(38, 38, 1, 1), []);
  const floorMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: FLOOR_VERT,
        fragmentShader: FLOOR_FRAG,
        transparent: true,
        depthWrite: false,
        uniforms: {
          uAccentColor: { value: new THREE.Color("#00D9FF") },
          uShowReflection: { value: isLite ? 0.0 : 1.0 },
          uTime: { value: 0 },
          uPulse: { value: 0 },
        },
      }),
    [isLite]
  );

  useEffect(() => {
    floorMat.uniforms.uShowReflection.value = isLite ? 0.0 : 1.0;
  }, [floorMat, isLite]);

  // GPU Cleanup on unmount / updates
  useEffect(() => () => atlasTexture.dispose(), [atlasTexture]);
  useEffect(
    () => () => {
      panelResources.forEach((p) => {
        p.geo.dispose();
        p.mat.dispose();
      });
    },
    [panelResources]
  );
  useEffect(
    () => () => {
      skyGeo.dispose();
      skyMat.dispose();
      coreGeo.dispose();
      coreMat.dispose();
      cageGeo.dispose();
      cageMat.dispose();
      ringGeos.forEach((g) => g.dispose());
      ringMats.forEach((m) => m.dispose());
      particleGeo.dispose();
      particleMat.dispose();
      shardGeo.dispose();
      shardMat.dispose();
      floorGeo.dispose();
      floorMat.dispose();
    },
    [
      skyGeo,
      skyMat,
      coreGeo,
      coreMat,
      cageGeo,
      cageMat,
      ringGeos,
      ringMats,
      particleGeo,
      particleMat,
      shardGeo,
      shardMat,
      floorGeo,
      floorMat,
    ]
  );

  const pickPanelAt = (clientX: number, clientY: number, maxRadiusPx: number): string | null => {
    let bestId: string | null = null;
    let bestDist = maxRadiusPx;

    for (let i = 0; i < panelRefs.current.length; i++) {
      const mesh = panelRefs.current[i];
      if (!mesh) continue;

      mesh.getWorldPosition(scratch.worldPos);
      if (scratch.worldPos.z < 1.0) continue;

      scratch.proj.copy(scratch.worldPos).project(camera);
      if (scratch.proj.z > 1) continue;

      const sx = (scratch.proj.x * 0.5 + 0.5) * size.width;
      const sy = (-scratch.proj.y * 0.5 + 0.5) * size.height;
      const dist = Math.hypot(sx - clientX, sy - clientY);
      if (dist < bestDist) {
        bestDist = dist;
        bestId = PROJECTS[i].id;
      }
    }
    return bestId;
  };

  const pointerRef = useStagePointer("scroll-container-projects", {
    onTap: (cx, cy) => {
      const hitId = pickPanelAt(cx, cy, 110);
      if (hitId) {
        const nextNonce = projectStore.get().focusNonce + 1;
        projectStore.set({
          activeId: hitId,
          hoveredId: hitId,
          focusNonce: nextNonce,
        });
        pulseEnergy.current = 1.0;
        scrollToProjectCard(hitId);
      }
    },
    sensitivityX: 0.0055,
  });

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const reduced = isReducedMotion();
    const pState = pointerRef.current;
    const syncState = projectStore.get();

    // Track scroll velocity for kinetic energy
    const scrollDelta = Math.abs(scrollProgressRef.current - lastScroll.current);
    lastScroll.current = scrollProgressRef.current;
    const scrollBoost = THREE.MathUtils.clamp(scrollDelta * 18.0, 0, 1.0);

    // Drag inertia
    const deltaX = pState.offsetX - lastDragX.current;
    lastDragX.current = pState.offsetX;
    if (pState.isDragging) {
      dragInertia.current = deltaX;
    } else {
      dragInertia.current = THREE.MathUtils.damp(dragInertia.current, 0, 5.0, dt);
    }
    dragAngle.current += dragInertia.current;

    if (syncState.focusNonce !== lastFocusNonce.current) {
      lastFocusNonce.current = syncState.focusNonce;
      dragAngle.current = 0;
      pulseEnergy.current = 1.0;
    }

    // Target cylinder angle
    const focusedId = syncState.domHoveredId || syncState.activeId;
    const focusedIdx = focusedId ? PROJECTS.findIndex((p) => p.id === focusedId) : -1;

    let baseTargetAngle = scrollProgressRef.current * (ANGLE_STEP * (PANEL_COUNT - 1));
    if (focusedIdx >= 0 && (syncState.domHoveredId || !pState.isDragging)) {
      if (syncState.domHoveredId) {
        baseTargetAngle = focusedIdx * ANGLE_STEP;
        dragAngle.current = THREE.MathUtils.damp(dragAngle.current, 0, 6.0, dt);
      }
    }

    const targetAngle = -baseTargetAngle + dragAngle.current;
    smoothOrbitAngle.current = THREE.MathUtils.damp(smoothOrbitAngle.current, targetAngle, 5.2, dt);

    const targetTiltX = reduced ? 0 : pState.ndcY * 0.08;
    const targetTiltY = reduced ? 0 : pState.ndcX * 0.11;
    smoothTiltX.current = THREE.MathUtils.damp(smoothTiltX.current, targetTiltX, 5.0, dt);
    smoothTiltY.current = THREE.MathUtils.damp(smoothTiltY.current, targetTiltY, 5.0, dt);

    // Damped pulse decay
    pulseEnergy.current = THREE.MathUtils.damp(pulseEnergy.current, 0, 3.2, dt);

    // Subtle luxury camera parallax & breathing
    if (!reduced) {
      const targetCamX = pState.ndcX * 0.55;
      const targetCamY = 0.65 + pState.ndcY * 0.35 + Math.sin(t * 0.45) * 0.08;
      const targetCamZ = 10.8 - pulseEnergy.current * 0.35;
      camera.position.x = THREE.MathUtils.damp(camera.position.x, targetCamX, 3.5, dt);
      camera.position.y = THREE.MathUtils.damp(camera.position.y, targetCamY, 3.5, dt);
      camera.position.z = THREE.MathUtils.damp(camera.position.z, targetCamZ, 3.5, dt);
      camera.lookAt(0, -0.1, -1.6);
    }

    // Update Orbit Carousel Panels
    const group = orbitGroupRef.current;
    if (group) {
      group.rotation.y = smoothOrbitAngle.current + smoothTiltY.current;
      group.rotation.x = smoothTiltX.current;
      group.updateMatrixWorld();

      let frontId: string | null = null;
      let maxZ = -Infinity;

      for (let i = 0; i < panelResources.length; i++) {
        const mesh = panelRefs.current[i];
        if (!mesh) continue;

        const baseTheta = i * ANGLE_STEP;
        const worldAngle = baseTheta + group.rotation.y;
        const frontness = Math.cos(worldAngle);

        const isHovered =
          syncState.hoveredId === PROJECTS[i].id || syncState.domHoveredId === PROJECTS[i].id;
        const targetScale =
          frontness > 0
            ? 0.92 + 0.32 * Math.pow(frontness, 1.7) + (isHovered ? 0.09 : 0)
            : 0.78 + 0.14 * (frontness + 1);
        const dampedScale = THREE.MathUtils.damp(mesh.scale.x, targetScale, 7.0, dt);
        mesh.scale.set(dampedScale, dampedScale, dampedScale);

        const targetOpacity =
          frontness > 0
            ? 0.36 + 0.52 * Math.pow(frontness, 1.3)
            : 0.14 + 0.22 * Math.max(0, frontness + 1);
        panelResources[i].mat.opacity = THREE.MathUtils.damp(
          panelResources[i].mat.opacity,
          isHovered ? 0.98 : targetOpacity,
          7.0,
          dt
        );

        mesh.getWorldPosition(scratch.worldPos);
        if (scratch.worldPos.z > maxZ) {
          maxZ = scratch.worldPos.z;
          frontId = PROJECTS[i].id;
        }
      }

      if (frontId && frontId !== lastReportedActive.current) {
        lastReportedActive.current = frontId;
        pulseEnergy.current = Math.max(pulseEnergy.current, 0.75);
        const matched = PROJECTS.find((p) => p.id === frontId);
        if (matched) {
          scratch.accentColor.set(getProjectAccent(matched));
        }
      }
    }

    // Smoothly interpolate scene accent color
    skyMat.uniforms.uAccentColor.value.lerp(scratch.accentColor, dt * 4.0);
    coreMat.uniforms.uAccentColor.value.copy(skyMat.uniforms.uAccentColor.value);
    particleMat.uniforms.uAccentColor.value.copy(skyMat.uniforms.uAccentColor.value);
    floorMat.uniforms.uAccentColor.value.copy(skyMat.uniforms.uAccentColor.value);

    // Update shaders uniforms
    skyMat.uniforms.uTime.value = t;
    skyMat.uniforms.uPointer.value.set(pState.ndcX, pState.ndcY);
    skyMat.uniforms.uPulse.value = pulseEnergy.current;

    coreMat.uniforms.uTime.value = t;
    coreMat.uniforms.uPulse.value = pulseEnergy.current;

    floorMat.uniforms.uTime.value = t;
    floorMat.uniforms.uPulse.value = pulseEnergy.current;

    // Cursor 3D interaction point for particles
    if (pState.hasPointer) {
      scratch.pointerWorld.set(pState.ndcX * 6.5, pState.ndcY * 3.8, 1.5);
    } else {
      scratch.pointerWorld.set(99, 99, 0);
    }
    particleMat.uniforms.uPointerWorld.value.lerp(scratch.pointerWorld, dt * 7.0);
    particleMat.uniforms.uTime.value = t;
    particleMat.uniforms.uScrollBoost.value = THREE.MathUtils.damp(
      particleMat.uniforms.uScrollBoost.value,
      scrollBoost,
      5.0,
      dt
    );
    particleMat.uniforms.uPulse.value = pulseEnergy.current;

    // Animate Kinetic Astrolabe & Rings
    const speedMult = 1 + pulseEnergy.current * 2.2 + Math.abs(dragInertia.current) * 8.0;
    if (coreGroupRef.current && !reduced) {
      coreGroupRef.current.position.y = 0.1 + Math.sin(t * 1.1) * 0.14;
      coreGroupRef.current.rotation.y += dt * 0.25 * speedMult;
      coreGroupRef.current.rotation.x = THREE.MathUtils.damp(
        coreGroupRef.current.rotation.x,
        pState.ndcY * 0.28,
        4.5,
        dt
      );
      coreGroupRef.current.rotation.z = THREE.MathUtils.damp(
        coreGroupRef.current.rotation.z,
        -pState.ndcX * 0.28,
        4.5,
        dt
      );
    }

    if (cageRef.current && !reduced) {
      cageRef.current.rotation.y -= dt * 0.35 * speedMult;
      cageRef.current.rotation.x += dt * 0.18 * speedMult;
    }

    if (ring1Ref.current && !reduced) {
      ring1Ref.current.rotation.x = Math.PI * 0.35 + Math.sin(t * 0.4) * 0.15;
      ring1Ref.current.rotation.y += dt * 0.42 * speedMult;
    }
    if (ring2Ref.current && !reduced) {
      ring2Ref.current.rotation.y = Math.cos(t * 0.35) * 0.3;
      ring2Ref.current.rotation.x -= dt * 0.55 * speedMult;
    }
    if (ring3Ref.current && !reduced) {
      ring3Ref.current.rotation.z += dt * 0.68 * speedMult;
      ring3Ref.current.rotation.x = Math.PI * 0.18 + Math.cos(t * 0.5) * 0.25;
    }

    // Animate 48 Floating Architectural Prisms
    if (shardsRef.current && !isLite && !reduced) {
      const dummy = scratch.dummy;
      for (let i = 0; i < SHARD_COUNT; i++) {
        const s = shardSeeds[i];
        const a = s.angle + t * s.speed + smoothOrbitAngle.current * 0.18;
        dummy.position.set(
          Math.cos(a) * s.radius,
          s.baseY + Math.sin(t * 0.8 + i) * 0.35,
          Math.sin(a) * s.radius - 1.6
        );
        dummy.rotation.set(t * s.spin + i * 0.3, t * s.spin * 0.7, 0.25);
        const pulseScale = s.scale * (1 + pulseEnergy.current * 0.28);
        dummy.scale.set(pulseScale * 0.45, pulseScale * 2.1, pulseScale * 0.45);
        dummy.updateMatrix();
        shardsRef.current.setMatrixAt(i, dummy.matrix);
      }
      shardsRef.current.instanceMatrix.needsUpdate = true;
    }

    // Hover picking on front panels
    if (pState.hasPointer && !pState.overDomControl && !pState.isDragging) {
      const hovered = pickPanelAt(pState.clientX, pState.clientY, 100);
      if (hovered !== syncState.hoveredId) {
        projectStore.set({ hoveredId: hovered });
      }
    } else if (pState.overDomControl && syncState.hoveredId !== null) {
      projectStore.set({ hoveredId: null });
    }
  });

  return (
    <>
      <color attach="background" args={["#04050b"]} />

      {!isLite && (
        <>
          <ambientLight intensity={1.2} />
          <directionalLight position={[5, 8, 9]} intensity={1.6} color="#FFFFFF" />
          <pointLight position={[0, 1.5, -1.6]} intensity={2.4} distance={14} color="#00D9FF" />
          <pointLight position={[-4, 3, 2]} intensity={1.4} distance={16} color="#F5D061" />
        </>
      )}

      {/* 1. Luxury Nebula & Silk-Aurora Sky Dome */}
      <mesh geometry={skyGeo} material={skyMat} renderOrder={-10} />

      {/* 2. Sovereign Kinetic Astrolabe & Iridescent Crystal Monument */}
      <group
        ref={coreGroupRef}
        position={[0, 0.1, -1.6]}
        scale={size.width < 640 ? 0.68 : 1.0}
      >
        <mesh geometry={coreGeo} material={coreMat} />

        {!isLite && (
          <>
            <mesh ref={cageRef} geometry={cageGeo} material={cageMat} />
            <mesh ref={ring1Ref} geometry={ringGeos[0]} material={ringMats[0]} />
            <mesh ref={ring2Ref} geometry={ringGeos[1]} material={ringMats[1]} />
            <mesh ref={ring3Ref} geometry={ringGeos[2]} material={ringMats[2]} />
          </>
        )}
      </group>

      {/* 3. 48 Floating Champagne-Gold Architectural Prisms */}
      {!isLite && (
        <instancedMesh
          ref={shardsRef}
          args={[shardGeo, shardMat, SHARD_COUNT]}
          frustumCulled={false}
        />
      )}

      {/* 4. Cursor-Reactive Stardust & Champagne Bokeh Field */}
      <points geometry={particleGeo} material={particleMat} frustumCulled={false} />

      {/* 5. Cylinder gallery of 10 translucent project glass panels */}
      <group ref={orbitGroupRef} position={[0, -0.32, -1.6]} scale={size.width < 640 ? 0.78 : 1}>
        {panelResources.map((item, idx) => {
          const theta = idx * ANGLE_STEP;
          const x = Math.sin(theta) * CYLINDER_RADIUS;
          const z = Math.cos(theta) * CYLINDER_RADIUS;
          return (
            <mesh
              key={item.project.id}
              ref={(el) => {
                panelRefs.current[idx] = el;
              }}
              position={[x, 0, z]}
              rotation={[0, theta, 0]}
              geometry={item.geo}
              material={item.mat}
            />
          );
        })}
      </group>

      {/* 6. Mirror-Obsidian Polar Constellation Floor */}
      <mesh
        position={[0, -2.35, -1.6]}
        rotation={[-Math.PI / 2, 0, 0]}
        geometry={floorGeo}
        material={floorMat}
      />

      {tier === "full" && hasFirstFrame && (
        <EffectComposer multisampling={0}>
          <Bloom luminanceThreshold={0.42} luminanceSmoothing={0.85} intensity={1.15} mipmapBlur />
        </EffectComposer>
      )}
    </>
  );
}

export default function ProjectsScene({
  triggerTime,
}: {
  triggerTime?: number | null;
}) {
  return (
    <SceneShell
      triggerTime={triggerTime}
      camera={{ position: [0, 0.65, 10.8], fov: 45 }}
      gl={{ powerPreference: "high-performance", antialias: false }}
    >
      <ProjectsOrbitContent />
    </SceneShell>
  );
}
