"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";

export interface LiquidRevealProps {
  children: React.ReactNode;
  revealLayer: React.ReactNode;
  /** Optional direct PNG URLs for true real-time WebGL fluid ink-reveal simulation. */
  baseSrc?: string;
  revealSrc?: string;
  className?: string;
  label?: string;
  radius?: number;
}

const VERT_SRC = `
  attribute vec2 aPos;
  varying vec2 vUv;
  void main() {
    vUv = aPos * 0.5 + 0.5;
    gl_Position = vec4(aPos, 0.0, 1.0);
  }
`;

// Advects, swirls, diffuses, and gently fades the fluid density trail texture.
const SIM_FRAG_SRC = `
  precision mediump float;
  varying vec2 vUv;

  uniform sampler2D uPrev;
  uniform vec2 uTexel;
  uniform vec2 uMouse;
  uniform vec2 uPrevMouse;
  uniform vec2 uMouseVel;
  uniform float uAspect;
  uniform float uTime;
  uniform float uRadius;
  uniform float uActive;
  uniform float uDecay;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  // Distance from point p to segment (a -> b) in aspect-corrected space.
  float segDist(vec2 p, vec2 a, vec2 b) {
    vec2 pa = p - a;
    vec2 ba = b - a;
    float denom = max(dot(ba, ba), 0.000001);
    float h = clamp(dot(pa, ba) / denom, 0.0, 1.0);
    return length(pa - ba * h);
  }

  void main() {
    // Curl-like organic drift so trailing ink gently curls and blooms.
    vec2 np = vUv * vec2(5.2 * uAspect, 5.2);
    float n1 = noise(np + vec2(uTime * 0.28, -uTime * 0.19));
    float n2 = noise(np + vec2(-uTime * 0.21 + 4.3, uTime * 0.26 + 1.7));
    vec2 curl = (vec2(n1, n2) - 0.5) * 0.0048;

    // Gentle advection away from cursor velocity creates fluid wake drag.
    vec2 uv = clamp(vUv - curl - uMouseVel * 0.045, vec2(0.0), vec2(1.0));

    // Soft diffusion kernel keeps edges velvety without blocky artifacts.
    float c = texture2D(uPrev, uv).r;
    float l = texture2D(uPrev, uv - vec2(uTexel.x, 0.0)).r;
    float r = texture2D(uPrev, uv + vec2(uTexel.x, 0.0)).r;
    float d = texture2D(uPrev, uv - vec2(0.0, uTexel.y)).r;
    float u = texture2D(uPrev, uv + vec2(0.0, uTexel.y)).r;
    float density = (c * 0.56 + (l + r + d + u) * 0.11) * uDecay;

    // Inject organic fluid capsule brush along the latest pointer segment.
    if (uActive > 0.01) {
      vec2 aspectScale = vec2(uAspect, 1.0);
      vec2 p = vUv * aspectScale;
      vec2 a = uPrevMouse * aspectScale;
      vec2 b = uMouse * aspectScale;
      float dist = segDist(p, a, b);

      // Subtle organic radius modulation makes the splash silhouette wave.
      float wave = (noise(p * 11.0 + vec2(uTime * 1.4, -uTime * 1.1)) - 0.5) * 0.032;
      float brushR = uRadius + wave;
      float stroke = smoothstep(brushR, brushR * 0.16, dist) * uActive;
      density = max(density, min(1.0, density * 0.45 + stroke));
    }

    density = clamp(density, 0.0, 1.0);
    gl_FragColor = vec4(density, density, density, 1.0);
  }
`;

// Composites base & reveal textures through a glossy, organic fluid contour.
const COMP_FRAG_SRC = `
  precision mediump float;
  varying vec2 vUv;

  uniform sampler2D uBase;
  uniform sampler2D uReveal;
  uniform sampler2D uDensity;
  uniform vec2 uTexel;
  uniform float uCanvasAspect;
  uniform float uImageAspect;
  uniform float uTime;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 3; i++) {
      v += a * noise(p);
      p = p * 2.03 + vec2(1.7, 9.2);
      a *= 0.5;
    }
    return v;
  }

  // Matches CSS object-cover UV mapping with WebGL flip-Y handled on upload.
  vec2 coverUv(vec2 uv) {
    vec2 outUv = vec2(uv.x, 1.0 - uv.y);
    if (uCanvasAspect > uImageAspect) {
      float scale = uImageAspect / uCanvasAspect;
      outUv.y = (outUv.y - 0.5) * scale + 0.5;
    } else {
      float scale = uCanvasAspect / uImageAspect;
      outUv.x = (outUv.x - 0.5) * scale + 0.5;
    }
    return outUv;
  }

  void main() {
    float d = texture2D(uDensity, vUv).r;

    // Gradient normal along density field gives subtle liquid wave refraction.
    float dl = texture2D(uDensity, vUv - vec2(uTexel.x * 2.0, 0.0)).r;
    float dr = texture2D(uDensity, vUv + vec2(uTexel.x * 2.0, 0.0)).r;
    float dd = texture2D(uDensity, vUv - vec2(0.0, uTexel.y * 2.0)).r;
    float du = texture2D(uDensity, vUv + vec2(0.0, uTexel.y * 2.0)).r;
    vec2 grad = vec2(dr - dl, du - dd);

    // Organic fBM noise warps the edge into curling Lando-style liquid lobes.
    float organic = fbm(vUv * vec2(7.5 * uCanvasAspect, 7.5) + vec2(uTime * 0.18, -uTime * 0.15));
    float edgeField = d + (organic - 0.48) * 0.24 * smoothstep(0.06, 0.42, d);

    // Crisp-yet-silky liquid paint silhouette (no hard circle, no wireframe ring).
    float mask = smoothstep(0.32, 0.41, edgeField);

    // Tiny optical liquid ripple strictly along the wave crest.
    float crest = smoothstep(0.24, 0.35, edgeField) * (1.0 - smoothstep(0.37, 0.50, edgeField));
    vec2 uvBase = clamp(coverUv(vUv) + grad * 0.012 * crest, 0.0, 1.0);
    vec2 uvReveal = clamp(coverUv(vUv) - grad * 0.008 * crest, 0.0, 1.0);

    vec4 baseCol = texture2D(uBase, uvBase);
    vec4 revealCol = texture2D(uReveal, uvReveal);

    vec3 color = mix(baseCol.rgb, revealCol.rgb, mask);

    // Ultra-subtle dark-glass sheen along the liquid crest (zero loud neon).
    color += vec3(0.95, 0.88, 0.88) * crest * 0.075;

    gl_FragColor = vec4(color, 1.0);
  }
`;

function compileShader(
  gl: WebGLRenderingContext,
  type: number,
  source: string
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function createProgram(
  gl: WebGLRenderingContext,
  vertSrc: string,
  fragSrc: string
): WebGLProgram | null {
  const vs = compileShader(gl, gl.VERTEX_SHADER, vertSrc);
  const fs = compileShader(gl, gl.FRAGMENT_SHADER, fragSrc);
  if (!vs || !fs) return null;
  const program = gl.createProgram();
  if (!program) return null;
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  gl.deleteShader(vs);
  gl.deleteShader(fs);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return null;
  }
  return program;
}

function createFbo(
  gl: WebGLRenderingContext,
  width: number,
  height: number
): { tex: WebGLTexture; fbo: WebGLFramebuffer } | null {
  const tex = gl.createTexture();
  const fbo = gl.createFramebuffer();
  if (!tex || !fbo) return null;
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texImage2D(
    gl.TEXTURE_2D,
    0,
    gl.RGBA,
    width,
    height,
    0,
    gl.RGBA,
    gl.UNSIGNED_BYTE,
    null
  );
  gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
  gl.framebufferTexture2D(
    gl.FRAMEBUFFER,
    gl.COLOR_ATTACHMENT0,
    gl.TEXTURE_2D,
    tex,
    0
  );
  gl.clearColor(0, 0, 0, 1);
  gl.clear(gl.COLOR_BUFFER_BIT);
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  return { tex, fbo };
}

function loadImageTexture(
  gl: WebGLRenderingContext,
  src: string,
  onLoad: (tex: WebGLTexture, aspect: number) => void
): () => void {
  let cancelled = false;
  const img = new window.Image();
  img.decoding = "async";
  img.crossOrigin = "anonymous";
  img.onload = () => {
    if (cancelled) return;
    const tex = gl.createTexture();
    if (!tex) return;
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
    const aspect = img.naturalWidth / Math.max(1, img.naturalHeight);
    onLoad(tex, aspect);
  };
  img.src = src;
  return () => {
    cancelled = true;
  };
}

/**
 * Real-time WebGL fluid ink-reveal simulation (inspired by curling paint wakes).
 * Painting with the pointer (or finger on touch) advects organic liquid lobes
 * through a ping-pong density buffer, revealing Q's UIA layer cleanly over the
 * human desktop screenshot with zero wireframe circles or hard cutouts.
 *
 * Gracefully falls back to the DOM layers + toggle under prefers-reduced-motion
 * or when image URLs aren't supplied / WebGL is unavailable.
 */
export function LiquidReveal({
  children,
  revealLayer,
  baseSrc,
  revealSrc,
  className = "",
  label,
  radius = 148,
}: LiquidRevealProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [reducedMotion, setReducedMotion] = useState(false);
  const [coarsePointer, setCoarsePointer] = useState(false);
  const [webglReady, setWebglReady] = useState(false);
  const [webglFailed, setWebglFailed] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [staticRevealed, setStaticRevealed] = useState(false);

  const pointerRef = useRef({
    x: 0.5,
    y: 0.5,
    prevX: 0.5,
    prevY: 0.5,
    vx: 0,
    vy: 0,
    active: false,
    hasMoved: false,
    touchPaint: false,
    energy: 0,
  });

  const canUseWebgl = Boolean(baseSrc && revealSrc && !reducedMotion && !webglFailed);

  useEffect(() => {
    const rmQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const cpQuery = window.matchMedia("(pointer: coarse)");

    const update = () => {
      setReducedMotion(rmQuery.matches);
      setCoarsePointer(cpQuery.matches);
    };
    update();

    rmQuery.addEventListener("change", update);
    cpQuery.addEventListener("change", update);
    return () => {
      rmQuery.removeEventListener("change", update);
      cpQuery.removeEventListener("change", update);
    };
  }, []);

  // Main WebGL ping-pong fluid simulation loop.
  useEffect(() => {
    if (!canUseWebgl || !baseSrc || !revealSrc) return;
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const gl = canvas.getContext("webgl", {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      preserveDrawingBuffer: false,
    });
    if (!gl) {
      setWebglFailed(true);
      return;
    }

    const simProgram = createProgram(gl, VERT_SRC, SIM_FRAG_SRC);
    const compProgram = createProgram(gl, VERT_SRC, COMP_FRAG_SRC);
    if (!simProgram || !compProgram) {
      setWebglFailed(true);
      return;
    }

    // Full-screen triangle-strip quad.
    const quadBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW
    );

    const simPosLoc = gl.getAttribLocation(simProgram, "aPos");
    const compPosLoc = gl.getAttribLocation(compProgram, "aPos");

    const simLocs = {
      prev: gl.getUniformLocation(simProgram, "uPrev"),
      texel: gl.getUniformLocation(simProgram, "uTexel"),
      mouse: gl.getUniformLocation(simProgram, "uMouse"),
      prevMouse: gl.getUniformLocation(simProgram, "uPrevMouse"),
      mouseVel: gl.getUniformLocation(simProgram, "uMouseVel"),
      aspect: gl.getUniformLocation(simProgram, "uAspect"),
      time: gl.getUniformLocation(simProgram, "uTime"),
      radius: gl.getUniformLocation(simProgram, "uRadius"),
      active: gl.getUniformLocation(simProgram, "uActive"),
      decay: gl.getUniformLocation(simProgram, "uDecay"),
    };

    const compLocs = {
      base: gl.getUniformLocation(compProgram, "uBase"),
      reveal: gl.getUniformLocation(compProgram, "uReveal"),
      density: gl.getUniformLocation(compProgram, "uDensity"),
      texel: gl.getUniformLocation(compProgram, "uTexel"),
      canvasAspect: gl.getUniformLocation(compProgram, "uCanvasAspect"),
      imageAspect: gl.getUniformLocation(compProgram, "uImageAspect"),
      time: gl.getUniformLocation(compProgram, "uTime"),
    };

    const SIM_W = 256;
    const SIM_H = 144;
    let readFbo = createFbo(gl, SIM_W, SIM_H);
    let writeFbo = createFbo(gl, SIM_W, SIM_H);
    if (!readFbo || !writeFbo) {
      setWebglFailed(true);
      return;
    }

    let baseTex: WebGLTexture | null = null;
    let revealTex: WebGLTexture | null = null;
    let imageAspect = 16 / 9;
    let texturesReady = false;
    let unmounted = false;
    let rafId: number | null = null;
    let lastTime = performance.now();
    const startTime = lastTime;

    const markReady = () => {
      if (baseTex && revealTex && !unmounted) {
        texturesReady = true;
        setWebglReady(true);
        startLoop();
      }
    };

    const cancelBase = loadImageTexture(gl, baseSrc, (tex, aspect) => {
      baseTex = tex;
      imageAspect = aspect;
      markReady();
    });
    const cancelReveal = loadImageTexture(gl, revealSrc, (tex) => {
      revealTex = tex;
      markReady();
    });

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.round(rect.width * dpr));
      const h = Math.max(1, Math.round(rect.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(container);

    const drawFrame = (now: number) => {
      rafId = null;
      if (unmounted || !texturesReady || !baseTex || !revealTex || !readFbo || !writeFbo) {
        return;
      }

      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) * 0.001));
      lastTime = now;
      const elapsed = (now - startTime) * 0.001;
      const canvasAspect = canvas.width / Math.max(1, canvas.height);

      const p = pointerRef.current;
      // Smooth normalized brush radius scaled relative to container height.
      const rectH = Math.max(200, container.clientHeight || 450);
      const normRadius = Math.max(0.11, Math.min(0.32, (radius * 1.18) / rectH));

      // Frame-rate independent fluid evaporation (~1.25s linger wake).
      const decay = Math.pow(0.968, dt * 60);

      // Update smoothed pointer velocity for advection wake drag.
      const rawVx = p.x - p.prevX;
      const rawVy = p.y - p.prevY;
      p.vx = p.vx * 0.65 + rawVx * 0.35;
      p.vy = p.vy * 0.65 + rawVy * 0.35;

      // 1. Simulation pass -> writeFbo
      gl.bindFramebuffer(gl.FRAMEBUFFER, writeFbo.fbo);
      gl.viewport(0, 0, SIM_W, SIM_H);
      gl.useProgram(simProgram);
      gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
      gl.enableVertexAttribArray(simPosLoc);
      gl.vertexAttribPointer(simPosLoc, 2, gl.FLOAT, false, 0, 0);

      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, readFbo.tex);
      gl.uniform1i(simLocs.prev, 0);
      gl.uniform2f(simLocs.texel, 1 / SIM_W, 1 / SIM_H);
      gl.uniform2f(simLocs.mouse, p.x, p.y);
      gl.uniform2f(simLocs.prevMouse, p.prevX, p.prevY);
      gl.uniform2f(simLocs.mouseVel, p.vx, p.vy);
      gl.uniform1f(simLocs.aspect, canvasAspect);
      gl.uniform1f(simLocs.time, elapsed);
      gl.uniform1f(simLocs.radius, normRadius);
      gl.uniform1f(simLocs.active, p.active ? 1.0 : 0.0);
      gl.uniform1f(simLocs.decay, decay);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

      p.prevX = p.x;
      p.prevY = p.y;

      // Swap ping-pong buffers.
      const tmp = readFbo;
      readFbo = writeFbo;
      writeFbo = tmp;

      // 2. Composite pass -> screen
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.useProgram(compProgram);
      gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
      gl.enableVertexAttribArray(compPosLoc);
      gl.vertexAttribPointer(compPosLoc, 2, gl.FLOAT, false, 0, 0);

      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, baseTex);
      gl.uniform1i(compLocs.base, 0);

      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, revealTex);
      gl.uniform1i(compLocs.reveal, 1);

      gl.activeTexture(gl.TEXTURE2);
      gl.bindTexture(gl.TEXTURE_2D, readFbo.tex);
      gl.uniform1i(compLocs.density, 2);

      gl.uniform2f(compLocs.texel, 1 / SIM_W, 1 / SIM_H);
      gl.uniform1f(compLocs.canvasAspect, canvasAspect);
      gl.uniform1f(compLocs.imageAspect, imageAspect);
      gl.uniform1f(compLocs.time, elapsed);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

      if (p.active) {
        p.energy = 1.6;
      } else {
        p.energy = Math.max(0, p.energy - dt);
      }

      if (p.active || p.energy > 0) {
        startLoop();
      }
    };

    const startLoop = () => {
      if (rafId === null && !unmounted && texturesReady && !document.hidden) {
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    const updatePointerFromEvent = (e: PointerEvent, snapPrev: boolean) => {
      const rect = container.getBoundingClientRect();
      const nx = Math.max(0, Math.min(1, (e.clientX - rect.left) / Math.max(1, rect.width)));
      // WebGL vUv.y = 0 at bottom, 1 at top.
      const ny = Math.max(0, Math.min(1, 1 - (e.clientY - rect.top) / Math.max(1, rect.height)));
      const p = pointerRef.current;
      if (snapPrev || !p.hasMoved) {
        p.prevX = nx;
        p.prevY = ny;
        p.vx = 0;
        p.vy = 0;
        p.hasMoved = true;
      }
      p.x = nx;
      p.y = ny;
    };

    const onPointerEnter = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      updatePointerFromEvent(e, true);
      pointerRef.current.active = true;
      pointerRef.current.energy = 1.6;
      setHasInteracted(true);
      startLoop();
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch" && !pointerRef.current.touchPaint) return;
      updatePointerFromEvent(e, !pointerRef.current.active);
      pointerRef.current.active = true;
      pointerRef.current.energy = 1.6;
      setHasInteracted(true);
      startLoop();
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType !== "touch") return;
      pointerRef.current.touchPaint = true;
      updatePointerFromEvent(e, true);
      pointerRef.current.active = true;
      pointerRef.current.energy = 1.6;
      setHasInteracted(true);
      startLoop();
    };

    const onPointerUp = () => {
      if (!pointerRef.current.touchPaint) return;
      pointerRef.current.touchPaint = false;
      pointerRef.current.active = false;
    };

    const onPointerLeave = () => {
      pointerRef.current.active = false;
      pointerRef.current.touchPaint = false;
    };

    const onVisibility = () => {
      if (!document.hidden && (pointerRef.current.active || pointerRef.current.energy > 0)) {
        startLoop();
      }
    };

    container.addEventListener("pointerenter", onPointerEnter);
    container.addEventListener("pointermove", onPointerMove);
    container.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointerup", onPointerUp);
    container.addEventListener("pointerleave", onPointerLeave);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      unmounted = true;
      cancelBase();
      cancelReveal();
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      ro.disconnect();
      container.removeEventListener("pointerenter", onPointerEnter);
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      container.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("visibilitychange", onVisibility);
      if (baseTex) gl.deleteTexture(baseTex);
      if (revealTex) gl.deleteTexture(revealTex);
      if (readFbo) {
        gl.deleteTexture(readFbo.tex);
        gl.deleteFramebuffer(readFbo.fbo);
      }
      if (writeFbo) {
        gl.deleteTexture(writeFbo.tex);
        gl.deleteFramebuffer(writeFbo.fbo);
      }
      if (quadBuf) gl.deleteBuffer(quadBuf);
      gl.deleteProgram(simProgram);
      gl.deleteProgram(compProgram);
    };
  }, [baseSrc, canUseWebgl, radius, revealSrc]);

  const hintLabel =
    label ??
    (coarsePointer ? "Swipe to SEE what Q SEES." : "Hover to SEE what Q SEES.");

  const handleFallbackToggle = useCallback(() => {
    setStaticRevealed((prev) => !prev);
  }, []);

  // Reduced-motion or non-WebGL fallback: clean accessible toggle
  if (reducedMotion || !canUseWebgl) {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        <div
          className={`h-full w-full transition-opacity duration-200 ${
            staticRevealed ? "opacity-25" : "opacity-100"
          }`}
        >
          {children}
        </div>

        {staticRevealed && (
          <div className="absolute inset-0 z-10 overflow-hidden">{revealLayer}</div>
        )}

        <div className="pointer-events-none absolute inset-x-0 bottom-3 z-20 flex justify-center sm:justify-end sm:px-3">
          <button
            type="button"
            aria-pressed={staticRevealed}
            onClick={handleFallbackToggle}
            className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#0d0d0d]/90 px-3 py-1.5 text-[11px] font-medium text-[#f4f4f6] backdrop-blur-md transition-colors hover:border-white/35"
          >
            {staticRevealed ? "Show Human View" : "SEE what Q SEES"}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden touch-none ${className}`}
    >
      {/* SSR / loading base fallback underneath the WebGL canvas */}
      <div
        className={`relative h-full w-full transition-opacity duration-300 ${
          webglReady ? "opacity-0" : "opacity-100"
        }`}
      >
        {children}
      </div>

      {/* Real-time WebGL fluid ink-reveal simulation canvas */}
      <canvas
        ref={canvasRef}
        aria-label="Interactive desktop preview — move pointer to reveal what Q sees"
        className={`absolute inset-0 z-10 h-full w-full transition-opacity duration-300 ${
          webglReady ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Quiet frosted cue prompt (fades once user paints) */}
      <div
        className={`pointer-events-none absolute bottom-3 right-3 z-30 flex items-center rounded-full border border-white/[0.16] bg-[#0d0d0d]/82 px-3 py-1 text-[11px] font-medium tracking-[-0.01em] text-[#f4f4f6]/92 backdrop-blur-md transition-opacity duration-500 ${
          hasInteracted ? "opacity-0" : "opacity-100"
        }`}
      >
        <span>{hintLabel}</span>
      </div>
    </div>
  );
}

export default LiquidReveal;
