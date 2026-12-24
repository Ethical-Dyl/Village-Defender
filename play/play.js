"use strict";
(() => {
  const start = document.querySelector("#start");
  const fullscreen = document.querySelector("#fullscreen");
  const game = document.querySelector("#game");
  const touch = navigator.maxTouchPoints > 0 || matchMedia("(pointer: coarse)").matches;
  if (self !== top) {
    start.textContent = "Open the Play page directly";
    return;
  }

  start.disabled = false;
  start.addEventListener("click", () => {
    start.disabled = true;
    const frame = document.createElement("iframe");
    frame.setAttribute("sandbox", "allow-scripts");
    frame.setAttribute("allow", "camera 'none'; microphone 'none'; geolocation 'none'; payment 'none'; clipboard-read 'none'; clipboard-write 'none'");
    frame.referrerPolicy = "same-origin";
    frame.title = "Play Village Defender on Millbrook Hollow";
    // The sandbox can report zero touch points even on a phone.
    frame.src = game.dataset.player + (touch ? "#landscape" : "");
    document.body.classList.add("playing");
    game.replaceChildren(frame);
    fullscreen.hidden = !game.requestFullscreen || !document.fullscreenEnabled;
    if (touch) enterFullscreen();
  }, {once:true});
  fullscreen.addEventListener("click", enterFullscreen);

  async function enterFullscreen() {
    if (!fullscreen.hidden) {
      try {
        await game.requestFullscreen({navigationUI:"hide"});
        game.querySelector("iframe").focus({preventScroll:true});
      } catch {
        fullscreen.hidden = true;
      }
    }
    if (touch && screen.orientation?.lock) {
      // Some browsers only grant this in full screen. The player also enforces landscape.
      try { await screen.orientation.lock("landscape"); } catch {}
    }
  }
})();
