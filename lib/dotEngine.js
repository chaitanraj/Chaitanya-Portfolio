const STEP_MS = 1000 / 60;
const NARROW_WIDTH = 560;
const SAMPLE = 4;
const TAU = Math.PI * 2;

function sortByJitteredX(items, getX) {
  return items
    .map((item) => ({ item, key: getX(item) + (Math.random() * 2 - 1) * 65 }))
    .sort((a, b) => a.key - b.key)
    .map((entry) => entry.item);
}

function restingDot(target) {
  return {
    x: target.x,
    y: target.y,
    r: target.r,
    vx: 0,
    vy: 0,
    tx: target.x,
    ty: target.y,
    tr: target.r,
    hold: 0,
  };
}

export function createDotEngine(canvas, heading, { startScrambled = false } = {}) {
  const ctx = canvas.getContext("2d");
  const gridCanvas = document.createElement("canvas");
  const sampleCanvas = document.createElement("canvas");
  const sampleCtx = sampleCanvas.getContext("2d", { willReadFrequently: true });
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  let width = 0;
  let height = 0;
  let dpr = 1;
  let pitch = 5.6;
  let cols = 0;
  let rows = 0;
  let word = null;
  let dots = [];
  let rings = [];
  let pointer = null;
  let textColor = "";
  let dotFill = "";
  let fontsReady = false;
  let onScreen = true;
  let destroyed = false;
  let scrambled = startScrambled && !reducedMotion.matches;
  let revealed = false;
  let frameId = 0;
  let lastTime = 0;
  let accumulator = 0;

  const readTheme = () => {
    const styles = getComputedStyle(heading);
    textColor = styles.color;

    const stops = [...styles.backgroundImage.matchAll(/(rgba?\([^)]+\))\s+([\d.]+)%/g)];
    if (stops.length === 0) {
      dotFill = textColor;
      return;
    }

    dotFill = ctx.createLinearGradient(0, 0, width, 0);
    stops.forEach(([, color, offset]) => dotFill.addColorStop(Number(offset) / 100, color));
  };

  const buildGrid = () => {
    gridCanvas.width = canvas.width;
    gridCanvas.height = canvas.height;

    const gridCtx = gridCanvas.getContext("2d");
    const path = new Path2D();

    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const x = (col + 0.5) * pitch;
        const y = (row + 0.5) * pitch;
        path.moveTo(x + 0.8, y);
        path.arc(x, y, 0.8, 0, TAU);
      }
    }

    gridCtx.scale(dpr, dpr);
    gridCtx.globalAlpha = 0.08;
    gridCtx.fillStyle = textColor;
    gridCtx.fill(path);
  };

  const sampleTargets = () => {
    if (!word || cols === 0 || rows === 0) return [];

    const lines = width < NARROW_WIDTH ? word.narrow : word.wide;
    const sampleWidth = cols * SAMPLE;
    const sampleHeight = rows * SAMPLE;
    const { fontFamily, fontWeight } = getComputedStyle(heading);

    sampleCanvas.width = sampleWidth;
    sampleCanvas.height = sampleHeight;
    sampleCtx.font = `${fontWeight} 100px ${fontFamily}`;

    const measured = Math.max(1, ...lines.map((line) => sampleCtx.measureText(line).width));
    const size = Math.min(
      (100 * sampleWidth * 0.985) / measured,
      (sampleHeight * (lines.length > 1 ? 0.95 : 0.88)) / lines.length
    );

    sampleCtx.font = `${fontWeight} ${size}px ${fontFamily}`;
    sampleCtx.fillStyle = "#fff";
    sampleCtx.textAlign = "left";
    sampleCtx.textBaseline = "alphabetic";
    lines.forEach((line, index) => {
      const centerY = sampleHeight / 2 + (index - (lines.length - 1) / 2) * size * 0.98;
      sampleCtx.fillText(line, 0, centerY + size * 0.27);
    });

    const pixels = sampleCtx.getImageData(0, 0, sampleWidth, sampleHeight).data;
    const targets = [];

    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        let sum = 0;
        for (let sy = 0; sy < SAMPLE; sy++) {
          for (let sx = 0; sx < SAMPLE; sx++) {
            sum += pixels[((row * SAMPLE + sy) * sampleWidth + col * SAMPLE + sx) * 4 + 3];
          }
        }

        const alpha = sum / (SAMPLE * SAMPLE * 255);
        if (alpha > 0.14) {
          targets.push({
            x: (col + 0.5) * pitch,
            y: (row + 0.5) * pitch,
            r: pitch * (0.15 + 0.31 * alpha),
          });
        }
      }
    }

    return targets;
  };

  const launch = (dot) => {
    const angle = Math.random() * TAU;
    const speed = 2 + Math.random() * 7;
    dot.vx = Math.cos(angle) * speed;
    dot.vy = Math.sin(angle) * speed;
    dot.hold = 7 + (dot.tx / width) * 16 + Math.random() * 8;
    return dot;
  };

  const scatteredDot = (target) => ({
    ...restingDot(target),
    x: Math.random() * width,
    y: Math.random() * height,
    hold: Infinity,
  });

  const assemble = () => {
    if (!scrambled || !revealed || !width) return;
    scrambled = false;
    dots.forEach(launch);
  };

  const transition = () => {
    const targets = sampleTargets();

    if (reducedMotion.matches) {
      dots = targets.map(restingDot);
      return;
    }

    const oldDots = sortByJitteredX(dots, (dot) => dot.x);
    const newTargets = sortByJitteredX(targets, (target) => target.x);
    const used = new Set();

    const nextDots = newTargets.map((target, index) => {
      const partner = oldDots[Math.floor((index * oldDots.length) / newTargets.length)];
      let dot;

      if (partner && !used.has(partner)) {
        used.add(partner);
        dot = partner;
      } else {
        dot = restingDot(target);
        dot.x = partner ? partner.x : target.x;
        dot.y = partner ? partner.y : target.y;
        dot.r = 0;
      }

      dot.tx = target.x;
      dot.ty = target.y;
      dot.tr = target.r;
      return launch(dot);
    });

    oldDots.forEach((dot) => {
      if (used.has(dot)) return;
      dot.tx = dot.x;
      dot.ty = dot.y;
      dot.tr = 0;
      nextDots.push(launch(dot));
    });

    dots = nextDots;
  };

  const step = () => {
    const reach = pitch * 11;
    let moving = rings.length > 0;

    for (const dot of dots) {
      if (dot.hold > 0) {
        dot.hold -= 1;
        dot.vx *= 0.93;
        dot.vy *= 0.93;
        moving = true;
      } else {
        dot.vx = (dot.vx + (dot.tx - dot.x) * 0.055) * 0.77;
        dot.vy = (dot.vy + (dot.ty - dot.y) * 0.055) * 0.77;
      }

      if (pointer) {
        const dx = dot.x - pointer.x;
        const dy = dot.y - pointer.y;
        const distance = Math.hypot(dx, dy);
        if (distance > 0 && distance < reach) {
          const push = (1 - distance / reach) * 1.5;
          dot.vx += (dx / distance) * push;
          dot.vy += (dy / distance) * push;
        }
      }

      dot.x += dot.vx;
      dot.y += dot.vy;
      dot.r += (dot.tr - dot.r) * 0.12;

      if (
        Math.abs(dot.vx) + Math.abs(dot.vy) > 0.02 ||
        Math.abs(dot.tr - dot.r) > 0.01 ||
        (!pointer && Math.abs(dot.tx - dot.x) + Math.abs(dot.ty - dot.y) > 0.1)
      ) {
        moving = true;
      }
    }

    dots = dots.filter((dot) => dot.tr > 0 || dot.r > 0.05);
    rings.forEach((ring) => {
      ring.radius += 15;
    });
    rings = rings.filter((ring) => ring.radius <= width * 1.2);

    return moving;
  };

  const draw = () => {
    const basePath = new Path2D();
    const litPath = new Path2D();
    const t = performance.now() / 1000;
    const still = reducedMotion.matches;

    for (const dot of dots) {
      let { x, y, r } = dot;

      if (!still) {
        const h = Math.sin(dot.tx * 12.9898 + dot.ty * 78.233) * 43758.5453;
        const ph = (h - Math.floor(h)) * TAU;
        const breath = Math.sin(t * 1.9 + ph);
        const pop = Math.max(0, Math.sin(t * 0.6 + ph * 7)) ** 12;
        r *= 1 + 0.22 * breath + 0.4 * pop;
        x += Math.sin(t * 1.4 + ph * 3) * 1.1;
        y += Math.cos(t * 1.2 + ph * 5) * 1.1;
      }

      const lit = rings.some(
        (ring) => Math.abs(Math.hypot(dot.x - ring.x, dot.y - ring.y) - ring.radius) < 26
      );
      const path = lit ? litPath : basePath;
      path.moveTo(x + r, y);
      path.arc(x, y, r, 0, TAU);
    }

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(gridCanvas, 0, 0);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = dotFill;
    ctx.fill(basePath);
    ctx.fillStyle = textColor;
    ctx.fill(litPath);
  };

  const sleep = () => {
    cancelAnimationFrame(frameId);
    frameId = 0;
  };

  const tick = (time) => {
    accumulator += lastTime ? Math.min(time - lastTime, 50) : STEP_MS;
    lastTime = time;

    let moving = true;
    let stepped = false;
    while (accumulator > STEP_MS - 2) {
      moving = step();
      stepped = true;
      accumulator -= STEP_MS;
    }

    if (stepped) draw();
    frameId = moving || !reducedMotion.matches ? requestAnimationFrame(tick) : 0;
  };

  const wake = () => {
    if (destroyed || frameId || !width || !onScreen || document.hidden) return;
    lastTime = 0;
    accumulator = 0;
    frameId = requestAnimationFrame(tick);
  };

  const layout = () => {
    if (destroyed || !fontsReady) return;

    width = canvas.clientWidth;
    height = canvas.clientHeight;
    if (!width || !height) return;

    dpr = Math.min(window.devicePixelRatio || 1, 2);
    pitch = width < NARROW_WIDTH ? 3.7 : 5.6;
    cols = Math.floor(width / pitch);
    rows = Math.floor(height / pitch);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);

    readTheme();
    buildGrid();
    dots = sampleTargets().map(scrambled ? scatteredDot : restingDot);
    assemble();
    rings = [];
    draw();
    wake();
  };

  const handleVisibility = () => {
    if (document.hidden) sleep();
    else wake();
  };

  const resizeObserver = new ResizeObserver(layout);
  resizeObserver.observe(canvas);

  const intersectionObserver = new IntersectionObserver((entries) => {
    onScreen = entries[entries.length - 1].isIntersecting;
    if (onScreen) wake();
    else sleep();
  });
  intersectionObserver.observe(canvas);

  const themeObserver = new MutationObserver(() => {
    if (!width) return;
    readTheme();
    buildGrid();
    draw();
  });
  themeObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class", "data-theme"],
  });

  document.addEventListener("visibilitychange", handleVisibility);
  document.fonts.addEventListener("loadingdone", layout);

  const { fontFamily, fontWeight } = getComputedStyle(heading);
  Promise.allSettled([
    document.fonts.load(`${fontWeight} 100px ${fontFamily}`),
    document.fonts.ready,
  ]).then(() => {
    fontsReady = true;
    layout();
  });

  return {
    setWord(nextWord) {
      word = nextWord;
      if (!width) return;
      transition();
      if (reducedMotion.matches) draw();
      else wake();
    },
    reveal() {
      revealed = true;
      assemble();
      wake();
    },
    setPointer(position) {
      pointer = reducedMotion.matches ? null : position;
      wake();
    },
    ripple(position) {
      if (reducedMotion.matches || !width) return;
      rings.push({ ...(position ?? { x: width / 2, y: height / 2 }), radius: 0 });
      wake();
    },
    destroy() {
      destroyed = true;
      sleep();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      themeObserver.disconnect();
      document.removeEventListener("visibilitychange", handleVisibility);
      document.fonts.removeEventListener("loadingdone", layout);
    },
  };
}
