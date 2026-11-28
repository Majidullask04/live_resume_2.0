import { useEffect, useState } from "react";

const MIN_VIEWPORT = 854;
const MIN_CORES = 4;
const MIN_MEMORY_GB = 4;
const IDLE_TIMEOUT_MS = 2000;

const LAST_STAGE = 1;

const SOFTWARE_RENDERER =
  /swiftshader|llvmpipe|softpipe|software|basic render|mesa offscreen/i;

type NavigatorWithMemory = Navigator & { deviceMemory?: number };

const isCapableDevice = () => {
  if (typeof window === "undefined") return false;

  const viewport = window.matchMedia(`(min-width: ${MIN_VIEWPORT}px)`);
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  if (!viewport.matches || reducedMotion.matches) return false;

  const nav = navigator as NavigatorWithMemory;
  const cores = nav.hardwareConcurrency ?? MIN_CORES;
  const memory = nav.deviceMemory ?? MIN_MEMORY_GB;

  return cores >= MIN_CORES && memory >= MIN_MEMORY_GB;
};

let hardwareWebGL: boolean | undefined;

const hasHardwareWebGL = () => {
  if (hardwareWebGL !== undefined) return hardwareWebGL;

  const canvas = document.createElement("canvas");
  const gl = (canvas.getContext("webgl2") ??
    canvas.getContext("webgl")) as WebGLRenderingContext | null;

  if (!gl) {
    hardwareWebGL = false;
    return hardwareWebGL;
  }

  const debug = gl.getExtension("WEBGL_debug_renderer_info");
  const renderer = debug
    ? String(gl.getParameter(debug.UNMASKED_RENDERER_WEBGL))
    : "";

  gl.getExtension("WEBGL_lose_context")?.loseContext();

  hardwareWebGL = renderer ? !SOFTWARE_RENDERER.test(renderer) : true;
  return hardwareWebGL;
};

const whenIdle = (run: () => void) => {
  if (typeof window.requestIdleCallback === "function") {
    const handle = window.requestIdleCallback(run, {
      timeout: IDLE_TIMEOUT_MS,
    });
    return () => window.cancelIdleCallback(handle);
  }

  const handle = window.setTimeout(run, 200);
  return () => window.clearTimeout(handle);
};

let unlocked = -1;
let scheduled = false;
const listeners = new Set<() => void>();

const advance = () => {
  unlocked += 1;
  for (const listener of listeners) listener();
  if (unlocked < LAST_STAGE) whenIdle(advance);
};

const scheduleStages = () => {
  if (scheduled) return;
  scheduled = true;

  const begin = () => whenIdle(advance);

  if (document.readyState === "complete") {
    begin();
  } else {
    window.addEventListener("load", begin, { once: true });
  }
};

const useStagedFlag = (stage: number, test: () => boolean) => {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const sync = () => setEnabled(unlocked >= stage && test());

    listeners.add(sync);
    scheduleStages();
    const cancelCatchUp = whenIdle(sync);

    const viewport = window.matchMedia(`(min-width: ${MIN_VIEWPORT}px)`);
    viewport.addEventListener("change", sync);

    return () => {
      listeners.delete(sync);
      cancelCatchUp();
      viewport.removeEventListener("change", sync);
    };
  }, [stage]);

  return enabled;
};

export const useDeferred3D = (stage = 0): boolean =>
  useStagedFlag(stage, () => isCapableDevice() && hasHardwareWebGL());

export const useDeferredLayers = (): boolean =>
  useStagedFlag(0, isCapableDevice);
