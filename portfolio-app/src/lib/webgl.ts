"use client";

let cachedWebGLSupported: boolean | null = null;
let hasPrewarmedArchitectureModules = false;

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
  const run = () => {
    for (const load of loaders) {
      void load().catch(() => {});
    }
  };

  if (typeof window.requestIdleCallback === "function") {
    window.requestIdleCallback(run, { timeout: 1200 });
  } else {
    window.setTimeout(run, 400);
  }
}
