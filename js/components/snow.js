const FLAKE_COUNT = 72;
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

export function startSnow() {
  const canvas = document.createElement("canvas");
  canvas.className = "snow-overlay";
  canvas.setAttribute("aria-hidden", "true");
  document.body.append(canvas);

  const context = canvas.getContext("2d");
  if (!context) {
    canvas.remove();
    return;
  }

  const motionPreference = window.matchMedia(REDUCED_MOTION_QUERY);
  const flakes = [];
  let animationFrame = 0;
  let width = 0;
  let height = 0;

  function resize() {
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.round(width * pixelRatio);
    canvas.height = Math.round(height * pixelRatio);
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

    flakes.length = 0;
    for (let index = 0; index < FLAKE_COUNT; index += 1) {
      flakes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: 1 + Math.random() * 2.2,
        speed: 0.45 + Math.random() * 1.15,
        drift: (Math.random() - 0.5) * 0.5,
        opacity: 0.35 + Math.random() * 0.55,
      });
    }
  }

  function draw() {
    context.clearRect(0, 0, width, height);
    context.fillStyle = "#fffdf8";

    flakes.forEach((flake) => {
      context.globalAlpha = flake.opacity;
      context.beginPath();
      context.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
      context.fill();

      flake.y += flake.speed;
      flake.x += flake.drift;
      if (flake.y > height + flake.radius) {
        flake.y = -flake.radius;
        flake.x = Math.random() * width;
      }
      if (flake.x < -flake.radius) flake.x = width + flake.radius;
      if (flake.x > width + flake.radius) flake.x = -flake.radius;
    });

    context.globalAlpha = 1;
    animationFrame = window.requestAnimationFrame(draw);
  }

  function stop() {
    window.cancelAnimationFrame(animationFrame);
    animationFrame = 0;
    context.clearRect(0, 0, width, height);
  }

  function updateMotion() {
    if (motionPreference.matches || document.hidden) {
      stop();
    } else if (!animationFrame) {
      animationFrame = window.requestAnimationFrame(draw);
    }
  }

  resize();
  window.addEventListener("resize", resize);
  document.addEventListener("visibilitychange", updateMotion);
  motionPreference.addEventListener("change", updateMotion);
  updateMotion();
}
