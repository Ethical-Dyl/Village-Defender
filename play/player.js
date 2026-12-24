"use strict";
(() => {
  const canvas = document.querySelector("canvas");
  const loading = document.querySelector("#loading");
  const status = document.querySelector("#status");
  const progress = document.querySelector("progress");
  const retry = document.querySelector("button");
  let failed = false;

  function stop(message, canRetry = false) {
    if (failed) return;
    failed = true;
    loading.hidden = false;
    progress.hidden = true;
    status.textContent = message;
    retry.hidden = !canRetry;
  }

  // Below 50 FPS over 60 visible frames, lower the render resolution once.
  // Ignore suspended tabs and long gaps during startup or rotation.
  function monitorFrames(player) {
    let first, last, count = 0;
    function measure(now) {
      if (failed) return;
      if (!last || document.hidden || now - last > 250) {
        first = now;
        count = 0;
      } else if (++count === 60) {
        const limit = 1280 / Math.max(innerWidth, innerHeight);
        if (now - first > 1200 && player.Module.devicePixelRatio > limit) {
          player.Module.devicePixelRatio = limit;
          return;
        }
        first = now;
        count = 0;
      }
      last = now;
      requestAnimationFrame(measure);
    }
    requestAnimationFrame(measure);
  }

  async function start() {
    const refresh = !retry.hidden;
    retry.hidden = true;
    failed = false;
    progress.hidden = false;
    progress.value = 0;
    // The game runs only in the guide's script-only sandbox. It needs no parent access.
    if (window.origin !== "null" || parent === window || parent !== top ||
        !document.referrer || new URL(document.referrer).origin !== location.origin) {
      stop("Open Millbrook Hollow from the Village Defender Play page.");
      return;
    }
    if (!isSecureContext || !window.crypto?.subtle || !window.WebAssembly ||
        !window.DecompressionStream || !document.createElement("canvas").getContext("webgl2")) {
      stop("This browser needs WebGL 2 and WebAssembly. Try a current version of Safari, Chrome, Firefox or Edge with graphics acceleration on.");
      return;
    }
    if (typeof millbrookFiles === "undefined" || typeof createUnityInstance !== "function") {
      stop("The browser could not verify the player. Reload the Play page to try again.");
      return;
    }
    const controller = new AbortController();
    const urls = [];
    status.textContent = "Loading the village…";
    const total = Object.values(millbrookFiles).reduce((sum, f) => sum + f.size, 0);
    let received = 0, percent = 0;
    async function download([key, file]) {
      const response = await fetch(file.url, {
        credentials: "omit", redirect: "error", referrerPolicy: "no-referrer",
        cache: refresh ? "reload" : "default", signal: controller.signal
      });
      if (!response.ok || !response.body) throw new Error("Download unavailable");
      const reader = response.body.getReader();
      const bytes = new Uint8Array(file.size);
      let offset = 0;
      while (true) {
        const {done, value} = await reader.read();
        controller.signal.throwIfAborted();
        if (done) break;
        bytes.set(value, offset);
        offset += value.byteLength;
        received += value.byteLength;
        const next = Math.floor(received * 100 / total);
        if (next !== percent) {
          percent = next;
          progress.value = 0.8 * percent;
          status.textContent = "Loading the village · " + percent + "%";
        }
      }
      if (offset !== bytes.length) throw new Error("Incomplete game file");
      const hash = new Uint8Array(await crypto.subtle.digest("SHA-384", bytes));
      if ("sha384-" + btoa(String.fromCharCode(...hash)) !== file.integrity) {
        throw new Error("Game file did not match this release");
      }
      const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip"));
      const type = {frameworkUrl:"application/javascript", codeUrl:"application/wasm", dataUrl:"application/octet-stream"}[key];
      const blob = await new Response(stream, {headers:{"Content-Type":type}}).blob();
      controller.signal.throwIfAborted();
      const url = URL.createObjectURL(blob);
      urls.push(url);
      return [key, url];
    }

    let files;
    try {
      files = await Promise.all(Object.entries(millbrookFiles).map(download));
      status.textContent = "Opening the gates…";
      const player = await createUnityInstance(canvas, {
        ...Object.fromEntries(files),
        companyName: "Millbrook", productName: "Village Defender", productVersion: "1.0",
        devicePixelRatio: Math.min(window.devicePixelRatio || 1, 2, 2048 / Math.max(innerWidth, innerHeight)),
        unityFileSystemInit() {},
        showBanner(message, type) {
          if (type === "error") stop("The battlefield could not start. Reload the Play page to try again.");
        }
      }, value => { progress.value = 80 + 20 * value; });
      if (!failed) {
        loading.hidden = true;
        canvas.addEventListener("pointerdown", () => monitorFrames(player), {once:true});
      }
    } catch {
      controller.abort();
      if (files) stop("The battlefield could not start. Reload the Play page to try again.");
      else stop("The game could not load or verify its files. Check your connection and try again.", true);
    } finally {
      urls.forEach(url => URL.revokeObjectURL(url));
    }
  }

  canvas.addEventListener("webglcontextlost", () => stop("The browser lost its graphics connection. Reload to start a new run."));
  retry.addEventListener("click", start);
  start();
})();
