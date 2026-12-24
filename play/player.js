"use strict";
(() => {
  const canvas = document.querySelector("canvas");
  const loading = document.querySelector("#loading");
  const status = document.querySelector("#status");
  const progress = document.querySelector("progress");
  const retry = document.querySelector("button");
  const turn = document.querySelector("#turn");
  const touch = location.hash === "#landscape" || navigator.maxTouchPoints > 0;
  const portrait = matchMedia("(orientation: portrait)");
  let failed = false;

  function stop(message, canRetry = false) {
    if (failed) return;
    failed = true;
    turn.hidden = true;
    loading.hidden = false;
    progress.hidden = true;
    status.textContent = message;
    retry.hidden = !canRetry;
  }

  function pixelRatio(quality = 1) {
    // Bound the framebuffer on tablets and large displays, including after resizing.
    const edge = Math.max(innerWidth, innerHeight, 1);
    const limit = Math.min((touch ? 2560 : 3840) / edge,
      Math.sqrt((touch ? 3200000 : 7200000) / (innerWidth * innerHeight)));
    const peak = Math.min(window.devicePixelRatio || 1, limit);
    const floor = (touch ? 1280 : 1600) / edge;
    return Math.min(peak, Math.max(floor, peak * quality));
  }

  function monitorFrames(player) {
    const scales = [1, 0.8, 0.6];
    let first, last, count = 0, level = 0, streak = 0;
    function resize() {
      player.Module.devicePixelRatio = pixelRatio(scales[level]);
      last = undefined;
    }
    function measure(now) {
      if (failed) return;
      if (!last || document.hidden || !turn.hidden || now - last > 250) {
        first = now;
        count = streak = 0;
      } else {
        count++;
      }
      if (now - first >= 2000) {
        const fps = 1000 * count / (now - first);
        // Two slow windows lower detail. Five smooth ones earn it back.
        if (fps < 48 && level < scales.length - 1) streak = Math.min(0, streak) - 1;
        else if (fps >= 57 && level > 0) streak = Math.max(0, streak) + 1;
        else streak = 0;
        if ((streak <= -2 || streak >= 5) && !canvas.matches(":active")) {
          level += streak < 0 ? 1 : -1;
          player.Module.devicePixelRatio = pixelRatio(scales[level]);
          streak = 0;
        }
        first = now;
        count = 0;
      }
      last = now;
      requestAnimationFrame(measure);
    }
    window.addEventListener("resize", resize);
    resize();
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
    if (touch && portrait.matches) {
      loading.hidden = true;
      turn.hidden = false;
      await new Promise(resolve => portrait.addEventListener("change", resolve, {once:true}));
      turn.hidden = true;
      loading.hidden = false;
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
        devicePixelRatio: pixelRatio(),
        unityFileSystemInit() {},
        showBanner(message, type) {
          if (type === "error") stop("The battlefield could not start. Reload the Play page to try again.");
        }
      }, value => { progress.value = 80 + 20 * value; });
      if (!failed) {
        // Millbrook has one shadow map. WebShadows filters its depth explicitly because
        // the browser's comparison sampler can return black even in direct sunlight.
        const gl = canvas.getContext("webgl2");
        const set = gl.texParameteri.bind(gl);
        gl.texParameteri = (target, key, value) => {
          if (key === gl.TEXTURE_COMPARE_MODE && value === gl.COMPARE_REF_TO_TEXTURE) {
            set(target, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
            set(target, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
            value = gl.NONE;
          }
          set(target, key, value);
        };
        loading.hidden = true;
        if (touch) {
          turn.querySelector("p").textContent = "Your run is paused. Turn your device sideways to continue.";
          function orient() {
            if (failed) return;
            turn.hidden = !portrait.matches;
            canvas.inert = portrait.matches;
            if (portrait.matches) {
              player.SendMessage("Millbrook Player", "Suspend");
              player.Module.pauseMainLoop();
            } else {
              player.Module.resumeMainLoop();
            }
          }
          portrait.addEventListener("change", orient);
          if (portrait.matches) orient();
        }
        monitorFrames(player);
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
