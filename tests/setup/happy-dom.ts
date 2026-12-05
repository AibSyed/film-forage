import { Window } from "happy-dom";

const browserWindow =
  globalThis.window ??
  (globalThis.document ? (globalThis.document as Document).defaultView : null);

if (!browserWindow) {
  throw new Error("Happy DOM window is not available in the test environment.");
}

// Node 24.18+ ships its own Web Storage getters, which shadow happy-dom's
// (the Node one is undefined without --localstorage-file).
const storageWindow = new Window({ url: "http://localhost:3000" });
for (const name of ["localStorage", "sessionStorage"] as const) {
  Object.defineProperty(globalThis, name, {
    configurable: true,
    value: storageWindow[name],
  });
}

globalThis.setTimeout = browserWindow.setTimeout;
globalThis.clearTimeout = browserWindow.clearTimeout;
globalThis.setInterval = browserWindow.setInterval;
globalThis.clearInterval = browserWindow.clearInterval;
globalThis.requestAnimationFrame = browserWindow.requestAnimationFrame;
globalThis.cancelAnimationFrame = browserWindow.cancelAnimationFrame;
globalThis.queueMicrotask = browserWindow.queueMicrotask;
