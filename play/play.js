"use strict";
(() => {
  const start = document.querySelector("#start");
  const fullscreen = document.querySelector("#fullscreen");
  const game = document.querySelector("#game");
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
    frame.src = "player.html";
    document.body.classList.add("playing");
    game.replaceChildren(frame);
    fullscreen.hidden = !game.requestFullscreen || !document.fullscreenEnabled;
  }, {once:true});
  fullscreen.addEventListener("click", async () => {
    try {
      await game.requestFullscreen();
      game.querySelector("iframe").focus({preventScroll:true});
    } catch {
      fullscreen.hidden = true;
    }
  });
})();
