"use client";

import { useCallback, useContext, useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { aboutParts, personalInfo } from "@/lib/data";
import { LoadGateContext } from "@/components/InitialLoadGate";
import { Briefcase, ChevronDown, Cpu, Handshake, MousePointerClick, PanelsTopLeft, Rocket, Server } from "lucide-react";
import styles from "./About.module.css";
import AboutMobile, { AboutMobileHint } from "./AboutMobile";
import mobileStyles from "./AboutMobile.module.css";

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

const LEFT_PARTS = aboutParts.filter((part) => part.side === "left");
const RIGHT_PARTS = aboutParts.filter((part) => part.side === "right");

const DRAW_SPEED = 400;
const DRAW_STAGGER = 0.18;
const IDLE_PULSE_SPEED = 45;
const IDLE_PULSE_STAGGER = 25;
const ACTIVE_PULSE_SPEED = 90;
const PULSE_GAP_SECONDS = 0.6;
const FLOW_SPEED = 60;
const FLOW_PERIOD = 36;
const VISIBLE_RATIO = 0.35;
const POWER_FALLBACK_MS = 1500;
const HOVER_DELAY_MS = 80;

function useReducedMotion() {
  const query = "(prefers-reduced-motion: reduce)";
  const subscribe = useCallback((onChange) => {
    const media = window.matchMedia(query);
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false
  );
}

function buildRoute(x1, y1, midX, x2, y2, radius) {
  const n = (value) => Math.round(value * 10) / 10;
  const start = `M${n(x1)} ${n(y1)}`;

  if (Math.abs(y2 - y1) < radius * 2) {
    return `${start}H${n(midX)}V${n(y2)}H${n(x2)}`;
  }

  const down = Math.sign(y2 - y1) * radius;
  const before = Math.sign(midX - x1) * Math.min(radius, Math.abs(midX - x1));
  const after = Math.sign(x2 - midX) * Math.min(radius, Math.abs(x2 - midX));

  return [
    start,
    `H${n(midX - before)}`,
    `Q${n(midX)} ${n(y1)} ${n(midX)} ${n(y1 + down)}`,
    `V${n(y2 - down)}`,
    `Q${n(midX)} ${n(y2)} ${n(midX + after)} ${n(y2)}`,
    `H${n(x2)}`,
  ].join("");
}

function getRoute(part, chip, card, stacked) {
  const centerY = (chip.top + chip.bottom) / 2;

  if (stacked) {
    return buildRoute(chip.left, centerY, 13, card.left, card.top + 34, 10);
  }

  const isLeft = part.side === "left";
  const sideParts = isLeft ? LEFT_PARTS : RIGHT_PARTS;
  const offset = sideParts.indexOf(part) - (sideParts.length - 1) / 2;
  const startX = isLeft ? chip.left - 12 : chip.right + 12;
  const startY = centerY + offset * (isLeft ? 40 : 32);
  const endX = isLeft ? card.right : card.left;
  const midX = (startX + endX) / 2 + offset * (isLeft ? 12 : -12);

  return buildRoute(startX, startY, midX, endX, card.top + 36, 12);
}

function createRuntime() {
  return {
    powered: false,
    time: 0,
    traces: aboutParts.map((_, index) => ({
      d: "",
      length: 0,
      done: false,
      travelled: -index * IDLE_PULSE_STAGGER,
      flow: 0,
    })),
  };
}

// Spotlight Text Component
function SpotlightText({ text, containerClassName = "", textClassName = "" }) {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const rafRef = useRef(null);
  const nextPositionRef = useRef({ x: 0, y: 0 });

  function handleMouseMove(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    nextPositionRef.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };

    if (rafRef.current) return;

    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = null;
      setMousePosition(nextPositionRef.current);
    });
  }

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <div
      className={`relative group cursor-default ${containerClassName}`}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Base Layer - Grey */}
      <p className={`theme-text-secondary leading-relaxed whitespace-pre-line ${textClassName}`}>
        {text}
      </p>

      {/* Reveal Layer - Gradient with Mask */}
      <p
        className={`absolute inset-0 select-none pointer-events-none leading-relaxed whitespace-pre-line bg-gradient-to-r from-orange-400 via-pink-500 to-purple-500 bg-clip-text text-transparent transition-opacity duration-300 ${textClassName}`}
        style={{
          opacity: isHovered ? 1 : 0,
          WebkitMaskImage: `radial-gradient(100px circle at ${mousePosition.x}px ${mousePosition.y}px, black, transparent)`,
          maskImage: `radial-gradient(100px circle at ${mousePosition.x}px ${mousePosition.y}px, black, transparent)`,
        }}
        aria-hidden="true"
      >
        {text}
      </p>
    </div>
  );
}

function PartCard({ part, isActive, isExpanded, isPinned, isLit, cardRef, onHover, onLeave, onToggle }) {
  const Icon = PART_ICONS[part.icon];
  const detailId = `about-part-${part.key}`;
  const isExternal = part.link.href.startsWith("http");
  const stateClass = isLit ? `${styles.lit} ${isActive ? styles.active : ""}` : styles.dim;
  const linkClass = `${styles.link} theme-text-primary`;

  return (
    <article
      ref={cardRef}
      data-part={part.key}
      className={`${styles.card} ${stateClass}`}
      style={{ "--part": PART_COLORS[part.color] }}
      onPointerEnter={(event) => onHover(event, part.key)}
      onPointerLeave={onLeave}
    >
      <button
        type="button"
        aria-expanded={isExpanded}
        aria-controls={detailId}
        onClick={() => onToggle(part.key)}
        className={styles.header}
      >
        <Icon size={24} aria-hidden="true" className={styles.icon} />
        <span className={styles.headerText}>
          <span className={`${styles.tag} theme-text-muted`}>{part.tag}</span>
          <span
            className={`${styles.title} heading-font theme-text-primary`}
            style={part.titleSize ? { fontSize: part.titleSize } : undefined}
          >
            {part.title}
          </span>
          <span className={`${styles.line} theme-text-muted`}>{part.line}</span>
          <span className={`${styles.expandHint} theme-text-secondary`}>
            {isPinned ? "Tap to close" : isExpanded ? "Tap to keep open" : "Tap to expand"}
            <ChevronDown
              size={14}
              aria-hidden="true"
              className={`${styles.chevron} ${isExpanded ? styles.chevronOpen : ""}`}
            />
          </span>
        </span>
      </button>

      <div
        id={detailId}
        inert={!isExpanded}
        className={`${styles.detail} ${isExpanded ? styles.detailOpen : ""}`}
      >
        <div className={styles.detailClip}>
          <div className={styles.detailBody}>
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
        </div>
      </div>
    </article>
  );
}

function CircuitBoard() {
  const ready = useContext(LoadGateContext);
  const reducedMotion = useReducedMotion();
  const [expandedKey, setExpandedKey] = useState(null);
  const [hoveredKey, setHoveredKey] = useState(null);
  const [lit, setLit] = useState({});
  const boardRef = useRef(null);
  const chipRef = useRef(null);
  const cardRefs = useRef({});
  const traceRefs = useRef({});
  const runtimeRef = useRef(null);
  const activeRef = useRef(null);
  const hoverTimerRef = useRef(null);
  const activeKey = expandedKey ?? hoveredKey;

  useEffect(() => {
    activeRef.current = activeKey;
  }, [activeKey]);

  useEffect(() => {
    const handlePointerDown = (event) => {
      const card = event.target.closest("[data-part]");
      if (card && boardRef.current?.contains(card)) return;
      setExpandedKey(null);
    };
    const handleKeyDown = (event) => {
      if (event.key !== "Escape") return;
      clearTimeout(hoverTimerRef.current);
      setExpandedKey(null);
      setHoveredKey(null);
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      clearTimeout(hoverTimerRef.current);
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  useEffect(() => {
    if (!ready) return;

    const board = boardRef.current;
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

      const boardRect = board.getBoundingClientRect();
      const scale = boardRect.width / board.offsetWidth || 1;
      const measure = (element) => {
        const rect = element.getBoundingClientRect();
        return {
          left: (rect.left - boardRect.left) / scale,
          right: (rect.right - boardRect.left) / scale,
          top: (rect.top - boardRect.top) / scale,
          bottom: (rect.bottom - boardRect.top) / scale,
        };
      };
      const chip = measure(chipRef.current);
      const cards = aboutParts.map((part) => measure(cardRefs.current[part.key]));
      const stacked = cards[0].right > chip.left;
      const allDone = runtime.traces.every((trace) => trace.done);

      if (runtime.powered) runtime.time += delta;

      const changed = [];
      const pulses = [];

      aboutParts.forEach((part, index) => {
        const trace = runtime.traces[index];
        const [basePath, litPath, flowPath] = traceRefs.current[part.key].children;
        const d = getRoute(part, chip, cards[index], stacked);

        if (d !== trace.d) {
          trace.d = d;
          basePath.setAttribute("d", d);
          litPath.setAttribute("d", d);
          flowPath.setAttribute("d", d);
          changed.push({ trace, litPath });
        }
      });

      changed.forEach(({ trace, litPath }) => {
        trace.length = litPath.getTotalLength();
      });

      aboutParts.forEach((part, index) => {
        const trace = runtime.traces[index];
        const [, litPath, flowPath, pulse] = traceRefs.current[part.key].children;

        const placePulse = (distance) => {
          pulses.push({ litPath, pulse, distance });
        };

        if (reducedMotion) {
          litPath.style.strokeDasharray = "none";
          flowPath.style.opacity = 0;
          pulse.style.opacity = 0;
          if (!trace.done) finishTrace(trace, part.key);
          return;
        }

        if (!trace.done) {
          const elapsed = runtime.time - index * DRAW_STAGGER;
          const reached = Math.min(Math.max(elapsed * DRAW_SPEED, 0), trace.length);
          litPath.style.strokeDasharray = trace.length;
          litPath.style.strokeDashoffset = trace.length - reached;

          if (reached < trace.length) {
            if (reached > 0) placePulse(reached);
            return;
          }

          finishTrace(trace, part.key);
          litPath.style.strokeDasharray = "none";
          pulse.style.opacity = 0;
          return;
        }

        if (!allDone) return;

        const isActive = activeRef.current === part.key;
        const speed = isActive ? ACTIVE_PULSE_SPEED : IDLE_PULSE_SPEED;
        trace.travelled = (trace.travelled + speed * delta) % (trace.length + speed * PULSE_GAP_SECONDS);

        if (trace.travelled >= 0 && trace.travelled <= trace.length) {
          placePulse(trace.travelled);
        } else {
          pulse.style.opacity = 0;
        }

        flowPath.style.opacity = isActive ? 0.8 : 0;
        if (isActive) {
          trace.flow = (trace.flow + FLOW_SPEED * delta) % FLOW_PERIOD;
          flowPath.style.strokeDashoffset = -trace.flow;
        }
      });

      const points = pulses.map(({ litPath, distance }) => litPath.getPointAtLength(distance));
      pulses.forEach(({ pulse }, index) => {
        pulse.setAttribute("cx", points[index].x);
        pulse.setAttribute("cy", points[index].y);
        pulse.style.opacity = 1;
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

    observer.observe(board);
    document.addEventListener("visibilitychange", updateLoop);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", updateLoop);
      clearTimeout(fallbackTimer);
      cancelAnimationFrame(frameId);
    };
  }, [ready, reducedMotion]);

  const scheduleHover = (key) => {
    clearTimeout(hoverTimerRef.current);
    hoverTimerRef.current = setTimeout(() => setHoveredKey(key), HOVER_DELAY_MS);
  };

  const handleHover = (event, key) => {
    if (event.pointerType === "mouse") scheduleHover(key);
  };

  const handleLeave = () => {
    scheduleHover(null);
  };

  const handleToggle = (key) => {
    if (expandedKey === key) {
      clearTimeout(hoverTimerRef.current);
      setHoveredKey(null);
    }
    setExpandedKey((prev) => (prev === key ? null : key));
  };

  const renderCard = (part) => (
    <PartCard
      key={part.key}
      part={part}
      isActive={activeKey === part.key}
      isExpanded={activeKey === part.key}
      isPinned={expandedKey === part.key}
      isLit={reducedMotion || !!lit[part.key]}
      cardRef={(node) => {
        cardRefs.current[part.key] = node;
      }}
      onHover={handleHover}
      onLeave={handleLeave}
      onToggle={handleToggle}
    />
  );

  return (
    <div className={styles.boardContainer}>
      <div ref={boardRef} className={styles.board}>
        <svg className={styles.traces} aria-hidden="true">
          {aboutParts.map((part) => (
            <g
              key={part.key}
              ref={(node) => {
                traceRefs.current[part.key] = node;
              }}
              style={{ "--part": PART_COLORS[part.color] }}
            >
              <path className={styles.traceBase} strokeWidth={part.traceWidth ?? 2.5} />
              <path className={styles.traceLit} strokeWidth={part.traceWidth ?? 2.5} />
              <path className={styles.traceFlow} />
              <circle className={styles.tracePulse} r={3.5} />
            </g>
          ))}
        </svg>

        <div className={styles.column}>{LEFT_PARTS.map(renderCard)}</div>

        <div className={styles.chipSlot}>
          <div ref={chipRef} className={styles.chip}>
            <div className={styles.chipBody}>
              <p className={`${styles.chipName} heading-font`}>{personalInfo.name}</p>
            </div>
          </div>
        </div>

        <div className={styles.column}>{RIGHT_PARTS.map(renderCard)}</div>
      </div>
    </div>
  );
}

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, margin: "-60px" });

  return (
    <section id="about" ref={ref} className="relative">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="max-w-6xl mx-auto"
        >
          <div className="mb-8 sm:mb-12">
            <div className="flex items-center justify-between gap-4">
              {/* Section Title */}
              <motion.h2
                initial={{ opacity: 0, y: 12 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
                transition={{ delay: 0.1 }}
                className="text-heading font-bold heading-font text-gradient"
              >
                About Me
              </motion.h2>

              <div className={mobileStyles.desktopOnly}>
              <p className="flex items-center gap-1.5 text-[12px] theme-text-muted whitespace-nowrap">
                <MousePointerClick size={14} aria-hidden="true" />
                Hover or tap to expand
              </p>
              </div>
              <AboutMobileHint />
            </div>

            {/* Subtitle */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              transition={{ delay: 0.15 }}
              className="text-base sm:text-lg"
            >
              <SpotlightText
                // text="A quick overview of who I am, what I build, and what I’m currently focused on."
                textClassName="text-base sm:text-lg max-w-3xl"
              />
            </motion.div>
          </div>

          <div className={mobileStyles.desktopOnly}>
          <CircuitBoard />
          </div>
          <AboutMobile />
        </motion.div>
      </div>
    </section>
  );
}
