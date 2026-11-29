"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";

// Tuning constants (ported from the updated snippet).
const GAP = 6;
const RY = GAP * 0.866;
const BASE = 2.1;
const DOT = 2.5;
const DUR = 1800;
const MAXP = 420;
const MAXR = 30;

type Ring = { x: number; y: number; t0: number };
type ActiveDot = { x: number; y: number; t0: number; d: number };

// `useSyncExternalStore` hydration gate: `false` during SSR and the initial
// client render (so server and client markup match), `true` once hydrated.
// Stable references keep React from re-subscribing on every render.
function subscribeToHydration() {
  return () => {};
}
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

/**
 * Fixed, full-viewport halftone canvas that reacts to pointer movement and
 * click bursts. Rendered into `document.body` via a portal so it can sit at
 * `z-index: -1` behind all page content without affecting layout or scrolling.
 */
export default function HalftoneBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // `document.body` only exists on the client, so the portal must not render
  // during SSR or the first (hydrated) client render. This flips to `true`
  // right after hydration without a setState-in-effect.
  const ready = useSyncExternalStore(
    subscribeToHydration,
    getClientSnapshot,
    getServerSnapshot,
  );

  useEffect(() => {
    if (!ready) return;

    const el = canvasRef.current;
    if (!el) return;

    const context = el.getContext("2d");
    if (!context) return;

    // Explicit non-null types: TS does not carry its null-narrowing into the
    // nested functions declared below, so re-bind them here instead.
    const cv: HTMLCanvasElement = el;
    const ctx: CanvasRenderingContext2D = context;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const darkMq = window.matchMedia("(prefers-color-scheme: dark)");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    let W = 0;
    let H = 0;
    let cols = 0;
    let rows = 0;
    let field = new Float32Array(0);
    let seed = new Float32Array(0);
    let dotCol = "62,62,62";
    // Two colours on purpose: the static mesh reads `--dot`, while bursts and
    // the cursor tail read `--pdot`. Splitting them lets the particles take a
    // different (e.g. accent) colour without disturbing the background grid.
    let pCol = "62,62,62";

    const mesh = document.createElement("canvas");
    const rings: Ring[] = [];
    const activeCells = new Map<number, ActiveDot>();

    let mx = 0;
    let my = 0;
    let tx: number | null = null;
    let ty = 0;

    let rafId = 0;
    let schemeTimer: ReturnType<typeof setTimeout> | undefined;

    const rnd = () => Math.random() + Math.random() - 1;

    function buildMesh() {
      const m = mesh.getContext("2d");
      if (!m) return;
      mesh.width = W * dpr;
      mesh.height = H * dpr;
      m.setTransform(dpr, 0, 0, dpr, 0, 0);
      m.fillStyle = `rgba(${dotCol},.045)`;
      m.beginPath();
      for (let j = 0; j < rows; j++) {
        const o = (j & 1) ? GAP / 2 : 0;
        const y = j * RY;
        for (let i = 0; i < cols; i++) {
          const x = i * GAP + o;
          m.moveTo(x + BASE, y);
          m.arc(x, y, BASE, 0, 6.2832);
        }
      }
      m.fill();
    }

    function readCol() {
      const root = getComputedStyle(document.documentElement);
      const v = root.getPropertyValue("--dot").trim();
      if (v) dotCol = v;
      const pv = root.getPropertyValue("--pdot").trim();
      if (pv) pCol = pv;
      if (cols) buildMesh();
    }

    function resize() {
      W = window.innerWidth;
      H = window.innerHeight;
      cv.width = W * dpr;
      cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(W / GAP) + 2;
      rows = Math.ceil(H / RY) + 2;
      field = new Float32Array(cols * rows);
      seed = new Float32Array(cols * rows);
      for (let i = 0; i < seed.length; i++) seed[i] = Math.random();
      buildMesh();
    }

    function snapToCell(x: number, y: number) {
      let j = Math.round(y / RY);
      const off = (j & 1) ? GAP / 2 : 0;
      let i = Math.round((x - off) / GAP);
      if (j < 0) j = 0;
      if (j >= rows) j = rows - 1;
      if (i < 0) i = 0;
      if (i >= cols) i = cols - 1;
      return {
        i,
        j,
        x: i * GAP + ((j & 1) ? GAP / 2 : 0),
        y: j * RY,
        key: j * cols + i,
      };
    }

    function addDot(x: number, y: number, now: number) {
      const c = snapToCell(x, y);
      const existing = activeCells.get(c.key);
      const d = 350 + Math.random() * 250;
      if (existing) {
        existing.t0 = now;
        existing.d = d;
      } else {
        if (activeCells.size >= MAXP) return;
        activeCells.set(c.key, { x: c.x, y: c.y, t0: now, d });
      }
    }

    function onPointerMove(e: PointerEvent) {
      if (reduce) return;
      const now = performance.now();
      mx = e.clientX;
      my = e.clientY;
      if (tx === null) {
        tx = mx;
        ty = my;
      }
      const n = Math.floor(Math.hypot(mx - tx, my - ty) / 12);
      for (let i = 1; i <= n; i++) {
        const f = i / n;
        const bx = tx + (mx - tx) * f;
        const by = ty + (my - ty) * f;
        const k = Math.random() < 0.5 ? 3 : 2;
        for (let q = 0; q < k; q++) addDot(bx + rnd() * 70, by + rnd() * 70, now);
      }
      if (n > 0) {
        tx = mx;
        ty = my;
      }
    }

    function onPointerDown(e: PointerEvent) {
      if (reduce) return;
      const t = e.target as Element | null;
      if (t?.closest('nav') || t?.closest('header') || t?.closest('button') || t?.closest('a')) return;
      if (rings.length >= MAXR) rings.shift();
      rings.push({ x: e.clientX, y: e.clientY, t0: performance.now() });
    }

    function onPointerLeave() {
      tx = null;
    }

    function onSchemeChange() {
      clearTimeout(schemeTimer);
      schemeTimer = setTimeout(readCol, 50);
    }

    function frame(now: number) {
      ctx.clearRect(0, 0, W, H);
      ctx.drawImage(mesh, 0, 0, W, H);

      if (rings.length) {
        field.fill(0);
        for (let p = rings.length - 1; p >= 0; p--) {
          const q = rings[p];
          const t = (now - q.t0) / DUR;
          if (t >= 1) {
            rings.splice(p, 1);
            continue;
          }
          const maxDist = Math.max(
            Math.hypot(q.x, q.y),
            Math.hypot(W - q.x, q.y),
            Math.hypot(q.x, H - q.y),
            Math.hypot(W - q.x, H - q.y),
          );
          const r = maxDist * (1 - (1 - t) * (1 - t));
          const life = Math.pow(1 - t, 1.3);
          const th = 38 + t * 10;
          const lim = r + th * 2.2;
          const j0 = Math.max(0, Math.floor((q.y - lim) / RY));
          const j1 = Math.min(rows - 1, Math.ceil((q.y + lim) / RY));
          for (let j = j0; j <= j1; j++) {
            const off = (j & 1) ? GAP / 2 : 0;
            const dy = j * RY - q.y;
            const i0 = Math.max(0, Math.floor((q.x - lim - off) / GAP));
            const i1 = Math.min(cols - 1, Math.ceil((q.x + lim - off) / GAP));
            for (let i = i0; i <= i1; i++) {
              const dx = i * GAP + off - q.x;
              const z = (Math.sqrt(dx * dx + dy * dy) - r) / th;
              field[j * cols + i] += life * Math.exp(-z * z);
            }
          }
        }
        // Particles read `pCol` at .30 (was `dotCol` at .6): the burst now
        // shimmers over the mesh instead of flashing against it.
        ctx.fillStyle = `rgba(${pCol},.30)`;
        ctx.beginPath();
        for (let j2 = 0; j2 < rows; j2++) {
          const o = (j2 & 1) ? GAP / 2 : 0;
          const y2 = j2 * RY;
          for (let i2 = 0; i2 < cols; i2++) {
            const idx = j2 * cols + i2;
            const v = field[idx];
            if (v < 0.05 || v <= seed[idx] * 0.8) continue;
            const rad = DOT * (0.72 + 0.28 * Math.min(1, v));
            const x2 = i2 * GAP + o;
            ctx.moveTo(x2 + rad, y2);
            ctx.arc(x2, y2, rad, 0, 6.2832);
          }
        }
        ctx.fill();
      }

      activeCells.forEach((d, key) => {
        const tt = (now - d.t0) / d.d;
        if (tt >= 1) {
          activeCells.delete(key);
          return;
        }
        const rad = DOT * 0.85;
        const alpha = 0.3 * Math.min(1, (1 - tt) / 0.4);
        ctx.fillStyle = `rgba(${pCol},${alpha})`;
        ctx.beginPath();
        ctx.arc(d.x, d.y, rad, 0, 6.2832);
        ctx.fill();
      });

      rafId = requestAnimationFrame(frame);
    }

    // Capture phase, not bubble. `window` is the first node in the capture
    // path, so this runs before any handler on the navbar — or on the Next.js
    // devtools/Base UI overlays, which register their own capture-phase
    // pointerdown listeners — can call stopPropagation() and hide the click.
    // (A bubble-phase window listener is the LAST node in the chain and is
    // silently killed by any stopPropagation() below it.)
    // The `true` must be repeated identically on removeEventListener.
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, true);
    window.addEventListener("pointerdown", onPointerDown, true);
    document.addEventListener("pointerleave", onPointerLeave);
    darkMq.addEventListener("change", onSchemeChange);

    resize();
    readCol();
    rafId = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(schemeTimer);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove, true);
      window.removeEventListener("pointerdown", onPointerDown, true);
      document.removeEventListener("pointerleave", onPointerLeave);
      darkMq.removeEventListener("change", onSchemeChange);
      ctx.clearRect(0, 0, W, H);
    };
  }, [ready]);

  if (!ready) return null;

  return createPortal(
    <canvas
      ref={canvasRef}
      id="halftone-canvas"
      className="-z-10"
      aria-hidden="true"
    />,
    document.body,
  );
}
