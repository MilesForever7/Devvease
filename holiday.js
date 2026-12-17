// Decorations are local and have no access to the request payloads.
(() => {
  const pass = document.getElementById("authPass");
  const reveal = document.getElementById("revealPass");
  reveal.addEventListener("click", () => {
    const show = pass.type === "password";
    pass.type = show ? "text" : "password";
    reveal.setAttribute("aria-label", show ? "Hide passphrase" : "Show passphrase");
  });

  // Both screens use the same effect preference. The system preference is the default.
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const effects = document.querySelectorAll(".effects");
  function pauseEffects(paused) {
    document.body.classList.toggle("paused", paused);
    effects.forEach(button => {
      button.title = paused ? "Play effects" : "Pause effects";
      button.setAttribute("aria-label", button.title);
      button.querySelector("use").setAttribute("href", paused ? "#play" : "#pause");
    });
  }
  pauseEffects(reduced.matches);
  reduced.addEventListener("change", event => pauseEffects(event.matches));
  effects.forEach(button => button.addEventListener("click", () => {
    pauseEffects(!document.body.classList.contains("paused"));
  }));

  const sky = document.getElementById("winterSky");
  const flakes = document.createDocumentFragment();
  for (let i = 0; i < 62; i++) {
    const flake = document.createElement("i");
    const size = 1.5 + Math.random() * 3;
    flake.style.left = Math.random() * 100 + "%";
    flake.style.width = size + "px";
    flake.style.animationDuration = (23 - 3 * size) + "s";
    flake.style.animationDelay = -Math.random() * 22 + "s";
    flakes.append(flake);
  }
  sky.append(flakes);

  // A hover previews the original Midnight Protocol. A single click, tap or
  // keyboard activation pins it, even when the pointer subsequently leaves.
  const globes = document.querySelectorAll(".globe");
  const greeting = document.querySelector(".greeting");
  const defaultGreeting = greeting.textContent;
  let pinned = false;
  let hoverTimer;

  function midnight(on) {
    const changed = document.body.classList.contains("midnight-mode") !== on;
    document.body.classList.toggle("midnight-mode", on);
    greeting.textContent = on ? "Happy New Year!" : defaultGreeting;
    globes.forEach(globe => {
      globe.setAttribute("aria-pressed", String(pinned));
      globe.querySelector(".mouse-hint").textContent =
        pinned ? "Click to reset" : on ? "Click to keep" : "Hover me!";
      globe.querySelector(".touch-hint").textContent = pinned ? "Tap to reset" : "Tap me!";
    });
    if (changed && on) showToast("MIDNIGHT PROTOCOL // ALL SYSTEMS IMAGINARY");
    if (changed && !on) showToast("Obsidian restored");
  }

  globes.forEach(globe => {
    globe.addEventListener("pointerenter", event => {
      if (event.pointerType === "mouse" && !pinned) {
        hoverTimer = setTimeout(() => midnight(true), 240);
      }
    });
    globe.addEventListener("pointerleave", () => {
      clearTimeout(hoverTimer);
      if (!pinned) midnight(false);
    });
    globe.addEventListener("click", () => {
      clearTimeout(hoverTimer);
      pinned = !pinned;
      midnight(pinned);
    });
  });

  document.addEventListener("keydown", event => {
    if (event.key !== "Escape") return;
    clearTimeout(hoverTimer);
    if (document.querySelector(".settings-panel.active")) {
      toggleSettings();
      document.querySelector(".settings-toggle button").focus();
    } else if (document.body.classList.contains("midnight-mode")) {
      pinned = false;
      midnight(false);
    }
  });
})();
