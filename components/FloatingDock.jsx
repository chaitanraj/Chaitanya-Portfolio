"use client";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  Home,
  Briefcase,
  Mail,
  Github,
  Linkedin,
  Download,
  Sun,
  Moon,
} from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";

const navLinks = [
  { name: "Home", href: "#home", icon: Home },
  { name: "Projects", href: "#projects", icon: Briefcase },
  { name: "Contact", href: "#contact", icon: Mail },
  { name: "Resume", href: "/Chaitanya_Raj_SWE.pdf", icon: Download, download: true },
];

const socialLinks = [
  {
    name: "GitHub",
    href: "https://github.com/chaitanraj",
    icon: Github,
    external: true,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/chaitanya-raj-93033528b/",
    icon: Linkedin,
    external: true,
  },
];

const subscribe = (callback) => {
  if (typeof window === "undefined") return () => {};
  const frameId = window.requestAnimationFrame(callback);
  return () => window.cancelAnimationFrame(frameId);
};

const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

export default function FloatingDock() {
  const [active, setActive] = useState("#home");
  const { isDark, toggleTheme } = useTheme();
  const isHydrated = useSyncExternalStore(
    subscribe,
    getClientSnapshot,
    getServerSnapshot
  );
  const resolvedIsDark = isHydrated ? isDark : true;

  const dockRef = useRef(null);

  // Outside click -> clear active
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dockRef.current && !dockRef.current.contains(e.target)) {
        setActive((prev) => (prev ? "" : prev));
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("touchstart", handleClickOutside, { passive: true });

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
    };
  }, []);

  // Intersection observer (fix home issue)
  useEffect(() => {
    if (!isHydrated) return;

    const sections = navLinks
      .filter((l) => l.href.startsWith("#"))
      .map((l) => document.querySelector(l.href))
      .filter(Boolean);

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries.filter((e) => e.isIntersecting);

        if (!visibleEntries.length) return;

        // Pick the most visible section
        const mostVisible = visibleEntries.reduce((prev, curr) =>
          curr.intersectionRatio > prev.intersectionRatio ? curr : prev
        );
        const nextActive = `#${mostVisible.target.id}`;
        setActive((prev) => (prev === nextActive ? prev : nextActive));
      },
      {
        threshold: [0.15, 0.3, 0.5, 0.7],
        rootMargin: "-20% 0px -60% 0px",
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, [isHydrated]);

  const renderLink = (item) => {
    const Icon = item.icon;
    const isActive = active === item.href;

    return (
      <a
        key={item.name}
        href={item.href}
        target={item.external ? "_blank" : "_self"}
        rel={item.external ? "noreferrer" : undefined}
        download={item.download || undefined}
        onClick={() => {
          if (item.href.startsWith("#")) {
            setActive((prev) => (prev === item.href ? prev : item.href));
          }
        }}
        className={`group/icon relative flex items-center justify-center w-[34px] h-[34px] sm:w-9 sm:h-9 rounded-full transition-all duration-200
          ${
            isActive
              ? "bg-gradient-to-r from-orange-400 via-pink-500 to-purple-500 text-white shadow-[0_0_30px_rgba(255,77,109,0.45)]"
              : "text-[color:var(--color-text-muted)] hover:text-[color:var(--color-text-primary)] hover:bg-[var(--color-glass-bg)] hover:shadow-[0_0_25px_rgba(255,122,24,0.18)] hover:mx-2"
          }`}
      >
        <Icon
          size={17}
          className="transition-transform duration-200 group-hover/icon:scale-110 sm:h-[18px] sm:w-[20px]"
        />

        {/* Tooltip */}
        <span
          className="
            pointer-events-none absolute -top-12
            scale-0 group-hover/icon:scale-100
            transition-all duration-200
            text-xs px-3 py-1.5 rounded-lg
            theme-tooltip
          "
        >
          <span className="group-hover/icon:bg-gradient-to-r group-hover/icon:from-orange-400 group-hover/icon:via-pink-500 group-hover/icon:to-purple-500 group-hover/icon:bg-clip-text group-hover/icon:text-transparent">
            {item.name}
          </span>
        </span>
      </a>
    );
  };

  return (
    <div className="fixed bottom-[calc(0.75rem+env(safe-area-inset-bottom))] sm:bottom-6 left-1/2 -translate-x-1/2 z-50 max-w-[calc(100vw-20px)]">
      <div
        ref={dockRef}
        className="
          group flex items-center gap-[2px] sm:gap-2 px-2 sm:px-4 py-[6px] sm:py-2.5
          rounded-full bg-[var(--color-glass-bg)] border border-[var(--color-glass-border)] backdrop-blur-xl
          shadow-xl shadow-[var(--color-shadow-card)]
          transition-all duration-300
        ">
        {/* Navigation Links */}
        {navLinks.map(renderLink)}

        {/* Separator */}
        <div className="w-px h-[16px] sm:h-5 bg-[var(--color-divider)] mx-0.5 sm:mx-1" />

        {/* Social Links */}
        {socialLinks.map(renderLink)}

        {/* Theme Toggle Icon */}
        <div className="w-px h-[16px] sm:h-5 bg-[var(--color-divider)] mx-0.5 sm:mx-1" />

        <button
          onClick={toggleTheme}
          className="group/icon relative flex items-center justify-center w-[44px] h-[34px] sm:w-10 sm:h-10 rounded-full text-[color:var(--color-text-muted)] hover:text-[color:var(--color-text-primary)] hover:bg-[var(--color-glass-bg)] hover:shadow-[0_0_25px_rgba(255,122,24,0.18)] hover:mx-2 transition-all duration-200 cursor-pointer"
          aria-label="Toggle Theme"
        >
          {resolvedIsDark ? (
            <Sun
              size={17}
              className="transition-transform duration-200 group-hover/icon:scale-110 sm:h-[18px] sm:w-[20px]"
            />
          ) : (
            <Moon
              size={17}
              className="transition-transform duration-200 group-hover/icon:scale-110 sm:h-[20px] sm:w-[20px]"
            />
          )}

          <span
            className="
              pointer-events-none absolute -top-12
              scale-0 group-hover/icon:scale-100
              transition-all duration-200
              text-xs px-1 py-1.5 rounded-lg
              theme-tooltip
            "
          >
            <span className="group-hover/icon:bg-gradient-to-r group-hover/icon:from-orange-400 group-hover/icon:via-pink-500 group-hover/icon:to-purple-500 group-hover/icon:bg-clip-text group-hover/icon:text-transparent">
              {resolvedIsDark ? "Light" : "Dark"}
            </span>
          </span>
        </button>
      </div>
    </div>
  );
}
