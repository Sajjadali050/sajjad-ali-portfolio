import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { gsap } from 'gsap';
import { VenomButton } from './VenomButton';
import { HERO } from '../data/portfolioData';
import {
  BREATHING_VERTICES,
  SHARD_POLYGONS,
  type Spring,
  clampOffset,
  hasWebGL,
  insetPolygon,
  plateLayout,
  roundedShape,
  stepSpring,
  type Pt,
} from './heroShards';

/** Portrait that is "seen through" the glass (also the CSS fallback image). */
const IMG_HERO_RED = HERO.image;

/** Horizontal position (0..1) of the subject inside the 16:9 hero image. */
const SUBJECT_X = 0.74;

/* ───────────────────────── Reveal-on-scroll for the hero copy ───────────────────────── */
function useRevealOnScroll(rootRef: React.RefObject<HTMLElement>, selector: string) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    let teardown = () => {};

    const setup = () => {
      teardown();
      if (mq.matches) return;
      const els = Array.from(root.querySelectorAll<HTMLElement>(selector));
      const initial = els.map((el) => el.dataset.revealVisible);
      let io: IntersectionObserver | undefined;
      const ctx = gsap.context(() => {
        gsap.set(els, { opacity: 0, y: 20, filter: 'blur(12px)' });
      }, root);
      ctx.add(() => {
        io = new IntersectionObserver(
          (entries) =>
            entries.forEach((entry) => {
              const el = entry.target as HTMLElement;
              const visible = entry.isIntersecting;
              if (el.dataset.revealVisible === String(visible)) return;
              el.dataset.revealVisible = String(visible);
              gsap.to(el, {
                opacity: visible ? 1 : 0,
                y: visible ? 0 : 20,
                filter: visible ? 'blur(0px)' : 'blur(12px)',
                duration: visible ? 0.8 : 0.65,
                delay: visible ? Math.min((els.indexOf(el) % 5) * 0.055, 0.22) : 0,
                ease: 'power3.out',
                overwrite: 'auto',
              });
            }),
          { threshold: 0, rootMargin: '-4% 0px -4% 0px' }
        );
        els.forEach((el) => io?.observe(el));
      });
      teardown = () => {
        io?.disconnect();
        gsap.killTweensOf(els);
        ctx.revert();
        els.forEach((el, i) => {
          if (initial[i] === undefined) delete el.dataset.revealVisible;
          else el.dataset.revealVisible = initial[i];
        });
      };
    };

    setup();
    mq.addEventListener('change', setup);
    return () => {
      teardown();
      mq.removeEventListener('change', setup);
    };
  }, [rootRef, selector]);
}

/* ───────────────────────── Per-shard runtime state ───────────────────────── */
interface ShardState {
  mesh: THREE.Mesh;
  edge: THREE.LineSegments;
  mat: THREE.MeshPhysicalMaterial;
  center: THREE.Vector2;
  dir: THREE.Vector3;
  spin: THREE.Vector3;
  lift: number;
  phase: number;
  x: Spring;
  y: Spring;
  targetX: number;
  targetY: number;
}

export const Hero: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const [webgl, setWebgl] = useState<boolean | null>(null);
  const [mobile, setMobile] = useState(false);

  useRevealOnScroll(
    sectionRef as React.RefObject<HTMLElement>,
    '[data-hero-copy] > span, [data-hero-copy] > h1, [data-hero-copy] > div, [data-hero-copy] > p'
  );

  useEffect(() => setWebgl(hasWebGL()), []);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const update = () => setMobile(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  /* ───────────────────────── Three.js scene ───────────────────────── */
  useEffect(() => {
    if (!webgl) return;
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const coarse = window.matchMedia('(pointer: coarse)').matches;

    const css = getComputedStyle(document.documentElement);
    const reflectionColor = new THREE.Color(css.getPropertyValue('--glass-reflection').trim() || '#8b1118');
    const highlightColor = new THREE.Color(css.getPropertyValue('--glass-highlight').trim() || '#d94a52');

    /* renderer */
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, coarse ? 1.5 : 2));
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.95;
    stage.appendChild(renderer.domElement);
    renderer.domElement.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block';

    /* scene, environment, camera */
    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envRT = pmrem.fromScene(roomEnv, 0.04);
    roomEnv.dispose();
    scene.environment = envRT.texture;
    scene.environmentIntensity = 0.22;

    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
    camera.position.set(0, 0, 10);

    const plate = new THREE.Group();
    scene.add(plate);

    /* lights */
    scene.add(new THREE.AmbientLight(0xffffff, 0.08));
    const key = new THREE.DirectionalLight(0xffeee8, 0.7);
    key.position.set(-4, 5, 6);
    scene.add(key);
    const rim = new THREE.DirectionalLight(highlightColor, 0.45);
    rim.position.set(5, -3, 2);
    scene.add(rim);
    const cursorLight = new THREE.PointLight(reflectionColor, 0, 6, 1.6);
    cursorLight.position.set(0, 0, 1.5);
    scene.add(cursorLight);

    /* ── Remove white halo fringe from transparent cutout edges ── */
    const cleanWhiteFringe = (sourceImg: HTMLImageElement): HTMLCanvasElement => {
      const off = document.createElement('canvas');
      off.width = sourceImg.naturalWidth;
      off.height = sourceImg.naturalHeight;
      const octx = off.getContext('2d')!;
      octx.drawImage(sourceImg, 0, 0);
      const imgData = octx.getImageData(0, 0, off.width, off.height);
      const d = imgData.data;
      for (let i = 0; i < d.length; i += 4) {
        const r = d[i], g = d[i + 1], b = d[i + 2], a = d[i + 3];
        if (a > 0 && a < 245 && r > 170 && g > 170 && b > 170) {
          d[i + 3] = Math.max(0, a - 140);
          d[i] = 45;
          d[i + 1] = 10;
          d[i + 2] = 15;
        }
      }
      octx.putImageData(imgData, 0, 0);
      return off;
    };

    /* ── Composite 1920x1080 Widescreen Texture: Dark Left (for text) + Red Smoke & Portrait on Right ── */
    let textureReady = false;
    const compCanvas = document.createElement('canvas');
    compCanvas.width = 1920;
    compCanvas.height = 1080;
    const ctx = compCanvas.getContext('2d')!;

    const drawComposite = (img?: CanvasImageSource & { naturalWidth?: number; naturalHeight?: number; width?: number; height?: number }) => {
      ctx.fillStyle = '#070709';
      ctx.fillRect(0, 0, 1920, 1080);

      const redGlow = ctx.createRadialGradient(1420, 500, 40, 1420, 500, 680);
      redGlow.addColorStop(0, 'rgba(225, 29, 45, 0.92)');
      redGlow.addColorStop(0.45, 'rgba(135, 15, 25, 0.55)');
      redGlow.addColorStop(1, 'rgba(7, 7, 9, 0)');
      ctx.fillStyle = redGlow;
      ctx.fillRect(0, 0, 1920, 1080);

      const w = img?.naturalWidth || img?.width || 0;
      const h = img?.naturalHeight || img?.height || 0;
      if (img && w > 0 && h > 0) {
        const targetH = 1010;
        const aspect = w / h;
        const targetW = targetH * aspect;
        const drawX = 1430 - targetW / 2;
        const drawY = 1080 - targetH;
        ctx.save();
        ctx.shadowColor = 'rgba(239, 68, 68, 0.75)';
        ctx.shadowBlur = 45;
        ctx.drawImage(img, drawX, drawY, targetW, targetH);
        ctx.restore();
      }

      const leftFade = ctx.createLinearGradient(0, 0, 1180, 0);
      leftFade.addColorStop(0, 'rgba(7, 7, 9, 0.98)');
      leftFade.addColorStop(0.68, 'rgba(7, 7, 9, 0.85)');
      leftFade.addColorStop(1, 'rgba(7, 7, 9, 0)');
      ctx.fillStyle = leftFade;
      ctx.fillRect(0, 0, 1180, 1080);
    };

    drawComposite();
    const portrait = new THREE.CanvasTexture(compCanvas);
    portrait.colorSpace = THREE.SRGBColorSpace;
    portrait.anisotropy = 8;

    const imgObj = new Image();
    imgObj.crossOrigin = 'anonymous';
    imgObj.onload = () => {
      try {
        const cleaned = cleanWhiteFringe(imgObj);
        drawComposite(cleaned);
      } catch {
        drawComposite(imgObj);
      }
      portrait.needsUpdate = true;
      textureReady = true;
    };
    imgObj.onerror = () => {
      textureReady = true;
    };
    imgObj.src = IMG_HERO_RED;

    const baseMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x14141b,
      roughness: 0.36,
      metalness: 0,
      specularIntensity: 0.35,
      specularColor: highlightColor,
      clearcoat: 0.7,
      clearcoatRoughness: 0.12,
      iridescence: 0.55,
      iridescenceIOR: 1.6,
      iridescenceThicknessRange: [100, 400],
      emissive: 0xffffff,
      emissiveMap: portrait,
      emissiveIntensity: 0.96,
      envMapIntensity: 0.28,
    });

    const tintIridescence = (shader: THREE.WebGLProgramParametersWithUniforms) => {
      shader.uniforms.redReflection = { value: reflectionColor };
      shader.fragmentShader = 'uniform vec3 redReflection;\n' + shader.fragmentShader;
      const chunk = THREE.ShaderChunk.lights_fragment_begin.replace(
        'material.iridescenceFresnel = mix(',
        `iridescenceFresnelDielectric = redReflection * dot(iridescenceFresnelDielectric, vec3(0.333333));
         iridescenceFresnelMetallic = redReflection * dot(iridescenceFresnelMetallic, vec3(0.333333));
         material.iridescenceFresnel = mix(`
      );
      shader.fragmentShader = shader.fragmentShader.replace('#include <lights_fragment_begin>', chunk);
    };

    const edgeMaterial = new THREE.LineBasicMaterial({
      color: reflectionColor,
      transparent: true,
      opacity: 0.2,
    });

    let shards: ShardState[] = [];
    let plateW = 1;
    let plateH = 1;
    let isMobile = false;

    const buildShards = () => {
      const previous = shards;
      shards.forEach((s) => {
        plate.remove(s.mesh);
        s.mesh.geometry.dispose();
        s.edge.geometry.dispose();
        s.mat.dispose();
      });
      shards = [];

      const t = reduceMotion ? 0 : performance.now() / 1000;
      const minSide = Math.min(plateW, plateH);

      SHARD_POLYGONS.forEach((poly, idx) => {
        const world: Pt[] = poly.map((p) => {
          let [px, py] = p;
          const b = BREATHING_VERTICES.indexOf(p);
          if (b >= 0) {
            px += Math.sin(t * 0.5 + b * 2.1) * 0.006;
            py += Math.cos(t * 0.4 + b * 1.3) * 0.006;
          }
          if (isMobile) [px, py] = [py, px];
          return [(px - 0.5) * plateW, (0.5 - py) * plateH];
        });

        const shape = roundedShape(insetPolygon(world, minSide * 0.012), minSide * 0.035);
        const depth = minSide * 0.045;
        const geo = new THREE.ExtrudeGeometry(shape, {
          depth,
          bevelEnabled: true,
          bevelThickness: depth * 0.35,
          bevelSize: depth * 0.3,
          bevelSegments: 3,
          curveSegments: 8,
        });
        geo.translate(0, 0, -depth);

        const pos = geo.attributes.position;
        const uv = geo.attributes.uv;
        const imgAspect = 16 / 9;
        const plateAspect = plateW / plateH;
        let sx = 1;
        let sy = 1;
        if (plateAspect > imgAspect) sy = imgAspect / plateAspect;
        else sx = plateAspect / imgAspect;
        const shift = sx < 1 ? Math.min(0.5, Math.max(0, (SUBJECT_X - 0.5) / (1 - sx))) : 0;
        for (let i = 0; i < pos.count; i++) {
          const u = (pos.getX(i) / plateW + 0.5) * sx + (1 - sx) / 2 + shift * (1 - sx);
          const v = (pos.getY(i) / plateH + 0.5) * sy + (1 - sy) / 2;
          uv.setXY(i, Math.min(1, Math.max(0, u)), v);
        }
        uv.needsUpdate = true;

        const mat = baseMaterial.clone();
        mat.onBeforeCompile = tintIridescence;
        mat.customProgramCacheKey = () => 'muted-red-iridescence';

        const mesh = new THREE.Mesh(geo, mat);
        const edge = new THREE.LineSegments(new THREE.EdgesGeometry(geo, 25), edgeMaterial);
        mesh.add(edge);

        const centroid = world.reduce<Pt>(
          (acc, p) => [acc[0] + p[0] / world.length, acc[1] + p[1] / world.length],
          [0, 0]
        );
        const center = new THREE.Vector2(centroid[0], centroid[1]);
        const dir = new THREE.Vector3(centroid[0] / plateW, centroid[1] / plateH, 0.4 + (idx % 3) * 0.25).normalize();
        const spin = new THREE.Vector3(
          (Math.random() - 0.5) * 1.6,
          (Math.random() - 0.5) * 1.6,
          (Math.random() - 0.5) * 0.8
        );

        mesh.userData.idx = idx;
        plate.add(mesh);
        shards.push({
          mesh,
          edge,
          mat,
          center,
          dir,
          spin: previous[idx]?.spin ?? spin,
          lift: previous[idx]?.lift ?? 0,
          phase: idx * 1.37,
          x: previous[idx]?.x ?? { position: 0, velocity: 0 },
          y: previous[idx]?.y ?? { position: 0, velocity: 0 },
          targetX: previous[idx]?.targetX ?? 0,
          targetY: previous[idx]?.targetY ?? 0,
        });
      });
    };

    let layout = plateLayout(1, 1);
    const resize = () => {
      const w = section.clientWidth;
      const h = section.clientHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      layout = plateLayout(w, h);

      const worldPerPx = (2 * camera.position.z * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))) / h;
      plateW = layout.width * worldPerPx;
      plateH = layout.height * worldPerPx;
      plate.position.set(0, -((layout.top - (h - layout.top - layout.height)) / 2) * worldPerPx, 0);
      isMobile = layout.mobile;
      camera.updateProjectionMatrix();
      buildShards();

      const copy = copyRef.current;
      if (!copy) return;
      if (layout.mobile) {
        const top = layout.top + layout.height + Math.min(h * 0.02, 16);
        Object.assign(copy.style, {
          left: `${layout.left}px`,
          top: `${top}px`,
          width: `${layout.width}px`,
          height: `${Math.max(h - top - h * 0.03, 180)}px`,
        });
      } else {
        Object.assign(copy.style, {
          left: `${layout.left}px`,
          top: `${layout.top}px`,
          width: `${layout.width}px`,
          height: `${layout.height}px`,
        });
      }
    };
    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(section);

    const ndc = new THREE.Vector2(0, 0);
    const raycaster = new THREE.Raycaster();
    const dragPlane = new THREE.Plane();
    const grabLocal = new THREE.Vector3();
    const hitPoint = new THREE.Vector3();
    let dragIndex = -1;
    let dragPointerId: number | null = null;
    let dragZ = 0;
    const dragStart = new THREE.Vector2();
    let hovering = false;

    const shardMeshes = () => shards.map((s) => s.mesh);

    const onPointerMove = (e: PointerEvent) => {
      const rect = section.getBoundingClientRect();
      ndc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      ndc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      hovering = true;

      if (dragIndex >= 0 && e.pointerId === dragPointerId) {
        raycaster.setFromCamera(ndc, camera);
        if (raycaster.ray.intersectPlane(dragPlane, hitPoint)) {
          const local = plate.worldToLocal(hitPoint.clone());
          const s = shards[dragIndex];
          s.targetX = clampOffset(dragStart.x + local.x - grabLocal.x, plateW);
          s.targetY = clampOffset(dragStart.y + local.y - grabLocal.y, plateH);
        }
      }
    };
    const onPointerLeave = () => {
      hovering = false;
    };
    const release = () => {
      if (dragIndex < 0) return;
      const s = shards[dragIndex];
      s.targetX = 0;
      s.targetY = 0;
      dragIndex = -1;
      section.classList.remove('shard-dragging');
      stage.style.cursor = '';
      if (dragPointerId !== null && section.hasPointerCapture(dragPointerId)) {
        section.releasePointerCapture(dragPointerId);
      }
      dragPointerId = null;
    };
    const onPointerDown = (e: PointerEvent) => {
      if (dragIndex >= 0) return;
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      if ((e.target as HTMLElement).closest('a, button, input, textarea, nav')) return;
      if (section.getBoundingClientRect().top < -section.clientHeight * 0.04) return;

      onPointerMove(e);
      scene.updateMatrixWorld(true);
      raycaster.setFromCamera(ndc, camera);
      const hit = raycaster.intersectObjects(shardMeshes(), false)[0];
      if (!hit) return;

      dragIndex = hit.object.userData.idx;
      dragPointerId = e.pointerId;
      const s = shards[dragIndex];
      dragZ = s.mesh.position.z;
      dragPlane.setFromNormalAndCoplanarPoint(new THREE.Vector3(0, 0, 1), hit.point);
      grabLocal.copy(plate.worldToLocal(hit.point.clone()));
      dragStart.set(s.x.position, s.y.position);
      section.setPointerCapture(e.pointerId);
      section.classList.add('shard-dragging');
      stage.style.cursor = 'grabbing';
      e.preventDefault();
    };

    section.addEventListener('pointermove', onPointerMove);
    section.addEventListener('pointerleave', onPointerLeave);
    section.addEventListener('pointerdown', onPointerDown);
    section.addEventListener('pointerup', release);
    section.addEventListener('pointercancel', release);
    section.addEventListener('lostpointercapture', release);
    window.addEventListener('blur', release);

    const tilt = { x: 0, y: 0 };
    let hoverIndex = -1;
    let scrollSmooth = 0;
    let raf = 0;
    let lastTime = performance.now();
    let idleClock = 0;
    let visible = true;

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (!visible) release();
    });
    io.observe(section);

    const frame = (nowMs: number) => {
      raf = requestAnimationFrame(frame);
      if (!visible) {
        lastTime = nowMs;
        return;
      }
      const dt = Math.min((nowMs - lastTime) / 1000, 0.05);
      lastTime = nowMs;
      const time = nowMs / 1000;
      const damp = (k: number) => 1 - Math.exp(-k * dt);

      const dragging = dragIndex >= 0;
      const wantX = dragging ? tilt.x : hovering && !reduceMotion ? -ndc.y * THREE.MathUtils.degToRad(5.5) : 0;
      const wantY = dragging ? tilt.y : hovering && !reduceMotion ? ndc.x * THREE.MathUtils.degToRad(7) : 0;
      tilt.x += (wantX - tilt.x) * damp(5);
      tilt.y += (wantY - tilt.y) * damp(5);

      const rect = section.getBoundingClientRect();
      const scrollTarget = THREE.MathUtils.clamp(-rect.top / (rect.height * 0.8), 0, 1);
      scrollSmooth += (scrollTarget - scrollSmooth) * damp(8);
      const sp = scrollSmooth * scrollSmooth * (3 - 2 * scrollSmooth);

      plate.rotation.set(tilt.x, tilt.y, 0);
      plate.updateMatrixWorld(true);

      hoverIndex = -1;
      if (hovering && !coarse && sp < 0.05) {
        raycaster.setFromCamera(ndc, camera);
        const hit = raycaster.intersectObjects(shardMeshes(), false)[0];
        if (hit) {
          hoverIndex = hit.object.userData.idx;
          cursorLight.position.set(hit.point.x, hit.point.y, hit.point.z + 1.2);
        }
      }
      cursorLight.intensity += ((hoverIndex >= 0 || dragIndex >= 0 ? 1.4 : 0) - cursorLight.intensity) * damp(6);

      idleClock += dt;
      const displaced = shards.some((s) => s.x.position !== 0 || s.y.position !== 0);
      if (!reduceMotion && dragIndex < 0 && !displaced && idleClock > 0.25 && sp < 0.02) {
        idleClock = 0;
        buildShards();
      }

      const fly = sp * Math.max(plateW, plateH) * 0.9;
      shards.forEach((s, i) => {
        const moved = dragIndex === i || s.x.position !== 0 || s.y.position !== 0;
        s.lift += ((!moved && hoverIndex === i ? 1 : 0) - s.lift) * damp(7);
        stepSpring(s.x, s.targetX, dt);
        stepSpring(s.y, s.targetY, dt);

        const bob = reduceMotion || moved ? 0 : Math.sin(time * 0.8 + s.phase) * 0.03;
        s.mesh.position.set(
          s.dir.x * fly + s.x.position,
          s.dir.y * fly + s.y.position,
          (dragIndex === i ? dragZ : bob + s.lift * 0.35) + s.dir.z * fly * 0.6
        );
        s.mesh.rotation.set(
          s.spin.x * sp + s.lift * -0.05 * ndc.y + s.y.position * -0.06,
          s.spin.y * sp + s.lift * 0.06 * ndc.x + s.x.position * 0.06,
          s.spin.z * sp + s.x.position * 0.025
        );
        s.mat.iridescence = 0.55;
        s.mat.emissiveIntensity = (textureReady ? 0.96 : 0) * (1 - sp * 0.5) + s.lift * 0.08;
      });

      const copy = copyRef.current;
      if (copy) {
        copy.style.transform = `perspective(1400px) rotateX(${(-tilt.x * 180) / Math.PI}deg) rotateY(${
          (tilt.y * 180) / Math.PI
        }deg) translate3d(${-sp * 140}px, ${-sp * 60}px, ${sp * 80}px)`;
        copy.style.opacity = String(1 - sp * 1.2);
      }

      renderer.render(scene, camera);
      if (textureReady) stage.dataset.sceneReady = '1';
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      io.disconnect();
      section.removeEventListener('pointermove', onPointerMove);
      section.removeEventListener('pointerleave', onPointerLeave);
      release();
      section.removeEventListener('pointerdown', onPointerDown);
      section.removeEventListener('pointerup', release);
      section.removeEventListener('pointercancel', release);
      section.removeEventListener('lostpointercapture', release);
      window.removeEventListener('blur', release);
      shards.forEach((s) => {
        s.mesh.geometry.dispose();
        s.edge.geometry.dispose();
        s.mat.dispose();
      });
      baseMaterial.dispose();
      edgeMaterial.dispose();
      portrait.dispose();
      envRT.dispose();
      pmrem.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [webgl]);

  /* ───────────────────────── Markup ───────────────────────── */
  const useFallback = webgl === false;

  return (
    <div id="hero" className="w-full flex flex-col overflow-hidden">
      <section
        ref={sectionRef}
        className="relative w-full h-[100svh] min-h-[640px] overflow-hidden"
        style={{ touchAction: 'pan-y' }}
      >
        {/* No-WebGL fallback: flat glass card with right-aligned portrait */}
        {useFallback && (
          <div
            className="absolute rounded-[28px] overflow-hidden border border-white/10 shadow-glass bg-[#070709]"
            style={
              mobile
                ? { left: 'clamp(16px, 5%, 22px)', right: 'clamp(16px, 5%, 22px)', top: 'max(8.5%, 84px)', height: '50%' }
                : { left: '5.5%', right: '5.5%', top: 'max(8.5%, 96px)', bottom: '8.5%' }
            }
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_45%,rgba(225,29,45,0.85),transparent_65%)]" />
            <img
              src={IMG_HERO_RED}
              alt={HERO.imageAlt}
              className="absolute right-[6%] bottom-0 h-[94%] w-auto object-contain object-bottom"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#050507]/95 via-[#050507]/50 to-transparent" />
          </div>
        )}

        {/* WebGL mount */}
        <div ref={stageRef} className="absolute inset-0 touch-pan-y" aria-hidden="true" />

        {/* Copy layer (positioned on left side over the dark area of the glass plate) */}
        <div
          ref={copyRef}
          className="absolute flex items-center max-md:items-end will-change-transform pointer-events-none [&_a]:pointer-events-auto [&_button]:pointer-events-auto"
          style={
            useFallback
              ? mobile
                ? { left: '4%', right: '4%', top: 'calc(max(8.5%, 84px) + 50% + 12px)', bottom: '3%' }
                : { left: '5.5%', right: '5.5%', top: 'max(8.5%, 96px)', bottom: '8.5%' }
              : { transformOrigin: '50% 50%' }
          }
        >
          <div className="pl-[6%] pr-6 max-w-[min(36rem,56%)] max-md:max-w-full max-md:pl-3 max-md:pr-3 max-md:pb-1 max-md:w-full max-md:rounded-3xl max-md:bg-gradient-to-t max-md:from-[#050507]/90 max-md:via-[#050507]/55 max-md:to-transparent max-md:pt-4">
            <div data-hero-copy className="flex flex-col gap-2 sm:gap-3.5">
              <span className="text-[#ff2a3b] font-bold uppercase text-[11px] sm:text-xs md:text-sm tracking-[0.25em]">
                {HERO.eyebrow}
              </span>
              <h1 className="text-white text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight leading-[0.88] uppercase drop-shadow-md">
                {HERO.headline}
              </h1>
              <div className="flex items-center gap-2 sm:gap-3 text-white font-extrabold text-sm sm:text-base md:text-lg lg:text-xl uppercase tracking-wider mt-0.5">
                <span>{HERO.roles[0]}</span>
                <span className="text-[#ff2a3b] font-bold">/</span>
                <span>{HERO.roles[1]}</span>
              </div>
              <p className="text-gray-300 text-xs sm:text-sm md:text-base font-normal tracking-wide mt-1">
                {HERO.tagline}
              </p>
              <div className="flex flex-wrap items-center gap-3 sm:gap-4 mt-3 sm:mt-6">
                <VenomButton href="#projects" variant="primary">
                  {HERO.primaryButton}
                </VenomButton>
                <a
                  href="#contact"
                  className="glass glass-hover inline-flex items-center justify-center px-5 py-3 sm:px-7 sm:py-3.5 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider text-gray-200 hover:text-white hover:-translate-y-0.5 transition-all duration-300"
                >
                  {HERO.secondaryButton}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
