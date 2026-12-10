"use client";

let cachedWebGLSupported: boolean | null = null;
let hasPrewarmedArchitectureModules = false;
let trackerAttached = false;
let lastScrollInputMs = 0;

function ensureScrollActivityTracker(): void {
  if (typeof window === "undefined" || trackerAttached) return;
  trackerAttached = true;

  const markScroll = () => {
    lastScrollInputMs = Date.now();
  };

  window.addEventListener("scroll", markScroll, { passive: true });
  window.addEventListener("wheel", markScroll, { passive: true });
  window.addEventListener("touchmove", markScroll, { passive: true });
}

/**
 * Runs `callback` only after wheel/touch/scroll input has been quiet for `idleMs`
 * AND the browser completes 3 consecutive smooth animation frames (preventing WebGL
 * initialization cascades inside active first-scroll gestures).
 */
export function scheduleAfterScrollIdle(
  callback: () => void,
  idleMs = 320,
): () => void {
  if (typeof window === "undefined") return () => {};
  ensureScrollActivityTracker();

  let timerId = 0;
  let rafId = 0;
  let cancelled = false;
  let quietFrames = 0;
  let lastRafAt = 0;

  const checkFrames = (now: number) => {
    rafId = 0;
    if (cancelled) return;

    if (Date.now() - lastScrollInputMs < idleMs) {
      quietFrames = 0;
      timerId = window.setTimeout(startCheck, idleMs);
      return;
    }

    const dt = lastRafAt ? now - lastRafAt : 16;
    lastRafAt = now;
    if (dt < 45) {
      quietFrames += 1;
    } else {
      quietFrames = 0;
    }

    if (quietFrames >= 3) {
      callback();
      return;
    }

    rafId = window.requestAnimationFrame(checkFrames);
  };

  const startCheck = () => {
    timerId = 0;
    if (cancelled) return;
    const elapsedSinceScroll = Date.now() - lastScrollInputMs;
    if (elapsedSinceScroll < idleMs) {
      timerId = window.setTimeout(
        startCheck,
        Math.max(50, idleMs - elapsedSinceScroll + 20),
      );
      return;
    }
    quietFrames = 0;
    lastRafAt = 0;
    rafId = window.requestAnimationFrame(checkFrames);
  };

  timerId = window.setTimeout(startCheck, 40);

  return () => {
    cancelled = true;
    if (timerId) window.clearTimeout(timerId);
    if (rafId) window.cancelAnimationFrame(rafId);
  };
}

export function detectWebGLSupport(): boolean {
  if (typeof window === "undefined") return false;
  if (cachedWebGLSupported !== null) return cachedWebGLSupported;

  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl2") || canvas.getContext("webgl");
    cachedWebGLSupported = Boolean(gl);
    if (gl && "getExtension" in gl) {
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    }
  } catch {
    cachedWebGLSupported = false;
  }

  return cachedWebGLSupported;
}

export function canRenderInteractive3D(minWidth = 768): boolean {
  if (typeof window === "undefined") return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return false;
  }
  if (window.innerWidth < minWidth) {
    return false;
  }
  return detectWebGLSupport();
}

export function prewarmWebGLArchitectureChunks(
  loaders: Array<() => Promise<unknown>>,
): void {
  if (typeof window === "undefined" || hasPrewarmedArchitectureModules) return;
  if (!canRenderInteractive3D()) return;

  hasPrewarmedArchitectureModules = true;
  // Fetch lazy 3D chunks in the background right after mount so scrolling never triggers chunk downloads
  loaders.forEach((load, idx) => {
    window.setTimeout(() => {
      void load().catch(() => {});
    }, 120 + idx * 140);
  });
}
