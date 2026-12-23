"use client";

import { useState, useEffect, useContext, useRef, useCallback, useSyncExternalStore } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, MousePointerClick } from "lucide-react";
import { Button } from "@/components/ui/button";
import { personalInfo } from "@/lib/data";
import { createDotEngine } from "@/lib/dotEngine";
import { LoadGateContext } from "@/components/InitialLoadGate";

const SCENES = [
  {
    word: "Chaitanya Raj",
    narrow: ["Chaitanya", "Raj"],
    intro: "Hello, I'm",
    title: "Full Stack AI Software Engineer",
    detail: "GoLang • PERN • AI/ML",
  },
  {
    word: "3+ startups",
    narrow: ["3+", "startups"],
    intro: "I've shipped code at",
    title: "Backend and full stack work for real products",
    detail: "Fintech • EdTech • HealthTech",
  },
  {
    word: "SynDx Labs",
    intro: "I co-founded and built",
    title: "A medical startup that turns EEG data into neurophysiological insights",
    detail: "Co-founder and founding engineer",
  },
  {
    word: "FinSight-AI",
    narrow: ["FinSight", "AI"],
    intro: "I built",
    title: "AI microservices for personal finance",
    detail: "Next.js • Node.js • Python • LangChain",
  },
  {
    word: "HookFlow",
    intro: "I built",
    title: "A webhook relay that doesn't lose events",
    detail: "Go • Redis Streams • PostgreSQL",
  },
  {
    word: "CyberOps",
    intro: "I built",
    title: "A cyber security tool that catches phishing links",
    detail: "React • Node.js • Chrome extension",
  },
];

const TYPED_COPY = {
  intro: "You typed",
  title: "The dots can spell anything",
  detail: "Press Escape to go back",
};

const SCENE_MS = 2500;
const INTRO_SCENE_MS = 4000;
const TYPED_IDLE_MS = 5000;
const MAX_TYPED_LENGTH = 14;
const SCRAMBLE_STORAGE_KEY = "hero-scramble-seen";

function hasSeenScramble() {
  try {
    return window.localStorage.getItem(SCRAMBLE_STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

function storeScrambleSeen() {
  try {
    window.localStorage.setItem(SCRAMBLE_STORAGE_KEY, "1");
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

function getPointerPosition(event) {
  const rect = event.currentTarget.getBoundingClientRect();
  return { x: event.clientX - rect.left, y: event.clientY - rect.top };
}

export default function Hero() {
  const ready = useContext(LoadGateContext);
  const [sceneIndex, setSceneIndex] = useState(0);
  const [typed, setTyped] = useState("");
  const [interacted, setInteracted] = useState(false);
  const canHover = useMediaQuery("(hover: hover)");
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const headingRef = useRef(null);
  const canvasRef = useRef(null);
  const dotsButtonRef = useRef(null);
  const engineRef = useRef(null);
  const startScrambledRef = useRef(!ready);
  const introPendingRef = useRef(!ready);

  const copy = typed ? TYPED_COPY : SCENES[sceneIndex];
  const typedWord = typed.trimEnd();
  const isTyping = typed !== "";

  let hint = canHover ? "Tap or type anything" : "Tap to explore my work";
  if (interacted) {
    hint = canHover ? "Tap again, or type something" : "Tap again for the next one";
  }

  useEffect(() => {
    const engine = createDotEngine(canvasRef.current, headingRef.current, {
      startScrambled: startScrambledRef.current && !hasSeenScramble(),
    });
    engineRef.current = engine;

    return () => {
      engine.destroy();
      engineRef.current = null;
    };
  }, []);

  useEffect(() => {
    const scene = SCENES[sceneIndex];
    const wide = [typedWord || scene.word];
    const narrow = typedWord ? wide : scene.narrow ?? wide;
    engineRef.current?.setWord({ wide, narrow });
  }, [sceneIndex, typedWord]);

  useEffect(() => {
    if (!ready) return;
    engineRef.current?.reveal();
    storeScrambleSeen();
  }, [ready]);

  useEffect(() => {
    if (!ready || isTyping || reducedMotion) return;

    if (sceneIndex !== 0) introPendingRef.current = false;

    const dotsButton = dotsButtonRef.current;
    const sceneMs = introPendingRef.current ? INTRO_SCENE_MS : SCENE_MS;
    let timer;

    const stop = () => clearTimeout(timer);
    const start = () => {
      stop();
      timer = setTimeout(() => setSceneIndex((prev) => (prev + 1) % SCENES.length), sceneMs);
    };
    const handleEnter = (event) => {
      if (event.pointerType === "mouse") stop();
    };
    const handleLeave = (event) => {
      if (event.pointerType === "mouse") start();
    };

    if (!canHover || !dotsButton.matches(":hover")) start();
    dotsButton.addEventListener("pointerenter", handleEnter);
    dotsButton.addEventListener("pointerleave", handleLeave);

    return () => {
      stop();
      dotsButton.removeEventListener("pointerenter", handleEnter);
      dotsButton.removeEventListener("pointerleave", handleLeave);
    };
  }, [ready, isTyping, canHover, reducedMotion, sceneIndex]);

  useEffect(() => {
    if (!typed) return;

    const timeout = setTimeout(() => setTyped(""), TYPED_IDLE_MS);
    return () => clearTimeout(timeout);
  }, [typed]);

  useEffect(() => {
    if (!ready) return;

    const canType = (event) => {
      if (event.isComposing || event.target.closest?.("input, textarea, select, [contenteditable]")) return false;
      const rect = dotsButtonRef.current.getBoundingClientRect();
      return rect.bottom > 0 && rect.top < window.innerHeight;
    };

    const handleKeyDown = (event) => {
      if (event.ctrlKey || event.metaKey || event.altKey || !canType(event)) return;

      if (event.key === "Escape" || event.key === "Backspace") {
        if (!typed) return;
        event.preventDefault();
        setTyped(event.key === "Escape" ? "" : typed.slice(0, -1));
        return;
      }

      if (event.key.length !== 1 || (event.key === " " && !typed)) return;

      event.preventDefault();
      setInteracted(true);
      setTyped((prev) => (prev + event.key).slice(0, MAX_TYPED_LENGTH));
    };

    const handleKeyUp = (event) => {
      if (event.key === " " && typed && canType(event)) event.preventDefault();
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, [ready, typed]);

  const showScene = (index) => {
    setInteracted(true);
    setTyped("");
    setSceneIndex(index);
  };

  const handleDotsClick = (event) => {
    event.currentTarget.focus({ preventScroll: true });
    showScene((sceneIndex + 1) % SCENES.length);
    engineRef.current?.ripple(event.detail === 0 ? null : getPointerPosition(event));
  };

  const handleDotsPointerMove = (event) => {
    if (event.pointerType === "mouse") {
      engineRef.current?.setPointer(getPointerPosition(event));
    }
  };

  const handleDotsPointerLeave = () => {
    engineRef.current?.setPointer(null);
  };

  return (
    <section id="home" className="relative overflow-hidden">
      {/* Left Orange Glow */}
      <motion.div
        initial={false}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="absolute top-1/3 left-0 w-[180px] h-[180px] sm:w-[260px] sm:h-[260px] rounded-full bg-[rgba(255,122,24,0.22)] [.theme-light_&]:bg-[rgba(255,122,24,0.05)] blur-[110px] sm:blur-[120px]"
        style={{ zIndex: 1 }}
      />

      {/* Right Purple Glow */}
      <motion.div
        initial={false}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="absolute top-1/4 right-0 w-[190px] h-[190px] sm:w-[280px] sm:h-[280px] rounded-full bg-[rgba(201,24,255,0.22)] [.theme-light_&]:bg-[rgba(201,24,255,0.05)] blur-[110px] sm:blur-[120px]"
        style={{ zIndex: 1 }}
      />

      <div className="section-container relative z-10 py-8 sm:py-16 pt-5! sm:pt-7!">
        <div className="relative text-left">
          {/* Greeting */}
          <motion.p
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="text-[#ff7a18] text-[15px] sm:text-lg font-semibold mb-2 sm:mb-6 max-[359px]:text-[13px] max-sm:min-h-[48px] max-sm:max-w-[calc(100%-170px)]"
          >
            {copy.intro}
          </motion.p>

          {/* Name */}
          <h1 ref={headingRef} className="sr-only font-bold heading-font text-gradient">
            {`${personalInfo.name}, ${personalInfo.title}`}
          </h1>

          <button
            ref={dotsButtonRef}
            type="button"
            aria-label="Show the next project"
            onClick={handleDotsClick}
            onPointerMove={handleDotsPointerMove}
            onPointerLeave={handleDotsPointerLeave}
            className="block w-full p-0 mb-4 border-0 bg-transparent cursor-pointer touch-manipulation rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7a18]/50 [-webkit-tap-highlight-color:transparent]"
          >
            <canvas
              ref={canvasRef}
              aria-hidden="true"
              className="block w-full h-[clamp(168px,22vw,218px)]"
            />
          </button>

          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-5 sm:mb-7">
            <div className="flex-1 min-w-0 min-h-[80px] max-[359px]:min-h-[104px] sm:min-h-[124px] md:min-h-[100px] min-[1201px]:min-h-[128px] 2xl:min-h-[100px]">
              {/* Title */}
              <motion.h2
                initial={false}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.12, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="text-[15px] sm:text-lg md:text-xl theme-text-primary font-semibold mb-2.5 sm:mb-4"
              >
                {copy.title}
              </motion.h2>

              {/* Subtitle */}
              <motion.p
                initial={false}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.18, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="text-[12px] sm:text-sm md:text-base theme-text-secondary max-w-md leading-relaxed"
              >
                {copy.detail}
              </motion.p>
            </div>

            <div className="grid grid-cols-[max-content] justify-end gap-1 absolute top-0.5 right-0">
              <p className="flex items-center gap-1 text-[10.5px] sm:text-[12px] theme-text-muted whitespace-nowrap">
                <MousePointerClick size={12} aria-hidden="true" className="max-sm:w-[12px] max-sm:h-[12px]" />
                {hint}
              </p>
              <div className="flex gap-1 sm:gap-1.5">
                {SCENES.map((scene, index) => (
                  <button
                    key={scene.word}
                    type="button"
                    aria-label={`Show ${scene.word}`}
                    aria-current={index === sceneIndex ? "true" : undefined}
                    onClick={() => showScene(index)}
                    className="flex-1 py-2 cursor-pointer rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7a18]/50"
                  >
                    <span
                      className={`block w-full h-[3px] sm:h-[4px] rounded-full transition-colors ${index === sceneIndex ? "bg-accent-orange" : "bg-[var(--color-text-disabled)] opacity-60"}`}
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-3">
          {/* CTA Buttons */}
          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="flex flex-wrap items-center gap-2 sm:gap-3"
          >
            <Button variant="primary" size="sm" asChild>
              <a href={personalInfo.resumeUrl} target="_blank" rel="noopener noreferrer">
                View Resume
              </a>
            </Button>

            <Button variant="secondary" size="sm" asChild>
              <Link href="#contact">Get in Touch</Link>
            </Button>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.30, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="flex items-center gap-2 sm:gap-3"
          >
            {[
              {
                icon: Github,
                href: `https://github.com/${personalInfo.github}`,
                label: "GitHub",
              },
              {
                icon: Linkedin,
                href: `https://www.linkedin.com/in/chaitanya-raj-93033528b/`,
                label: "LinkedIn",
              },
              {
                icon: Mail,
                href: `mailto:${personalInfo.email}`,
                label: "Email",
              },
            ].map((social) => (
              <motion.a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.12, y: -3 }}
                whileTap={{ scale: 0.95 }}
                className="p-2 sm:p-3 rounded-xl bg-[var(--color-glass-bg)] border border-[var(--color-glass-border)] backdrop-blur-xl theme-text-secondary hover:text-[#ff7a18] hover:border-orange-400/40 transition-all shadow-lg shadow-[var(--color-shadow-card)]"
                aria-label={social.label}
              >
                <social.icon size={14} className="sm:h-[18px] sm:w-[18px]" />
              </motion.a>
            ))}
          </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

