"use client";

import { useCallback, useContext, useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { aboutParts, personalInfo } from "@/lib/data";
import { LoadGateContext } from "@/components/InitialLoadGate";
import { Briefcase, Cpu, Handshake, MousePointerClick, PanelsTopLeft, Rocket, Server } from "lucide-react";
import styles from "./AboutMobile.module.css";

const PART_COLORS = {
  orange: "var(--color-accent-orange)",
  pink: "var(--color-accent-pink)",
  purple: "var(--color-accent-purple)",
};

const PART_ICONS = {
  rocket: Rocket,
  briefcase: Briefcase,
  handshake: Handshake,
  server: Server,
  layout: PanelsTopLeft,
  cpu: Cpu,
};

const MOBILE_PILLS = [
  { key: "syndx", label: "SynDx Labs", dx: 0, top: 0 },
  { key: "startups", label: "3+ startups", dx: -26, top: 92 },
  { key: "back", label: "Backend", dx: 27, top: 110 },
  { key: "front", label: "Design", dx: 32, top: 412 },
  { key: "work", label: "How I work", dx: -27, top: 398 },
  { key: "ai", label: "AI and ML", dx: 4, top: 488 },
].map((pill) => ({ ...pill, part: aboutParts.find((part) => part.key === pill.key) }));

const MOBILE_QUERY = "(max-width: 759px)";
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

const DRAW_SPEED = 400;
const DRAW_STAGGER = 0.18;
const IDLE_PULSE_SPEED = 45;
const IDLE_PULSE_STAGGER = 25;
const ACTIVE_PULSE_SPEED = 90;
const PULSE_GAP_SECONDS = 0.6;
const VISIBLE_RATIO = 0.35;
const POWER_FALLBACK_MS = 1500;

const PIN_INSET = 16;
const PIN_WIDTH = 4;
const PIN_SPACING = 16;
const PIN_LENGTH = 7;
const CHIP_BORDER = 1;
const PILL_RADIUS = 22;
const PILL_ANCHOR_OFFSET = 26;
const PILL_EDGE_GAP = 12;
const WIRE_SAMPLES = 24;
const BOB_STAGGER = -0.8;
const TAP_TOLERANCE = 10;

const PREVIEW_STORAGE_KEY = "about-mobile-preview";
const PREVIEW_START_RATIO = 0.4;
const PREVIEW_STOP_RATIO = 0.1;
const PREVIEW_STEP_MS = 1600;
const PREVIEW_MAX_WAIT_MS = 1600;
const PREVIEW_POLL_MS = 100;

const previewPage = { used: false };

function hasPreviewRun() {
  if (previewPage.used) return true;
  try {
    return window.sessionStorage.getItem(PREVIEW_STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

function storePreviewRun() {
  try {
    window.sessionStorage.setItem(PREVIEW_STORAGE_KEY, "1");
  } catch {
    return;
  }
}

function useMediaQuery(query) {
  const subscribe = useCallback(
    (onChange) => {
      const media = window.matchMedia(query);
      media.addEventListener("change", onChange);
      return () => media.removeEventListener("change", onChange);
    },
    [query]
  );

  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false
  );
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function getWire(chip, pill) {
  const n = (value) => Math.round(value * 10) / 10;
  const chipX = (chip.left + chip.right) / 2;
  const chipY = (chip.top + chip.bottom) / 2;
  const pillX = (pill.left + pill.right) / 2;
  const isAbove = (pill.top + pill.bottom) / 2 < chipY;
  const isCentered = Math.abs(chipX - pillX) < 1;
  const endSide = isCentered ? 1 : Math.sign(chipX - pillX);

  const firstPin = chip.left + PIN_INSET + PIN_WIDTH / 2;
  const pinRow = chip.right - chip.left - PIN_INSET * 2;
  const lastIndex = Math.floor((pinRow - PIN_WIDTH + 0.01) / PIN_SPACING);
  const targetX = isCentered ? chipX - PIN_SPACING : chipX + (pillX - chipX) * 0.6;
  const pinIndex = clamp(Math.round((targetX - firstPin) / PIN_SPACING), 0, lastIndex);

  const sx = n(firstPin + pinIndex * PIN_SPACING);
  const sy = n(isAbove ? chip.top - PIN_LENGTH : chip.bottom + PIN_LENGTH);
  const ex = n(
    clamp(
      pillX + endSide * PILL_ANCHOR_OFFSET,
      pill.left + PILL_RADIUS,
      pill.right - PILL_RADIUS
    )
  );
  const ey = n(isAbove ? pill.bottom : pill.top);
  const c1y = n(sy + (ey - sy) * 0.65);
  const c2y = n(ey - (ey - sy) * 0.55);

  return { sx, sy, ex, ey, c1y, c2y, d: `M${sx} ${sy}C${sx} ${c1y} ${ex} ${c2y} ${ex} ${ey}` };
}

function sampleWire({ sx, sy, ex, ey, c1y, c2y }) {
  const points = [{ x: sx, y: sy, length: 0 }];

  for (let step = 1; step <= WIRE_SAMPLES; step += 1) {
    const t = step / WIRE_SAMPLES;
    const u = 1 - t;
    const a = u * u * u;
    const b = 3 * u * u * t;
    const c = 3 * u * t * t;
    const e = t * t * t;
    const x = (a + b) * sx + (c + e) * ex;
    const y = a * sy + b * c1y + c * c2y + e * ey;
    const previous = points[step - 1];
    points.push({ x, y, length: previous.length + Math.hypot(x - previous.x, y - previous.y) });
  }

  return points;
}

function getPointAt(points, distance) {
  const index = points.findIndex((point) => point.length >= distance);
  if (index === 0) return points[0];
  if (index === -1) return points[points.length - 1];

  const from = points[index - 1];
  const to = points[index];
  const ratio = (distance - from.length) / (to.length - from.length || 1);
  return { x: from.x + (to.x - from.x) * ratio, y: from.y + (to.y - from.y) * ratio };
}

function createRuntime() {
  return {
    powered: false,
    time: 0,
    traces: MOBILE_PILLS.map((_, index) => ({
      d: "",
      points: [],
      length: 0,
      done: false,
      travelled: -index * IDLE_PULSE_STAGGER,
    })),
  };
}

function ChipDetail({ part, detailRef }) {
  const Icon = PART_ICONS[part.icon];
  const isExternal = part.link.href.startsWith("http");
  const linkClass = `${styles.link} theme-text-primary`;

  return (
    <div ref={detailRef} className={styles.detail}>
      <p className={styles.detailTag}>
        <Icon size={18} aria-hidden="true" />
        {part.tag}
      </p>
      <p className={`${styles.detailTitle} heading-font theme-text-primary`}>{part.title}</p>
      <p className="theme-text-secondary">{part.detail}</p>
      {isExternal ? (
        <a href={part.link.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
          {part.link.label}
        </a>
      ) : (
        <Link href={part.link.href} className={linkClass}>
          {part.link.label}
        </Link>
      )}
    </div>
  );
}

function MobileTree() {
  const ready = useContext(LoadGateContext);
  const reducedMotion = useMediaQuery(REDUCED_MOTION_QUERY);
  const [pinnedKey, setPinnedKey] = useState(null);
  const [previewKey, setPreviewKey] = useState(null);
  const [lit, setLit] = useState({});
  const treeRef = useRef(null);
  const chipRef = useRef(null);
  const detailRef = useRef(null);
  const pillRefs = useRef({});
  const wireRefs = useRef({});
  const runtimeRef = useRef(null);
  const activeRef = useRef(null);
  const stopPreviewRef = useRef(null);
  const activeKey = pinnedKey ?? previewKey;
  const previewing = pinnedKey === null && previewKey !== null;
  const activePart = MOBILE_PILLS.find((pill) => pill.key === activeKey)?.part;

  useEffect(() => {
    activeRef.current = activeKey;
  }, [activeKey]);

  useLayoutEffect(() => {
    const tree = treeRef.current;
    const pills = MOBILE_PILLS.map(({ key, dx }) => ({ dx, element: pillRefs.current[key] }));

    const observer = new ResizeObserver(() => {
      const treeWidth = tree.getBoundingClientRect().width;
      const nudges = pills.map(({ dx, element }) => {
        const inset = PILL_EDGE_GAP + element.getBoundingClientRect().width / 2;
        const center = treeWidth * (0.5 + dx / 100);
        return clamp(center, inset, treeWidth - inset) - center;
      });
      pills.forEach(({ element }, index) => {
        element.style.setProperty("--nudge", `${nudges[index]}px`);
      });
    });

    observer.observe(tree);
    pills.forEach(({ element }) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  useLayoutEffect(() => {
    const chip = chipRef.current;
    const detail = detailRef.current;
    if (!chip || !detail) return;

    const updateHeight = () => {
      chip.style.setProperty("--chip-height", `${detail.offsetHeight + CHIP_BORDER * 2}px`);
    };
    const observer = new ResizeObserver(updateHeight);

    updateHeight();
    observer.observe(detail);

    return () => observer.disconnect();
  }, [activeKey]);

  useEffect(() => {
    let start = null;

    const handlePointerDown = (event) => {
      start = { x: event.clientX, y: event.clientY };
    };
    const handlePointerCancel = () => {
      start = null;
    };
    const handlePointerUp = (event) => {
      if (!start) return;
      const moved = Math.hypot(event.clientX - start.x, event.clientY - start.y);
      start = null;
      if (moved > TAP_TOLERANCE) return;
      stopPreviewRef.current?.(event.target);
      if (chipRef.current?.contains(event.target)) return;
      if (Object.values(pillRefs.current).some((pill) => pill?.contains(event.target))) return;
      setPinnedKey(null);
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("pointercancel", handlePointerCancel);
    document.addEventListener("pointerup", handlePointerUp);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("pointercancel", handlePointerCancel);
      document.removeEventListener("pointerup", handlePointerUp);
    };
  }, []);

  useEffect(() => {
    if (!ready) return;

    const tree = treeRef.current;
    runtimeRef.current ??= createRuntime();
    const runtime = runtimeRef.current;
    let frameId = 0;
    let lastTime = 0;
    let visible = false;
    let fallbackTimer = 0;

    const finishTrace = (trace, key) => {
      trace.done = true;
      setLit((prev) => ({ ...prev, [key]: true }));
    };

    const tick = (now) => {
      const delta = lastTime ? Math.min((now - lastTime) / 1000, 0.05) : 0;
      lastTime = now;
      frameId = requestAnimationFrame(tick);

      const treeRect = tree.getBoundingClientRect();
      const scale = treeRect.width / tree.offsetWidth || 1;
      const measure = (element) => {
        const rect = element.getBoundingClientRect();
        return {
          left: (rect.left - treeRect.left) / scale,
          right: (rect.right - treeRect.left) / scale,
          top: (rect.top - treeRect.top) / scale,
          bottom: (rect.bottom - treeRect.top) / scale,
        };
      };
      const chip = measure(chipRef.current);
      const wires = MOBILE_PILLS.map((pill) => getWire(chip, measure(pillRefs.current[pill.key])));
      const allDone = runtime.traces.every((trace) => trace.done);

      if (runtime.powered) runtime.time += delta;

      MOBILE_PILLS.forEach((pill, index) => {
        const trace = runtime.traces[index];
        const wire = wires[index];
        const [basePath, litPath, pulse] = wireRefs.current[pill.key].children;

        const placePulse = (distance) => {
          const point = getPointAt(trace.points, distance);
          pulse.setAttribute("transform", `translate(${point.x} ${point.y})`);
          pulse.style.opacity = 1;
        };

        if (wire.d !== trace.d) {
          trace.d = wire.d;
          trace.points = sampleWire(wire);
          trace.length = trace.points[WIRE_SAMPLES].length;
          basePath.setAttribute("d", wire.d);
          litPath.setAttribute("d", wire.d);
        }

        if (reducedMotion) {
          litPath.style.strokeDasharray = "none";
          pulse.style.opacity = 0;
          if (!trace.done) finishTrace(trace, pill.key);
          return;
        }

        if (!trace.done) {
          const elapsed = runtime.time - index * DRAW_STAGGER;
          const reached = clamp(elapsed * DRAW_SPEED, 0, trace.length);
          litPath.style.strokeDasharray = trace.length;
          litPath.style.strokeDashoffset = trace.length - reached;

          if (reached < trace.length) {
            if (reached > 0) placePulse(reached);
            return;
          }

          finishTrace(trace, pill.key);
          litPath.style.strokeDasharray = "none";
          pulse.style.opacity = 0;
          return;
        }

        if (!allDone) return;

        const isActive = activeRef.current === pill.key;
        const speed = isActive ? ACTIVE_PULSE_SPEED : IDLE_PULSE_SPEED;
        trace.travelled = (trace.travelled + speed * delta) % (trace.length + speed * PULSE_GAP_SECONDS);

        if (trace.travelled >= 0 && trace.travelled <= trace.length) {
          placePulse(trace.travelled);
        } else {
          pulse.style.opacity = 0;
        }
      });
    };

    const updateLoop = () => {
      const shouldRun = visible && !document.hidden;
      if (shouldRun && !frameId) {
        lastTime = 0;
        frameId = requestAnimationFrame(tick);
      } else if (!shouldRun && frameId) {
        cancelAnimationFrame(frameId);
        frameId = 0;
      }
    };

    const powerOn = () => {
      runtime.powered = true;
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[entries.length - 1];
        visible = entry.isIntersecting;
        clearTimeout(fallbackTimer);
        if (visible && !runtime.powered) {
          if (entry.intersectionRatio >= VISIBLE_RATIO) powerOn();
          else fallbackTimer = setTimeout(powerOn, POWER_FALLBACK_MS);
        }
        updateLoop();
      },
      { threshold: [0, VISIBLE_RATIO] }
    );

    observer.observe(tree);
    document.addEventListener("visibilitychange", updateLoop);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", updateLoop);
      clearTimeout(fallbackTimer);
      cancelAnimationFrame(frameId);
    };
  }, [ready, reducedMotion]);

  useEffect(() => {
    if (!ready || reducedMotion || hasPreviewRun()) return;

    const tree = treeRef.current;
    const section = tree.closest("section");
    let timer = 0;
    let triggered = false;
    let currentKey = null;
    let observer = null;

    const cleanUp = () => {
      clearTimeout(timer);
      observer?.disconnect();
      stopPreviewRef.current = null;
      setPreviewKey(null);
    };

    const finish = () => {
      previewPage.used = true;
      cleanUp();
    };

    const showPart = (index) => {
      if (index >= MOBILE_PILLS.length) {
        finish();
        return;
      }
      currentKey = MOBILE_PILLS[index].key;
      setPreviewKey(currentKey);
      timer = setTimeout(() => showPart(index + 1), PREVIEW_STEP_MS);
    };

    const waitForWires = (waited) => {
      const wiresDone = runtimeRef.current?.traces.every((trace) => trace.done);
      if (wiresDone || waited >= PREVIEW_MAX_WAIT_MS) {
        storePreviewRun();
        showPart(0);
        return;
      }
      timer = setTimeout(() => waitForWires(waited + PREVIEW_POLL_MS), PREVIEW_POLL_MS);
    };

    stopPreviewRef.current = (target) => {
      if (!section?.contains(target)) return;
      const tappedKey = chipRef.current?.contains(target)
        ? currentKey
        : MOBILE_PILLS.find(({ key }) => pillRefs.current[key]?.contains(target))?.key;
      if (tappedKey) setPinnedKey(tappedKey);
      finish();
    };

    observer = new IntersectionObserver(
      (entries) => {
        const ratio = entries[entries.length - 1].intersectionRatio;
        if (triggered) {
          if (ratio < PREVIEW_STOP_RATIO) finish();
          return;
        }
        if (ratio < PREVIEW_START_RATIO) return;
        triggered = true;
        previewPage.used = true;
        waitForWires(0);
      },
      { threshold: [0, PREVIEW_STOP_RATIO, PREVIEW_START_RATIO] }
    );
    observer.observe(tree);

    return cleanUp;
  }, [ready, reducedMotion]);

  const handleTransitionRun = (event) => {
    if (event.target === event.currentTarget) event.currentTarget.style.willChange = "width, height";
  };

  const handleTransitionDone = (event) => {
    if (event.target === event.currentTarget) event.currentTarget.style.willChange = "";
  };

  return (
    <div ref={treeRef} className={styles.tree}>
      <svg className={styles.wires} aria-hidden="true">
        {MOBILE_PILLS.map(({ key, part }) => (
          <g
            key={key}
            ref={(node) => {
              wireRefs.current[key] = node;
            }}
            style={{ "--part": PART_COLORS[part.color] }}
          >
            <path className={styles.wireBase} strokeWidth={part.traceWidth ?? 2.5} />
            <path className={styles.wireLit} strokeWidth={part.traceWidth ?? 2.5} />
            <g className={styles.pulse}>
              <circle r={16} fill={`url(#about-mobile-glow-${key})`} />
              <circle className={styles.pulseBall} r={3.5} />
            </g>
            <radialGradient id={`about-mobile-glow-${key}`}>
              <stop className={styles.glowStop} offset="0" stopOpacity={0.16} />
              <stop className={styles.glowStop} offset="0.375" stopOpacity={0.095} />
              <stop className={styles.glowStop} offset="0.75" stopOpacity={0.02} />
              <stop className={styles.glowStop} offset="1" stopOpacity={0} />
            </radialGradient>
          </g>
        ))}
      </svg>

      {MOBILE_PILLS.map(({ key, label, dx, top, part }, index) => {
        const Icon = PART_ICONS[part.icon];
        const isActive = activeKey === key;
        const isLit = reducedMotion || !!lit[key];
        const stateClass = isLit ? styles.lit : styles.dim;

        return (
          <button
            key={key}
            ref={(node) => {
              pillRefs.current[key] = node;
            }}
            type="button"
            aria-pressed={isActive}
            onClick={() => setPinnedKey(key)}
            className={`${styles.pill} ${stateClass} ${isActive ? styles.active : ""}`}
            style={{
              left: `calc(50% + ${dx}% + var(--nudge, 0px))`,
              top,
              animationDelay: `${index * BOB_STAGGER}s`,
              "--part": PART_COLORS[part.color],
            }}
          >
            <Icon size={18} aria-hidden="true" className={styles.pillIcon} />
            <span className={`${styles.pillLabel} theme-text-primary`}>{label}</span>
          </button>
        );
      })}

      <div
        ref={chipRef}
        aria-live={previewing ? "off" : "polite"}
        className={`${styles.chip} ${activePart ? styles.chipOpen : ""}`}
        style={activePart ? { "--part": PART_COLORS[activePart.color] } : undefined}
        onTransitionRun={handleTransitionRun}
        onTransitionEnd={handleTransitionDone}
        onTransitionCancel={handleTransitionDone}
      >
        <div className={styles.chipBody}>
          {activePart ? (
            <ChipDetail key={activePart.key} part={activePart} detailRef={detailRef} />
          ) : (
            <p className={`${styles.chipName} heading-font`}>
              <span className={styles.chipNameGlow} aria-hidden="true">
                {personalInfo.name}
              </span>
              <span className={styles.chipNameText}>{personalInfo.name}</span>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export function AboutMobileHint() {
  const isMobile = useMediaQuery(MOBILE_QUERY);
  if (!isMobile) return null;

  return (
    <p className="flex items-center gap-1.5 text-[12px] theme-text-muted whitespace-nowrap">
      <MousePointerClick size={14} aria-hidden="true" />
      Tap a card to know more
    </p>
  );
}

export default function AboutMobile() {
  const isMobile = useMediaQuery(MOBILE_QUERY);

  return <div className={styles.root}>{isMobile ? <MobileTree /> : null}</div>;
}
