import React, { useRef, useEffect, useState } from 'react';
import * as THREE from 'three';
import { PORTFOLIO_PROJECTS } from '../data/portfolioData';
import type { Project } from '../data/portfolioData';
import { gsap } from 'gsap';

interface ProjectsProps {
  onSelectProject: (p: Project) => void;
}

const CONFIG = {
  FOV: 42,
  CAM_Z: 9,
  CARD_W: 3.4,
  SPACING: 0.13,
  RAIL_SPAN: 1.7,
  FLY_SPAN: 0.35,
  HOLD: 0.12,
  RAIL: [
    [0, 3, -60],
    [-10, 2, -34],
    [-12, 0.5, -14],
    [-7, -0.4, -1],
    [0, -0.8, 3.2],
    [7, -0.4, -1],
    [12, 0.6, -12],
    [9, 1.6, -26],
    [2, 2.2, -34],
  ] as [number, number, number][],
  RAIL_MOBILE: [
    [0, 3, -50],
    [-4, 1.5, -26],
    [-3.5, 0, -8],
    [0, -0.6, 2.5],
    [3.5, 0, -8],
    [4, 1.5, -24],
    [1, 2.4, -32],
  ] as [number, number, number][],
};

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

function getTotalSpan(count: number) {
  return CONFIG.RAIL_SPAN + CONFIG.FLY_SPAN + (count - 1) * CONFIG.SPACING + CONFIG.HOLD;
}

function getCardProgress(scrollNorm: number, index: number, total: number) {
  const r = clamp01(scrollNorm) * getTotalSpan(total) - index * CONFIG.SPACING;
  return {
    rail: clamp01(r / CONFIG.RAIL_SPAN),
    fly: clamp01((r - CONFIG.RAIL_SPAN) / CONFIG.FLY_SPAN),
    opacity: r <= 0 ? 0 : Math.min(1, r / 0.12),
  };
}

function computeGridCells(count: number, width: number, height: number, fov: number, camZ: number) {
  const vFovRad = (fov / 2) * (Math.PI / 180);
  const viewH = 2 * camZ * Math.tan(vFovRad);
  const aspect = width / height;
  const viewW = viewH * aspect;
  const cols = aspect < 0.8 ? 2 : 3;
  const rows = Math.ceil(count / cols);
  const topFrac = Math.min(0.42, Math.max(0.27, 250 / Math.max(height, 1)));
  const topReserved = viewH * topFrac;
  const availH = viewH - topReserved - viewH * 0.02;
  const gap = Math.min(viewW, viewH) * 0.016;
  const cardAspect = 16 / 9;
  let cellW = Math.min((viewW * 0.97 - gap * (cols - 1)) / cols, ((availH - gap * (rows - 1)) / rows) * cardAspect);
  cellW = Math.max(cellW, 0.5);
  const cellH = cellW / cardAspect;
  const totalGridW = cols * cellW + (cols - 1) * gap;
  const totalGridH = rows * cellH + (rows - 1) * gap;
  const startY = viewH / 2 - topReserved - (availH - totalGridH) / 2;

  const cells = Array.from({ length: count }, (_, idx) => {
    const c = idx % cols;
    const r = Math.floor(idx / cols);
    return {
      x: -totalGridW / 2 + cellW / 2 + c * (cellW + gap),
      y: startY - cellH / 2 - r * (cellH + gap),
      side: cols > 1 && c === 0 ? -1 : cols > 1 && c === cols - 1 ? 1 : 0,
      vert: r === 0 ? 1 : r === rows - 1 ? -1 : 0,
    };
  });

  return { cells, cellW, cellH, cols, rows };
}

const ASPECT_16_9 = 16 / 9;

/* ───────────── Custom Crimson Glass Card + Vector Chart Generator ───────────── */
function drawRoundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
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

function drawCardDiagram(ctx: CanvasRenderingContext2D, idx: number) {
  const cx = 1010;
  const cy = 265;
  ctx.save();

  if (idx === 0 || idx === 2 || idx === 3) {
    // Rising Bar + Trend Line Chart (Material Flow / PO Financial Growth)
    const bars = idx === 3 ? [65, 95, 82, 130, 155, 195, 235] : [75, 110, 95, 145, 130, 180, 210];
    const startX = 835;
    const baseY = 395;
    bars.forEach((h, i) => {
      const bx = startX + i * 48;
      ctx.fillStyle = i >= 5 ? 'rgba(239, 68, 68, 0.55)' : 'rgba(255, 255, 255, 0.14)';
      drawRoundRect(ctx, bx, baseY - h, 14, h, 7);
      ctx.fill();
    });
    // Trend line
    ctx.beginPath();
    bars.forEach((h, i) => {
      const lx = startX + i * 48 + 7;
      const ly = baseY - h - 22;
      if (i === 0) ctx.moveTo(lx, ly);
      else ctx.lineTo(lx, ly);
    });
    ctx.strokeStyle = '#ef4444';
    ctx.lineWidth = 4;
    ctx.stroke();
  } else if (idx === 1) {
    // Sine Wave Flow Diagram (PR -> RFQ -> PO Supply Chain Waves)
    for (let w = 0; w < 5; w++) {
      ctx.beginPath();
      for (let x = 0; x <= 320; x += 8) {
        const px = 840 + x;
        const py = 185 + w * 46 + Math.sin(x * 0.022 + w * 0.6) * 20;
        if (x === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.strokeStyle = w === 2 ? 'rgba(239, 68, 68, 0.7)' : 'rgba(255, 255, 255, 0.16)';
      ctx.lineWidth = w === 2 ? 3.5 : 2;
      ctx.stroke();
    }
  } else if (idx === 4) {
    // Vendor Bid Comparison Matrix (3 Supplier Bars + Lowest Cost Highlight)
    const rows = [
      { label: 'V-A', w: 290, active: false },
      { label: 'V-B', w: 225, active: true },
      { label: 'V-C', w: 315, active: false },
    ];
    rows.forEach((row, i) => {
      const ry = 175 + i * 74;
      ctx.fillStyle = 'rgba(255,255,255,0.07)';
      drawRoundRect(ctx, 845, ry, 325, 34, 17);
      ctx.fill();

      ctx.fillStyle = row.active ? '#ef4444' : 'rgba(255,255,255,0.22)';
      drawRoundRect(ctx, 845, ry, row.w, 34, 17);
      ctx.fill();
    });
  } else {
    // Concentric Hexagon Radar (ISO Document Control System)
    const radii = [165, 125, 85, 45];
    radii.forEach((r, level) => {
      ctx.beginPath();
      for (let s = 0; s < 6; s++) {
        const ang = (Math.PI / 3) * s - Math.PI / 2;
        const px = cx + r * Math.cos(ang);
        const py = cy + r * Math.sin(ang);
        if (s === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.strokeStyle = level === 1 ? 'rgba(239, 68, 68, 0.65)' : 'rgba(255, 255, 255, 0.18)';
      ctx.lineWidth = level === 1 ? 3 : 2;
      ctx.stroke();
    });
    // Spokes
    for (let s = 0; s < 6; s++) {
      const ang = (Math.PI / 3) * s - Math.PI / 2;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + 165 * Math.cos(ang), cy + 165 * Math.sin(ang));
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }
  }

  ctx.restore();
}

function createProjectCardCanvas(proj: Project, idx: number): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = 1280;
  canvas.height = 720;
  const ctx = canvas.getContext('2d')!;

  // 1. Dark obsidian base
  ctx.fillStyle = '#0c080a';
  ctx.fillRect(0, 0, 1280, 720);

  // 2. Crimson ambient radial glow (top-right)
  const grad = ctx.createRadialGradient(1020, 140, 40, 950, 200, 780);
  grad.addColorStop(0, 'rgba(185, 24, 38, 0.48)');
  grad.addColorStop(0.55, 'rgba(95, 12, 20, 0.22)');
  grad.addColorStop(1, 'rgba(12, 8, 10, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1280, 720);

  // 3. Subtle grid texture
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.03)';
  ctx.lineWidth = 1;
  for (let x = 0; x < 1280; x += 64) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 720);
    ctx.stroke();
  }
  for (let y = 0; y < 720; y += 64) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(1280, y);
    ctx.stroke();
  }

  // 4. Right-side custom vector chart/diagram
  drawCardDiagram(ctx, idx);

  // 5. Top-left index number ("01", "02"...) + red bar
  const numStr = String(idx + 1).padStart(2, '0');
  ctx.fillStyle = '#ef4444';
  ctx.font = '800 34px Inter, system-ui, sans-serif';
  ctx.fillText(numStr, 68, 96);
  drawRoundRect(ctx, 68, 112, 46, 6, 3);
  ctx.fill();

  // 6. Project Title & Subtitle
  ctx.fillStyle = '#ffffff';
  ctx.font = '900 56px Inter, system-ui, sans-serif';
  const titleText = proj.title.length > 26 ? proj.title.slice(0, 25) + '…' : proj.title;
  ctx.fillText(titleText, 68, 495);

  ctx.fillStyle = '#9ca3af';
  ctx.font = '500 28px Inter, system-ui, sans-serif';
  ctx.fillText(proj.subtitle, 68, 546);

  // 7. Bottom Tags Pills
  let tagX = 68;
  const tags = (proj.tags || [proj.category]).slice(0, 3);
  ctx.font = '700 21px Inter, system-ui, sans-serif';
  tags.forEach((tag) => {
    const tw = ctx.measureText(tag).width + 44;
    ctx.fillStyle = 'rgba(255, 255, 255, 0.06)';
    drawRoundRect(ctx, tagX, 594, tw, 52, 26);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = '#e5e7eb';
    ctx.fillText(tag, tagX + 22, 627);
    tagX += tw + 14;
  });

  // 8. Bottom-right Crimson "Open ↗" Pill Button
  const btnW = 165;
  const btnH = 54;
  const btnX = 1280 - 68 - btnW;
  const btnY = 593;
  ctx.fillStyle = '#dc2626';
  drawRoundRect(ctx, btnX, btnY, btnW, btnH, 27);
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.font = '800 23px Inter, system-ui, sans-serif';
  ctx.fillText('Open ↗', btnX + 38, btnY + 35);

  return canvas;
}

const VERT_SHADER = `
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
`;

const FRAG_SHADER = `
  uniform sampler2D map;
  uniform vec2 uvScale;
  uniform vec2 uvOffset;
  uniform float uOpacity;
  uniform float uHover;
  uniform float uReady;
  varying vec2 vUv;
  float rbox(vec2 p, vec2 b, float r) { vec2 q = abs(p) - b + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }
  void main() {
    vec2 uv = vUv;
    if (!gl_FrontFacing) uv.x = 1.0 - uv.x;
    vec2 p = (uv - 0.5) * vec2(${ASPECT_16_9.toFixed(4)}, 1.0);
    float d = rbox(p, vec2(${(ASPECT_16_9 / 2).toFixed(4)}, 0.5), 0.07);
    float mask = 1.0 - smoothstep(-0.003, 0.003, d);
    if (mask < 0.01) discard;
    vec3 tex = texture2D(map, uv * uvScale + uvOffset).rgb;
    vec3 col = mix(vec3(0.05, 0.035, 0.045), tex, uReady);
    col *= 0.88 + 0.22 * uHover;
    col += vec3(1.0) * 0.05 * smoothstep(0.55, 1.0, uv.y) * (1.0 - uv.x * 0.6);
    col += vec3(1.0, 0.12, 0.2) * 0.16 * uHover * smoothstep(0.45, 0.0, uv.y);
    float rim = smoothstep(-0.022, -0.004, d);
    vec3 rimCol = mix(vec3(0.75, 0.75, 0.8), vec3(1.0, 0.3, 0.38), uHover);
    col = mix(col, rimCol, rim * (0.35 + 0.35 * uHover));
    gl_FragColor = vec4(col, mask * uOpacity);
  }
`;

function ProjectCardFallback({ project, idx }: { project: Project; idx: number }) {
  const [dataUrl, setDataUrl] = useState<string>('');
  useEffect(() => {
    setDataUrl(createProjectCardCanvas(project, idx).toDataURL('image/png'));
  }, [project, idx]);

  return (
    <div className="aspect-video w-full overflow-hidden bg-[#0c080a]">
      {dataUrl && <img src={dataUrl} alt={project.title} className="w-full h-full object-cover" loading="lazy" />}
    </div>
  );
}

function useScrollReveal(containerRef: React.RefObject<HTMLElement | null>, selector: string) {
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    let cleanup = () => {};

    const setup = () => {
      cleanup();
      if (media.matches) return;
      const targets = Array.from(el.querySelectorAll(selector)) as HTMLElement[];
      const prev = targets.map((t) => t.dataset.revealVisible);
      const ctx = gsap.context(() => {
        gsap.set(targets, { opacity: 0, y: 20, filter: 'blur(12px)' });
      }, el);

      let io: IntersectionObserver | null = null;
      ctx.add(() => {
        io = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              const target = entry.target as HTMLElement;
              const isVis = entry.isIntersecting;
              if (target.dataset.revealVisible !== String(isVis)) {
                target.dataset.revealVisible = String(isVis);
                gsap.to(target, {
                  opacity: +isVis,
                  y: isVis ? 0 : 20,
                  filter: isVis ? 'blur(0px)' : 'blur(12px)',
                  duration: isVis ? 0.8 : 0.65,
                  delay: isVis ? Math.min((targets.indexOf(target) % 5) * 0.055, 0.22) : 0,
                  ease: 'power3.out',
                  overwrite: 'auto',
                });
              }
            });
          },
          { threshold: 0, rootMargin: '-4% 0px -4% 0px' }
        );
        targets.forEach((t) => io?.observe(t));
      });

      cleanup = () => {
        io?.disconnect();
        gsap.killTweensOf(targets);
        ctx.revert();
        targets.forEach((t, idx) => {
          if (prev[idx] === undefined) delete t.dataset.revealVisible;
          else t.dataset.revealVisible = prev[idx];
        });
      };
    };

    setup();
    media.addEventListener('change', setup);
    return () => {
      cleanup();
      media.removeEventListener('change', setup);
    };
  }, [containerRef, selector]);
}

export const Projects: React.FC<ProjectsProps> = ({ onSelectProject }) => {
  const containerRef = useRef<HTMLElement>(null);
  const canvasWrapRef = useRef<HTMLDivElement>(null);
  const tooltipRef = useRef<HTMLDivElement>(null);
  const onSelectRef = useRef(onSelectProject);
  onSelectRef.current = onSelectProject;

  const [fallbackMode, setFallbackMode] = useState(false);

  useScrollReveal(containerRef, '[data-project-heading] > *, [data-project-fallback]');

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setFallbackMode(true);
      return;
    }
    const container = containerRef.current;
    const canvasWrap = canvasWrapRef.current;
    const tooltip = tooltipRef.current;
    if (!container || !canvasWrap) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch {
      setFallbackMode(true);
      return;
    }

    const isMobile = window.matchMedia('(max-width: 768px), (pointer: coarse)').matches;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2));
    renderer.setClearColor(0, 0);
    canvasWrap.appendChild(renderer.domElement);
    renderer.domElement.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block';

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(CONFIG.FOV, 1, 0.1, 200);
    camera.position.set(0, 0, CONFIG.CAM_Z);

    const railPoints = (isMobile ? CONFIG.RAIL_MOBILE : CONFIG.RAIL).map(([x, y, z]) => new THREE.Vector3(x, y, z));
    const spline = new THREE.CatmullRomCurve3(railPoints, false, 'centripetal');

    const samplePts: THREE.Vector3[] = [];
    const sampleTangs: THREE.Vector3[] = [];
    for (let i = 0; i <= 400; i++) {
      samplePts.push(spline.getPointAt(i / 400));
      sampleTangs.push(spline.getTangentAt(i / 400));
    }

    const sampleSpline = (tNorm: number, outPos: THREE.Vector3, outTang: THREE.Vector3) => {
      const scaled = Math.max(0, Math.min(1, tNorm)) * 400;
      const idx = Math.min(Math.floor(scaled), 399);
      const frac = scaled - idx;
      outPos.lerpVectors(samplePts[idx], samplePts[idx + 1], frac);
      outTang.lerpVectors(sampleTangs[idx], sampleTangs[idx + 1], frac).normalize();
    };

    const cardGeom = new THREE.PlaneGeometry(ASPECT_16_9, 1, 24, 14);

    const cards = PORTFOLIO_PROJECTS.map((proj, idx) => {
      const cardCanvas = createProjectCardCanvas(proj, idx);
      const cardTex = new THREE.CanvasTexture(cardCanvas);
      cardTex.colorSpace = THREE.SRGBColorSpace;
      cardTex.minFilter = THREE.LinearFilter;
      cardTex.generateMipmaps = false;

      const mat = new THREE.ShaderMaterial({
        vertexShader: VERT_SHADER,
        fragmentShader: FRAG_SHADER,
        transparent: true,
        side: THREE.DoubleSide,
        depthWrite: false,
        uniforms: {
          map: { value: cardTex },
          uvScale: { value: new THREE.Vector2(1, 1) },
          uvOffset: { value: new THREE.Vector2(0, 0) },
          uOpacity: { value: 0 },
          uHover: { value: 0 },
          uReady: { value: 1 },
        },
      });

      const mesh = new THREE.Mesh(cardGeom, mat);
      mesh.userData.index = idx;
      scene.add(mesh);

      return {
        project: proj,
        mesh,
        mat,
        cardTex,
        hover: 0,
      };
    });

    let viewW = 1;
    let viewH = 1;
    let gridInfo: ReturnType<typeof computeGridCells> | null = null;

    const onResize = () => {
      viewW = canvasWrap.clientWidth;
      viewH = canvasWrap.clientHeight;
      renderer.setSize(viewW, viewH, false);
      camera.aspect = viewW / viewH;
      camera.updateProjectionMatrix();
      gridInfo = computeGridCells(cards.length, viewW, viewH, CONFIG.FOV, CONFIG.CAM_Z);
    };

    onResize();
    window.addEventListener('resize', onResize);

    let scrollTarget = 0;
    let scrollCurrent = 0;
    let isSectionIntersecting = false;

    const onScroll = () => {
      const rect = container.getBoundingClientRect();
      const scrollRange = rect.height - window.innerHeight;
      scrollTarget = scrollRange > 0 ? Math.max(0, Math.min(1, -rect.top / scrollRange)) : 0;
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const io = new IntersectionObserver(
      ([entry]) => {
        isSectionIntersecting = entry.isIntersecting;
      },
      { rootMargin: '250px' }
    );
    io.observe(canvasWrap);

    const raycaster = new THREE.Raycaster();
    const mouseNdc = new THREE.Vector2(9, 9);
    let hoverIndex = -1;
    let ptrX = 0;
    let ptrY = 0;
    let downX = 0;
    let downY = 0;

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvasWrap.getBoundingClientRect();
      ptrX = e.clientX - rect.left;
      ptrY = e.clientY - rect.top;
      mouseNdc.set((ptrX / rect.width) * 2 - 1, -(ptrY / rect.height) * 2 + 1);
    };

    const onPointerLeave = () => {
      mouseNdc.set(9, 9);
    };

    const onPointerDown = (e: PointerEvent) => {
      downX = e.clientX;
      downY = e.clientY;
      onPointerMove(e);
    };

    const onPointerUp = (e: PointerEvent) => {
      if (Math.hypot(e.clientX - downX, e.clientY - downY) > 8) return;
      onPointerMove(e);
      checkRaycast();
      if (hoverIndex >= 0) {
        onSelectRef.current(cards[hoverIndex].project);
      }
    };

    const checkRaycast = () => {
      raycaster.setFromCamera(mouseNdc, camera);
      const hits = raycaster.intersectObjects(
        cards.filter((c) => c.mat.uniforms.uOpacity.value > 0.3).map((c) => c.mesh)
      );
      hoverIndex = hits.length ? hits[0].object.userData.index : -1;
    };

    canvasWrap.addEventListener('pointermove', onPointerMove);
    canvasWrap.addEventListener('pointerleave', onPointerLeave);
    canvasWrap.addEventListener('pointerdown', onPointerDown);
    canvasWrap.addEventListener('pointerup', onPointerUp);

    const ptPos = new THREE.Vector3();
    const ptTang = new THREE.Vector3();
    const flatTang = new THREE.Vector3();
    const normVec = new THREE.Vector3();
    const upVec = new THREE.Vector3(0, 1, 0);
    const rotMat = new THREE.Matrix4();
    const baseQuat = new THREE.Quaternion();
    const identityQuat = new THREE.Quaternion();
    const bankQuat = new THREE.Quaternion();
    const gridPos = new THREE.Vector3();
    const ctrlPos = new THREE.Vector3();
    const railEndPos = new THREE.Vector3();
    const tempVec = new THREE.Vector3();

    let lastTime = performance.now();
    let animId = 0;

    const renderLoop = (timeNow: number) => {
      animId = requestAnimationFrame(renderLoop);
      const dt = Math.min((timeNow - lastTime) / 1000, 0.05);
      lastTime = timeNow;

      if (!isSectionIntersecting || document.hidden) return;

      scrollCurrent += (scrollTarget - scrollCurrent) * (1 - Math.exp(-7 * dt));
      if (Math.abs(scrollTarget - scrollCurrent) < 1e-5) scrollCurrent = scrollTarget;

      if (!gridInfo) return;

      cards.forEach((c, idx) => {
        const prog = getCardProgress(scrollCurrent, idx, cards.length);
        sampleSpline(prog.rail, ptPos, ptTang);

        flatTang.set(ptTang.x, 0, ptTang.z);
        if (flatTang.lengthSq() < 1e-4) flatTang.set(1, 0, 0);
        flatTang.normalize();
        normVec.crossVectors(flatTang, upVec).normalize();
        if (normVec.z < 0) normVec.negate();

        rotMat.makeBasis(tempVec.crossVectors(upVec, normVec).normalize(), upVec, normVec);
        baseQuat.setFromRotationMatrix(rotMat);

        const cardScale = CONFIG.CARD_W / ASPECT_16_9;
        const cell = gridInfo!.cells[idx];

        if (prog.fly <= 0) {
          c.mesh.position.copy(ptPos);
          c.mesh.quaternion.copy(baseQuat);
          c.mesh.scale.setScalar(cardScale);
        } else {
          sampleSpline(1, railEndPos, ptTang);
          gridPos.set(cell.x, cell.y, 0);
          ctrlPos.set(cell.x + cell.side * gridInfo!.cellW * 0.9, cell.y + cell.vert * gridInfo!.cellH * 1.6, 1.2);

          const tEased = easeInOutCubic(prog.fly);
          const invT = 1 - tEased;

          c.mesh.position.set(
            invT * invT * railEndPos.x + 2 * invT * tEased * ctrlPos.x + tEased * tEased * gridPos.x,
            invT * invT * railEndPos.y + 2 * invT * tEased * ctrlPos.y + tEased * tEased * gridPos.y,
            invT * invT * railEndPos.z + 2 * invT * tEased * ctrlPos.z + tEased * tEased * gridPos.z
          );

          identityQuat.identity();
          c.mesh.quaternion.copy(baseQuat).slerp(identityQuat, tEased);
          bankQuat.setFromAxisAngle(tempVec.set(0, 0, 1), Math.sin(Math.PI * tEased) * 0.18 * (cell.side || cell.vert || 1));
          c.mesh.quaternion.multiply(bankQuat);
          c.mesh.scale.setScalar(THREE.MathUtils.lerp(cardScale, gridInfo!.cellH, tEased));
        }

        c.mesh.renderOrder = Math.round(c.mesh.position.z * 100);
        c.hover += ((idx === hoverIndex ? 1 : 0) - c.hover) * (1 - Math.exp(-10 * dt));
        c.mat.uniforms.uHover.value = c.hover;
        c.mesh.scale.multiplyScalar(1 + c.hover * 0.05);
        c.mat.uniforms.uOpacity.value = prog.opacity;
        c.mesh.visible = prog.opacity > 0.001;
      });

      scene.updateMatrixWorld(true);
      checkRaycast();
      canvasWrap.style.cursor = hoverIndex >= 0 ? 'pointer' : '';

      if (tooltip) {
        if (hoverIndex >= 0) {
          const hoveredProj = cards[hoverIndex].project;
          if (tooltip.dataset.id !== hoveredProj.id) {
            tooltip.dataset.id = hoveredProj.id;
            (tooltip.querySelector('[data-t]') as HTMLElement).textContent = hoveredProj.title;
            (tooltip.querySelector('[data-s]') as HTMLElement).textContent = hoveredProj.subtitle;
            (tooltip.querySelector('[data-c]') as HTMLElement).textContent = hoveredProj.category;
          }
          tooltip.style.opacity = '1';
          const maxLeft = viewW - tooltip.offsetWidth - 8;
          const maxTop = viewH - tooltip.offsetHeight - 8;
          tooltip.style.transform = `translate(${Math.max(8, Math.min(ptrX + 18, maxLeft))}px, ${Math.max(8, Math.min(ptrY + 18, maxTop))}px)`;
        } else {
          tooltip.style.opacity = '0';
        }
      }

      renderer.render(scene, camera);
      canvasWrap.setAttribute('data-scene-ready', '1');
    };

    animId = requestAnimationFrame(renderLoop);

    return () => {
      cancelAnimationFrame(animId);
      io.disconnect();
      window.removeEventListener('resize', onResize);
      window.removeEventListener('scroll', onScroll);
      canvasWrap.removeEventListener('pointermove', onPointerMove);
      canvasWrap.removeEventListener('pointerleave', onPointerLeave);
      canvasWrap.removeEventListener('pointerdown', onPointerDown);
      canvasWrap.removeEventListener('pointerup', onPointerUp);

      cards.forEach((c) => {
        c.mat.dispose();
        c.cardTex.dispose();
      });
      cardGeom.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  const headerContent = (
    <div data-project-heading className="flex flex-col items-center text-center">
      <span className="text-[#a31515] font-bold uppercase text-sm md:text-base tracking-[0.2em] mb-2">
        Featured Works
      </span>
      <h2 className="text-5xl md:text-7xl font-black tracking-tight uppercase text-white">
        PROJECTS.
      </h2>
      <div className="w-20 h-1.5 bg-[#a31515] mt-3 rounded-full" />
    </div>
  );

  return fallbackMode ? (
    <section id="projects" ref={containerRef} className="relative w-full text-gray-100 py-28 px-4 md:px-10 border-t border-white/5">
      {headerContent}
      <div className="max-w-7xl mx-auto mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {PORTFOLIO_PROJECTS.map((proj, idx) => (
          <button
            key={proj.id}
            data-project-fallback
            onClick={() => onSelectProject(proj)}
            className="glass glass-panel-card h-auto p-0 block whitespace-normal rounded-2xl overflow-hidden text-left group hover:scale-[1.02] transition-transform duration-300"
          >
            <ProjectCardFallback project={proj} idx={idx} />
          </button>
        ))}
      </div>
    </section>
  ) : (
    <section id="projects" ref={containerRef} className="relative w-full text-gray-100 border-t border-white/5" style={{ height: '420vh' }}>
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <div className="absolute inset-x-0 top-24 md:top-24 z-20 px-4 pointer-events-none">
          {headerContent}
        </div>
        <div ref={canvasWrapRef} className="absolute inset-0 z-10" data-no-ripple aria-label="Featured projects" role="region" />
        <div
          ref={tooltipRef}
          className="pointer-events-none absolute left-0 top-0 z-30 glass rounded-xl px-4 py-3 transition-opacity duration-200 max-w-[16rem]"
          style={{ opacity: 0 }}
        >
          <span data-c className="block text-[10px] uppercase tracking-[0.2em] text-red-400 font-bold" />
          <span data-t className="block text-base font-black text-white leading-tight mt-0.5" />
          <span data-s className="block text-xs text-gray-400 mt-0.5" />
        </div>
      </div>
    </section>
  );
};
